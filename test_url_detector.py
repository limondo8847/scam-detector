import unittest
import asyncio
from unittest.mock import AsyncMock, patch, MagicMock
from url_detector import URLDetector, URLCheckResult


class TestURLDetector(unittest.TestCase):
    def setUp(self):
        self.detector = URLDetector(
            google_api_key="test_google_key",
            urlscan_api_key="test_urlscan_key"
        )

    def test_extract_urls(self):
        text = "Check this out https://malicious-site.com/login and http://test.org/abc?q=1, also www.example.com."
        urls = self.detector.extract_urls(text)
        expected = [
            "https://malicious-site.com/login",
            "http://test.org/abc?q=1",
            "http://www.example.com"
        ]
        self.assertEqual(urls, expected)

    def test_extract_urls_empty(self):
        self.assertEqual(self.detector.extract_urls("No urls here!"), [])
        self.assertEqual(self.detector.extract_urls(""), [])

    def test_cache_mechanism(self):
        url = "https://safe-site.com"
        # 最初はキャッシュにない
        cached, res = self.detector._get_from_cache(url)
        self.assertFalse(cached)

        # キャッシュに保存
        self.detector._save_to_cache(url, None)
        cached, res = self.detector._get_from_cache(url)
        self.assertTrue(cached)
        self.assertIsNone(res)

        # 危険なURLのキャッシュ
        mal_url = "https://danger.com"
        mal_res = URLCheckResult(is_malicious=True, url=mal_url, threat_type="MALWARE")
        self.detector._save_to_cache(mal_url, mal_res)
        cached, res = self.detector._get_from_cache(mal_url)
        self.assertTrue(cached)
        self.assertIsNotNone(res)
        self.assertEqual(res.threat_type, "MALWARE")

    def test_google_safebrowsing_match(self):
        async def run_test():
            mock_session = MagicMock()
            mock_resp = AsyncMock()
            mock_resp.status = 200
            mock_resp.json = AsyncMock(return_value={
                "matches": [{
                    "threatType": "SOCIAL_ENGINEERING",
                    "threat": {"url": "https://phishing.com"}
                }]
            })
            mock_session.post.return_value.__aenter__.return_value = mock_resp

            result = await self.detector.check_google_safebrowsing(mock_session, "https://phishing.com")
            self.assertIsNotNone(result)
            self.assertTrue(result.is_malicious)
            self.assertEqual(result.threat_type, "SOCIAL_ENGINEERING")
            self.assertEqual(result.source, "Google Safe Browsing")

        asyncio.run(run_test())

    def test_urlscan_search_match(self):
        async def run_test():
            mock_session = MagicMock()
            mock_resp = AsyncMock()
            mock_resp.status = 200
            mock_resp.json = AsyncMock(return_value={
                "results": [{
                    "verdicts": {
                        "overall": {
                            "malicious": True,
                            "score": 100,
                            "categories": ["phishing"]
                        }
                    }
                }]
            })
            mock_session.get.return_value.__aenter__.return_value = mock_resp

            result = await self.detector.check_urlscan_search(mock_session, "https://scam-discord.com")
            self.assertIsNotNone(result)
            self.assertTrue(result.is_malicious)
            self.assertEqual(result.source, "urlscan.io")

        asyncio.run(run_test())


if __name__ == "__main__":
    unittest.main()
