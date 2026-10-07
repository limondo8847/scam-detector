import asyncio
import hashlib
import time
from dataclasses import dataclass
from typing import Dict, Optional, Tuple
import aiohttp


@dataclass
class FileCheckResult:
    """ファイルマルウェア判定結果"""
    is_malicious: bool
    filename: str
    file_hash: str = ""
    threat_name: str = ""        # 例: "Trojan.Generic", "EICAR-Test-File"
    engines_detected: int = 0    # 検知エンジン数
    total_engines: int = 0       # 総エンジン数
    source: str = "MetaDefender Cloud"
    details: str = ""


# 実行可能ファイル・スクリプト・インストーラ・コンテナ・マクロ等の網羅的リスト
EXECUTABLE_EXTENSIONS = {
    # ── Windows バイナリ・実行可能ファイル ──
    ".exe", ".dll", ".sys", ".drv", ".ocx", ".cpl", ".scr", ".com", ".pif",

    # ── Windows スクリプト・バッチ・コマンド ──
    ".bat", ".cmd", ".ps1", ".ps1xml", ".psc1", ".psm1", ".psd1",
    ".vbs", ".vbe", ".js", ".jse", ".wsf", ".wsh", ".hta", ".reg",
    ".inf", ".ins", ".sct", ".diagcab", ".lnk", ".url",

    # ── Windows インストーラ・パッケージ ──
    ".msi", ".msp", ".mst", ".appx", ".appxbundle", ".msix", ".msixbundle",

    # ── Linux / Unix / macOS 実行ファイル・スクリプト ──
    ".sh", ".bash", ".zsh", ".ksh", ".csh", ".bin", ".out", ".elf",
    ".run", ".deb", ".rpm", ".app", ".dmg", ".pkg", ".mpkg", ".command",

    # ── モバイル実行ファイル ──
    ".apk", ".apks", ".xapk", ".ipa", ".aab",

    # ── クロスプラットフォーム・仮想マシン・スクリプト言語 ──
    ".jar", ".class", ".py", ".pyw", ".pyc", ".pyo", ".pl", ".pm",
    ".rb", ".rbw", ".php", ".phtml", ".lua", ".swf", ".wasm",

    # ── アーカイブ・圧縮ファイル（実行ファイル内包・偽装配布用） ──
    ".zip", ".rar", ".7z", ".tar", ".gz", ".tgz", ".bz2", ".xz",
    ".iso", ".img", ".vhd", ".vhdx", ".cab", ".ace", ".arj", ".lzh",

    # ── Office マクロ有効ファイル ──
    ".docm", ".dotm", ".xlsm", ".xltm", ".xlam", ".pptm", ".potm", ".ppam",
    ".iqy"
}

# 代表的な実行可能ファイル・アーカイブのマジックバイト
EXECUTABLE_MAGIC_BYTES = [
    (b"MZ", 0),             # DOS/Windows PE (.exe, .dll, .sys, .scr など)
    (b"\x7fELF", 0),        # Linux ELF
    (b"\xfe\xed\xfa\xce", 0), # Mach-O 32-bit (macOS)
    (b"\xfe\xed\xfa\xcf", 0), # Mach-O 64-bit (macOS)
    (b"\xce\xfa\xed\xfe", 0), # Mach-O reverse
    (b"\xcf\xfa\xed\xfe", 0), # Mach-O reverse
    (b"\xca\xfe\xba\xbe", 0), # Java class / Mach-O Fat Binary
    (b"PK\x03\x04", 0),     # ZIP / JAR / APK / DOCM / XLSM
    (b"Rar!\x1a\x07", 0),   # RAR
    (b"7z\xbc\xaf\x27\x1c", 0), # 7-Zip
    (b"#!\n", 0),           # Shebang
    (b"#!/", 0),            # Shebang (#!/bin/sh など)
    (b"MSCF", 0),           # Microsoft CAB
]


