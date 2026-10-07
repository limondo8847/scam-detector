import re
import time
import urllib.parse
from dataclasses import dataclass
from typing import Dict, List, Optional, Tuple
import aiohttp


@dataclass
class URLCheckResult:
    """URL判定結果"""
    is_malicious: bool
    url: str
    threat_type: str = "MALICIOUS"
    source: str = ""
    details: str = ""


# URL抽出用の正規表現
URL_PATTERN = re.compile(
    r'(?:https?://|www\.)[^\s<>"\'`\(\)\[\]{}]+',
    re.IGNORECASE
)


class URLDetector:
    """Google Safe Browsing API および urlscan.io API を利用した危険URL検知クラス"""

    def __init__(
        self,
        google_api_key: Optional[str] = None,
        urlscan_api_key: Optional[str] = None,
        cache_ttl: int = 1800  # キャッシュ有効期限（秒）：デフォルト30分
    ):
        self.google_api_key = google_api_key
        self.urlscan_api_key = urlscan_api_key
        self.cache_ttl = cache_ttl
        # キャッシュ: url -> (URLCheckResult, expire_timestamp)
        self._cache: Dict[str, Tuple[Optional[URLCheckResult], float]] = {}
        self._session: Optional[aiohttp.ClientSession] = None

    async def get_session(self) -> aiohttp.ClientSession:
        """aiohttpのセッションを取得または作成する"""
        if self._session is None or self._session.closed:
            self._session = aiohttp.ClientSession()
        return self._session

    async def close(self):
        """セッションをクローズする"""
        if self._session and not self._session.closed:
            await self._session.close()

    @staticmethod
    def extract_urls(text: str) -> List[str]:
        """テキストからURLを抽出・正規化する"""
        if not text:
            return []

        raw_matches = URL_PATTERN.findall(text)
        cleaned_urls = []
        for match in raw_matches:
            # 末尾の一般的な句読点記号（. , ; ! ? など）を除去
            url = re.sub(r'[\.,;:!?]+$', '', match)
            if url.startswith("www."):
                url = "http://" + url
            if url not in cleaned_urls:
                cleaned_urls.append(url)
        return cleaned_urls

    def _get_from_cache(self, url: str) -> Tuple[bool, Optional[URLCheckResult]]:
        """キャッシュから判定結果を取得（ヒット時は (True, result)、ミス時は (False, None)）"""
        now = time.time()
        if url in self._cache:
            result, expire = self._cache[url]
            if now < expire:
                return True, result
            del self._cache[url]
        return False, None

    def _save_to_cache(self, url: str, result: Optional[URLCheckResult]):
        """判定結果をキャッシュに保存する"""
        # メモリ肥大化防止（5000件超過時は古いキーを整理）
        if len(self._cache) > 5000:
            now = time.time()
            self._cache = {k: v for k, v in self._cache.items() if v[1] > now}

        ttl = self.cache_ttl
        # 危険なURLはより長く（24時間）キャッシュ保持
        if result and result.is_malicious:
            ttl = 86400

        self._cache[url] = (result, time.time() + ttl)

    async def check_google_safebrowsing(self, session: aiohttp.ClientSession, url: str) -> Optional[URLCheckResult]:
        """Google Safe Browsing Lookup API (v4) でURLを判定する"""
        if not self.google_api_key:
            return None

        endpoint = f"https://safebrowsing.googleapis.com/v4/threatMatches:find?key={self.google_api_key}"
        payload = {
            "client": {
                "clientId": "beast-detector",
                "clientVersion": "1.0.0"
            },
            "threatInfo": {
                "threatTypes": [
                    "MALWARE",
                    "SOCIAL_ENGINEERING",
                    "UNWANTED_SOFTWARE",
                    "POTENTIALLY_HARMFUL_APPLICATION"
                ],
                "platformTypes": ["ANY_PLATFORM"],
                "threatEntryTypes": ["URL"],
                "threatEntries": [{"url": url}]
            }
        }

        try:
            timeout = aiohttp.ClientTimeout(total=4)
            async with session.post(endpoint, json=payload, timeout=timeout) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    matches = data.get("matches", [])
                    if matches:
                        match = matches[0]
                        threat_type = match.get("threatType", "MALICIOUS")
                        return URLCheckResult(
                            is_malicious=True,
                            url=url,
                            threat_type=threat_type,
                            source="Google Safe Browsing",
                            details=f"Threat detected: {threat_type}"
                        )
                elif resp.status == 400:
                    err_msg = await resp.text()
                    print(f"[SafeBrowsing] Bad Request: {err_msg}")
                elif resp.status == 403:
                    print("[SafeBrowsing] APIキーが無効または権限がありません")
        except Exception as e:
            print(f"[SafeBrowsing] 判定リクエスト中にエラー ({url}): {e}")

        return None

    async def check_urlscan_search(self, session: aiohttp.ClientSession, url: str) -> Optional[URLCheckResult]:
        """urlscan.io Search API で過去のスキャン結果から判定する"""
        headers = {}
        if self.urlscan_api_key:
            headers["API-Key"] = self.urlscan_api_key

        try:
            # URLエンコードして完全一致検索
            query = f'page.url:"{url}"'
            encoded_query = urllib.parse.quote(query)
            endpoint = f"https://urlscan.io/api/v1/search/?q={encoded_query}&size=3"

            timeout = aiohttp.ClientTimeout(total=5)
            async with session.get(endpoint, headers=headers, timeout=timeout) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    results = data.get("results", [])
                    for item in results:
                        verdicts = item.get("verdicts", {})
                        overall = verdicts.get("overall", {})
                        urlscan_verdict = verdicts.get("urlscan", {})
                        engines = verdicts.get("engines", {})

                        score = overall.get("score", 0) or engines.get("score", 0)
                        malicious = (
                            overall.get("malicious", False)
                            or urlscan_verdict.get("malicious", False)
                            or engines.get("malicious", False)
                        )

                        if malicious or score >= 50:
                            categories = overall.get("categories", [])
                            threat_type = ", ".join(categories) if categories else "PHISHING / MALICIOUS"
                            return URLCheckResult(
                                is_malicious=True,
                                url=url,
                                threat_type=threat_type,
                                source="urlscan.io",
                                details=f"urlscan score: {score}"
                            )
                elif resp.status == 429:
                    print("[urlscan.io] レート制限に達しました")
                elif resp.status == 403 and self.urlscan_api_key:
                    print("[urlscan.io] APIキーが無効です")
        except Exception as e:
            print(f"[urlscan.io] 検索中にエラー ({url}): {e}")

        return None

    async def submit_urlscan_scan(self, session: aiohttp.ClientSession, url: str):
        """urlscan.io に新規スキャンをリクエストする（バックグラウンド実行用）"""
        if not self.urlscan_api_key:
            return

        endpoint = "https://urlscan.io/api/v1/scan/"
        headers = {
            "API-Key": self.urlscan_api_key,
            "Content-Type": "application/json"
        }
        payload = {"url": url, "visibility": "unlisted"}

        try:
            timeout = aiohttp.ClientTimeout(total=5)
            async with session.post(endpoint, json=payload, headers=headers, timeout=timeout) as resp:
                if resp.status == 200:
                    data = await resp.json()
                    scan_id = data.get("uuid")
                    print(f"[urlscan.io] スキャン依頼完了: {url} (ID: {scan_id})")
        except Exception as e:
            print(f"[urlscan.io] スキャン依頼エラー ({url}): {e}")

    async def check_url(self, url: str) -> Optional[URLCheckResult]:
        """単一のURLを判定する（Google Safe Browsing と urlscan.io の両方を活用）"""
        # キャッシュ確認
        cached, cached_result = self._get_from_cache(url)
        if cached:
            return cached_result

        session = await self.get_session()

        # 1. Google Safe Browsing API で確認
        result = await self.check_google_safebrowsing(session, url)
        if result and result.is_malicious:
            self._save_to_cache(url, result)
            return result

        # 2. urlscan.io Search API で確認
        result = await self.check_urlscan_search(session, url)
        if result and result.is_malicious:
            self._save_to_cache(url, result)
            return result

        # 安全と判定（または未検知）
        self._save_to_cache(url, None)
        return None

    async def check_message_content(self, text: str) -> Optional[URLCheckResult]:
        """メッセージテキスト内のすべてのURLを検査し、危険なURLがあればその結果を返す"""
        urls = self.extract_urls(text)
        if not urls:
            return None

        session = await self.get_session()

        for url in urls:
            result = await self.check_url(url)
            if result and result.is_malicious:
                return result

            # 初見の安全/未知URLでurlscan APIキーがあれば、バックグラウンドでスキャン依頼を出して将来に備える
            if self.urlscan_api_key:
                # 検索にヒットしなかったURLを非同期でスキャン登録
                import asyncio
                asyncio.create_task(self.submit_urlscan_scan(session, url))

        return None
