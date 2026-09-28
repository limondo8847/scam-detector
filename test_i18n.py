import unittest
import os
import json
import discord
from i18n import (
    load_translations,
    t,
    resolve_locale,
    map_discord_locale,
    get_supported_locales,
    DEFAULT_LOCALE,
    LOCALES_DIR,
)


class TestI18n(unittest.TestCase):
    def setUp(self):
        load_translations()

    def test_default_locale_is_en(self):
        self.assertEqual(DEFAULT_LOCALE, "en")

    def test_supported_locales_loaded(self):
        locales = get_supported_locales()
        expected = ["en", "ja", "es", "zh-CN", "zh-TW", "ko", "fr", "de", "hi", "pt-BR", "bn", "ru", "ar"]
        for loc in expected:
            self.assertIn(loc, locales, f"Locale {loc} should be loaded")

    def test_key_parity_across_locales(self):
        """全言語ファイルが en.json と同じキーを持っているかテスト"""
        with open(os.path.join(LOCALES_DIR, "en.json"), "r", encoding="utf-8") as f:
            en_data = json.load(f)

        def get_all_keys(d, prefix=""):
            keys = set()
            for k, v in d.items():
                full_key = f"{prefix}.{k}" if prefix else k
                if isinstance(v, dict):
                    keys.update(get_all_keys(v, full_key))
                else:
                    keys.add(full_key)
            return keys

        en_keys = get_all_keys(en_data)

        for filename in os.listdir(LOCALES_DIR):
            if filename.endswith(".json") and filename != "en.json":
                with open(os.path.join(LOCALES_DIR, filename), "r", encoding="utf-8") as f:
                    data = json.load(f)
                data_keys = get_all_keys(data)
                missing = en_keys - data_keys
                self.assertEqual(len(missing), 0, f"{filename} is missing keys: {missing}")

    def test_translation_formatting(self):
        msg_en = t("detection.warn_prefix", "en", mention="@User", confidence="95.5")
        self.assertEqual(msg_en, "@User Detected a suspected scam image (Confidence: 95.5%).")

        msg_ja = t("detection.warn_prefix", "ja", mention="@User", confidence="95.5")
        self.assertEqual(msg_ja, "@User 詐欺の疑いがある画像（確信度: 95.5%）を検出しました。")

    def test_fallback_behavior(self):
        # 存在しない言語は en にフォールバック
        msg = t("actions.delete", "unknown_lang")
        self.assertEqual(msg, "Delete only")

        # 存在しないキーはキー名そのものを返す
        msg_missing = t("non_existent_key.sub", "ja")
        self.assertEqual(msg_missing, "non_existent_key.sub")

    def test_resolve_locale(self):
        # 1. 明示設定
        self.assertEqual(resolve_locale(guild_config={"language": "ja"}), "ja")
        self.assertEqual(resolve_locale(guild_config={"language": "es"}), "es")

        # 2. auto または未設定の場合はサーバーロケール
        class MockGuild:
            def __init__(self, preferred_locale):
                self.preferred_locale = preferred_locale

        guild_ja = MockGuild(discord.Locale.japanese)
        self.assertEqual(resolve_locale(guild=guild_ja, guild_config={"language": "auto"}), "ja")

        guild_fr = MockGuild(discord.Locale.french)
        self.assertEqual(resolve_locale(guild=guild_fr, guild_config={}), "fr")

        # 3. 未知のロケールやNoneはデフォルトの en
        self.assertEqual(resolve_locale(guild=None, guild_config={}), "en")


    def test_get_locale_name(self):
        from i18n import get_locale_name
        self.assertEqual(get_locale_name("ja"), "日本語")
        self.assertEqual(get_locale_name("en"), "English")
        self.assertEqual(get_locale_name("es"), "Español")
        self.assertEqual(get_locale_name("unknown"), "unknown")

    def test_settings_language_workflow(self):
        from bot import get_guild_lang, set_guild_value, get_guild_config, config

        test_guild_id = 9999999999

        # 初期状態（未設定）
        lang = get_guild_lang(test_guild_id)
        self.assertEqual(lang, "en")

        # 日本語に設定
        set_guild_value(test_guild_id, "language", "ja")
        lang = get_guild_lang(test_guild_id)
        self.assertEqual(lang, "ja")

        # スペイン語に設定
        set_guild_value(test_guild_id, "language", "es")
        lang = get_guild_lang(test_guild_id)
        self.assertEqual(lang, "es")

        # クリーンアップ
        if "guilds" in config and str(test_guild_id) in config["guilds"]:
            del config["guilds"][str(test_guild_id)]
            from bot import save_config
            save_config(config)


if __name__ == "__main__":
    unittest.main()