class FileDetector:
    """MetaDefender Cloud API (v4) を利用したファイルのマルウェア検査クラス"""

    BASE_URL = "https://api.metadefender.com/v4"

    def __init__(
        self,
        api_key: Optional[str] = None,
        cache_ttl: int = 3600  # キャッシュ有効期限（秒）：デフォルト1時間
    ):
        self.api_key = api_key
        self.cache_ttl = cache_ttl
        # キャッシュ: sha256 -> (Optional[FileCheckResult], expire_timestamp)
        self._cache: Dict[str, Tuple[Optional[FileCheckResult], float]] = {}
        self._session: Optional[aiohttp.ClientSession] = None

    async def get_session(self) -> aiohttp.ClientSession:
        """aiohttpセッションを取得または作成する"""
        if self._session is None or self._session.closed:
            self._session = aiohttp.ClientSession()
        return self._session

    async def close(self):
        """セッションをクローズする"""
        if self._session and not self._session.closed:
            await self._session.close()

    @staticmethod
    def compute_sha256(data: bytes) -> str:
        """バイト列からSHA256ハッシュ値を計算する"""
        return hashlib.sha256(data).hexdigest()

    @classmethod
    def is_executable(cls, filename: str, file_bytes: Optional[bytes] = None) -> bool:
        """ファイル名（拡張子）またはマジックバイトから実行可能ファイル（またはアーカイブ）かを判定する"""
        if filename:
            clean_name = filename.strip().lower()
            # 拡張子の判定（二重拡張子対策のため末尾一致でチェック）
            for ext in EXECUTABLE_EXTENSIONS:
                if clean_name.endswith(ext):
                    return True

        # マジックバイトの判定（拡張子偽装の検知）
        if file_bytes and len(file_bytes) >= 4:
            for magic, offset in EXECUTABLE_MAGIC_BYTES:
                if len(file_bytes) >= offset + len(magic):
                    if file_bytes[offset:offset + len(magic)] == magic:
                        return True

        return False

    def _get_from_cache(self, file_hash: str) -> Tuple[bool, Optional[FileCheckResult]]:
        """キャッシュから判定結果を取得"""
        now = time.time()
        if file_hash in self._cache:
            result, expire = self._cache[file_hash]
            if now < expire:
                return True, result
            del self._cache[file_hash]
        return False, None

    def _save_to_cache(self, file_hash: str, result: Optional[FileCheckResult]):
        """判定結果をキャッシュに保存"""
        if len(self._cache) > 5000:
            now = time.time()
            self._cache = {k: v for k, v in self._cache.items() if v[1] > now}

        ttl = self.cache_ttl
        if result and result.is_malicious:
            ttl = 86400  # 悪意あるファイルは24時間保持

        self._cache[file_hash] = (result, time.time() + ttl)

    def _parse_scan_results(self, data: dict, filename: str, file_hash: str) -> Optional[FileCheckResult]:
        """MetaDefender のレスポンスからスキャン結果を解析する"""
        scan_results = data.get("scan_results", {})
        if not scan_results:
            return None

        # scan_all_result_i: 1 (Infected), 2 (Suspicious)
        result_i = scan_results.get("scan_all_result_i")
        result_a = str(scan_results.get("scan_all_result_a", "")).lower()
        total_detected = scan_results.get("total_detected_avs", 0)
        total_avs = scan_results.get("total_avs", 0)

        is_malicious = (
            result_i in (1, 2)
            or "infected" in result_a
            or "suspicious" in result_a
            or total_detected > 0
        )

        if not is_malicious:
            return None

        # 代表的な脅威名を抽出
        threat_name = "Malware"
        scan_details = scan_results.get("scan_details", {})
        for _, engine_info in scan_details.items():
            found = engine_info.get("threat_found")
            if found:
                threat_name = found
                break

        return FileCheckResult(
            is_malicious=True,
            filename=filename,
            file_hash=file_hash,
            threat_name=threat_name,
            engines_detected=total_detected,
            total_engines=total_avs,
            source="MetaDefender Cloud",
            details=f"{total_detected}/{total_avs} engines detected ({threat_name})"
        )

    async def check_hash(self, file_hash: str, filename: str = "") -> Optional[FileCheckResult]:
        """ハッシュ値で既知のスキャン結果を高速照会する"""
        if not self.api_key:
            return None

        endpoint = f"{self.BASE_URL}/hash/{file_hash}"
        headers = {"apikey": self.api_key}

        session = await self.get_session()
        try:
            timeout = aiohttp.ClientTimeout(total=5)
            async with session.get(endpoint, headers=headers, timeout=timeout) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    return self._parse_scan_results(data, filename, file_hash)
                elif resp.status == 404:
                    # 未登録（クリーンまたは未スキャン）
                    return None
                elif resp.status == 429:
                    print("[MetaDefender] レート制限に達しました")
                elif resp.status == 403:
                    print("[MetaDefender] APIキーが無効または権限がありません")
        except Exception as e:
            print(f"[MetaDefender] ハッシュ照会エラー ({file_hash}): {e}")

        return None

    async def upload_and_scan(self, file_bytes: bytes, filename: str, file_hash: str) -> Optional[FileCheckResult]:
        """ファイルを新規アップロードしてスキャンを実行する"""
        if not self.api_key:
            return None

        endpoint = f"{self.BASE_URL}/file"
        headers = {
            "apikey": self.api_key,
            "filename": filename
        }

        session = await self.get_session()
        data_id = None
        try:
            # 1. ファイルのアップロード
            timeout = aiohttp.ClientTimeout(total=10)
            async with session.post(endpoint, data=file_bytes, headers=headers, timeout=timeout) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    data_id = data.get("data_id")
                elif resp.status == 429:
                    print("[MetaDefender] アップロード制限に達しました")
                    return None
                elif resp.status == 403:
                    print("[MetaDefender] アップロード権限がありません")
                    return None
        except Exception as e:
            print(f"[MetaDefender] ファイルアップロードエラー ({filename}): {e}")
            return None

        if not data_id:
            return None

        # 2. 結果のポーリング（チャットの応答性を維持するため最大3回、計約6秒）
        poll_endpoint = f"{self.BASE_URL}/file/{data_id}"
        poll_headers = {"apikey": self.api_key}

        for _ in range(3):
            await asyncio.sleep(2)
            try:
                poll_timeout = aiohttp.ClientTimeout(total=4)
                async with session.get(poll_endpoint, headers=poll_headers, timeout=poll_timeout) as poll_resp:
                    if poll_resp.status == 200:
                        poll_data = await poll_resp.json()
                        scan_results = poll_data.get("scan_results", {})
                        progress = scan_results.get("progress_percentage", 0)
                        if progress == 100:
                            return self._parse_scan_results(poll_data, filename, file_hash)
            except Exception as e:
                print(f"[MetaDefender] ポーリング中にエラー: {e}")
                break

        return None

    async def check_file(self, file_bytes: bytes, filename: str) -> Optional[FileCheckResult]:
        """添付ファイルのバイト列を検査する（実行可能形式のみ対象）"""
        if not self.api_key or not file_bytes:
            return None

        # 実行可能形式以外はスキップ（API消費抑制と安全性の両立）
        if not self.is_executable(filename, file_bytes):
            return None

        file_hash = self.compute_sha256(file_bytes)

        # キャッシュ確認
        cached, cached_result = self._get_from_cache(file_hash)
        if cached:
            return cached_result

        # 1. ハッシュによる高速照会
        result = await self.check_hash(file_hash, filename=filename)
        if result and result.is_malicious:
            self._save_to_cache(file_hash, result)
            return result

        # ハッシュで既知のクリーン判定が返ってきた場合は安全としてキャッシュ
        if result is not None and not result.is_malicious:
            self._save_to_cache(file_hash, None)
            return None

        # 2. ハッシュ未登録かつファイルサイズが許容範囲内（15MB以下）の場合はアップロード検査
        if len(file_bytes) <= 15 * 1024 * 1024:
            result = await self.upload_and_scan(file_bytes, filename, file_hash)
            if result and result.is_malicious:
                self._save_to_cache(file_hash, result)
                return result

        # 安全としてキャッシュ
        self._save_to_cache(file_hash, None)
        return None
