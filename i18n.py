import os
import json
from typing import Any, Dict, Optional
import discord
from discord import app_commands

LOCALES_DIR = os.path.join(os.path.dirname(__file__), "locales")
DEFAULT_LOCALE = "en"

_translations: Dict[str, Dict[str, Any]] = {}


def load_translations(directory: str = LOCALES_DIR):
    """locales/ ディレクトリからすべての翻訳 JSON ファイルを読み込む"""
    global _translations
    _translations.clear()

    if not os.path.exists(directory):
        return

    for filename in os.listdir(directory):
        if filename.endswith(".json"):
            locale_name = filename[:-5]
            file_path = os.path.join(directory, filename)
            try:
                with open(file_path, "r", encoding="utf-8") as f:
                    _translations[locale_name] = json.load(f)
            except Exception as e:
                print(f"[i18n] 翻訳ファイル読み込みエラー ({filename}): {e}")


# 初期ロード
load_translations()


def get_supported_locales() -> Dict[str, str]:
    """サポートされているロケールと言語名の辞書を返す"""
    return {
        loc: data.get("language_name", loc)
        for loc, data in _translations.items()
    }


def get_locale_name(locale: str) -> str:
    """ロケールコードから言語名を取得する"""
    return _translations.get(locale, {}).get("language_name", locale)


def _get_nested_val(data: dict, key_path: str) -> Optional[Any]:
    keys = key_path.split(".")
    curr = data
    for k in keys:
        if isinstance(curr, dict) and k in curr:
            curr = curr[k]
        else:
            return None
    return curr


def t(key: str, lang: Optional[str] = None, **kwargs) -> str:
    """指定キーの翻訳文字列を取得し、kwargs でフォーマットして返す"""
    if not lang or lang not in _translations:
        lang = DEFAULT_LOCALE

    # 指定言語で検索
    val = _get_nested_val(_translations.get(lang, {}), key)

    # 見つからない場合はデフォルト言語（英語）にフォールバック
    if val is None and lang != DEFAULT_LOCALE:
        val = _get_nested_val(_translations.get(DEFAULT_LOCALE, {}), key)

    # それでも見つからない場合はキー名を返す
    if val is None:
        return key

    if not isinstance(val, str):
        return str(val)

    if kwargs:
        try:
            return val.format(**kwargs)
        except Exception:
            return val
    return val


def map_discord_locale(locale: discord.Locale) -> str:
    """Discord の Locale をサポート言語コードにマッピングする"""
    loc_str = str(locale).lower().replace("_", "-")

    # 完全一致（大文字小文字無視）
    for k in _translations.keys():
        if k.lower() == loc_str:
            return k

    # 繁体字/簡体字中国語の判定
    if "tw" in loc_str or "taiwan" in loc_str or "hant" in loc_str:
        if "zh-TW" in _translations:
            return "zh-TW"
    if "cn" in loc_str or "china" in loc_str or "hans" in loc_str:
        if "zh-CN" in _translations:
            return "zh-CN"

    # 言語プレフィックス一致（例: "pt-pt" -> "pt-BR" や "es-es" -> "es"）
    prefix = loc_str.split("-")[0]
    for k in _translations.keys():
        if k.lower() == prefix:
            return k
        if k.lower().startswith(prefix + "-"):
            return k

    return DEFAULT_LOCALE


def resolve_locale(
    guild_id: Optional[int] = None,
    guild: Optional[discord.Guild] = None,
    guild_config: Optional[dict] = None
) -> str:
    """ギルド設定、サーバー優先言語、デフォルト言語の順で解決する"""
    # 1. ギルド設定の明示的な言語
    if guild_config:
        cfg_lang = guild_config.get("language")
        if cfg_lang and cfg_lang != "auto" and cfg_lang in _translations:
            return cfg_lang

    # 2. ギルドの preferred_locale
    if guild and hasattr(guild, "preferred_locale") and guild.preferred_locale:
        mapped = map_discord_locale(guild.preferred_locale)
        if mapped in _translations:
            return mapped

    # 3. デフォルト
    return DEFAULT_LOCALE
