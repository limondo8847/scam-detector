import asyncio
import unittest
from unittest.mock import AsyncMock, MagicMock
from file_detector import FileDetector, FileCheckResult


class TestFileDetector(unittest.TestCase):
    def setUp(self):
        self.detector = FileDetector(api_key="test_api_key")

    def test_compute_sha256(self):
        data = b"Hello, World!"
        # sha256 of "Hello, World!" is dffd6021bb2bd5b0af676290809ec3a53191dd81c7f70a4b28688a362182986f
        expected = "dffd6021bb2bd5b0af676290809ec3a53191dd81c7f70a4b28688a362182986f"
        self.assertEqual(self.detector.compute_sha256(data), expected)

    def test_cache_mechanism(self):
        h = "abc123hash"
        # 最初はキャッシュなし
        cached, res = self.detector._get_from_cache(h)
        self.assertFalse(cached)

        # キャッシュ保存
        self.detector._save_to_cache(h, None)
        cached, res = self.detector._get_from_cache(h)
        self.assertTrue(cached)
        self.assertIsNone(res)

        # 悪意ある結果のキャッシュ
        mal_res = FileCheckResult(
            is_malicious=True,
            filename="virus.exe",
            file_hash=h,
            threat_name="Trojan.Generic",
            engines_detected=15,
            total_engines=35
        )
        self.detector._save_to_cache(h, mal_res)
        cached, res = self.detector._get_from_cache(h)
        self.assertTrue(cached)
        self.assertIsNotNone(res)
        self.assertEqual(res.threat_name, "Trojan.Generic")

    def test_check_hash_infected(self):
        async def run_test():
            mock_session = MagicMock()
            mock_resp = AsyncMock()
            mock_resp.status = 200
            mock_resp.json = AsyncMock(return_value={
                "scan_results": {
                    "scan_all_result_i": 1,
                    "scan_all_result_a": "Infected",
                    "total_detected_avs": 12,
                    "total_avs": 35,
                    "scan_details": {
                        "ClamAV": {"threat_found": "Win.Trojan.Agent"},
                        "ESET": {"threat_found": "Win32/Trojan"}
                    }
                }
            })
            mock_session.get.return_value.__aenter__.return_value = mock_resp

            with unittest.mock.patch.object(self.detector, "get_session", new=AsyncMock(return_value=mock_session)):
                result = await self.detector.check_hash("testhash123", filename="malicious.exe")
                self.assertIsNotNone(result)
                self.assertTrue(result.is_malicious)
                self.assertEqual(result.threat_name, "Win.Trojan.Agent")
                self.assertEqual(result.engines_detected, 12)
                self.assertEqual(result.total_engines, 35)

        asyncio.run(run_test())

    def test_check_hash_clean(self):
        async def run_test():
            mock_session = MagicMock()
            mock_resp = AsyncMock()
            mock_resp.status = 200
            mock_resp.json = AsyncMock(return_value={
                "scan_results": {
                    "scan_all_result_i": 0,
                    "scan_all_result_a": "No threat found",
                    "total_detected_avs": 0,
                    "total_avs": 35,
                    "scan_details": {}
                }
            })
            mock_session.get.return_value.__aenter__.return_value = mock_resp

            with unittest.mock.patch.object(self.detector, "get_session", new=AsyncMock(return_value=mock_session)):
                result = await self.detector.check_hash("cleanhash123", filename="safe.txt")
                self.assertIsNone(result)

        asyncio.run(run_test())

    def test_check_hash_not_found(self):
        async def run_test():
            mock_session = MagicMock()
            mock_resp = AsyncMock()
            mock_resp.status = 404
            mock_session.get.return_value.__aenter__.return_value = mock_resp

            with unittest.mock.patch.object(self.detector, "get_session", new=AsyncMock(return_value=mock_session)):
                result = await self.detector.check_hash("unknownhash", filename="unknown.txt")
                self.assertIsNone(result)

        asyncio.run(run_test())

    def test_is_executable_extensions(self):
        # 実行可能拡張子の判定
        exec_files = [
            "game.exe", "tool.DLL", "malware.SCR", "script.bat", "run.cmd",
            "setup.msi", "payload.ps1", "macro.vbs", "install.sh", "binary.elf",
            "app.apk", "library.jar", "bot.py", "archive.zip", "data.rar",
            "files.7z", "disk.iso", "invoice.docm", "sheet.xlsm",
            "fake_image.png.exe", "music.mp3.scr"
        ]
        for fname in exec_files:
            self.assertTrue(
                FileDetector.is_executable(fname),
                f"{fname} should be recognized as executable"
            )

        # 実行可能でない拡張子の判定
        non_exec_files = [
            "document.txt", "image.png", "photo.jpg", "video.mp4",
            "audio.mp3", "README.md", "data.json", "styles.css",
            "index.html", "backup.exe.txt"
        ]
        for fname in non_exec_files:
            self.assertFalse(
                FileDetector.is_executable(fname),
                f"{fname} should NOT be recognized as executable"
            )

    def test_is_executable_magic_bytes(self):
        # 偽装されたWindows PEバイナリ (MZ)
        fake_png_pe = b"MZ\x90\x00" + b"\x00" * 60
        self.assertTrue(FileDetector.is_executable("fake.png", fake_png_pe))

        # Linux ELF
        elf_bytes = b"\x7fELF\x02\x01\x01\x00"
        self.assertTrue(FileDetector.is_executable("unknown_bin", elf_bytes))

        # ZIP / APK / JAR
        zip_bytes = b"PK\x03\x04\x14\x00"
        self.assertTrue(FileDetector.is_executable("data.bin", zip_bytes))

        # 通常のPNG画像
        real_png = b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR"
        self.assertFalse(FileDetector.is_executable("photo.png", real_png))

    def test_check_file_skips_non_executable(self):
        async def run_test():
            # 非実行可能ファイルの場合はAPIリクエストを行わずに即Noneを返す
            real_png = b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR"
            mock_session = MagicMock()

            with unittest.mock.patch.object(self.detector, "get_session", new=AsyncMock(return_value=mock_session)):
                result = await self.detector.check_file(real_png, "photo.png")
                self.assertIsNone(result)
                # get_session 自体が呼ばれていない（API通信なし）
                mock_session.get.assert_not_called()
                mock_session.post.assert_not_called()

        asyncio.run(run_test())


if __name__ == "__main__":
    unittest.main()

