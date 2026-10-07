import os
import json
import shutil
import asyncio
import datetime
import discord
from discord import app_commands
from discord.ext import commands
from dotenv import load_dotenv
from detector import ScamDetector
from train import train_model
from url_detector import URLDetector
from file_detector import FileDetector
from i18n import (
    t,
    resolve_locale,
    get_supported_locales,
    get_locale_name,
    DEFAULT_LOCALE,
)

# 環境変数の読み込み
load_dotenv()
TOKEN = os.getenv("DISCORD_TOKEN")
GUILD_ID = os.getenv("GUILD_ID")
REVIEW_CHANNEL_ID = os.getenv("REVIEW_CHANNEL_ID")
GOOGLE_SAFE_BROWSING_API_KEY = os.getenv("GOOGLE_SAFE_BROWSING_API_KEY")
URLSCAN_API_KEY = os.getenv("URLSCAN_API_KEY")
METADEFENDER_API_KEY = os.getenv("METADEFENDER_API_KEY")

# BOTオーナーのDiscordユーザーID（特権コマンドが使用可能な唯一のユーザ）
OWNER_ID = 1439871778632503361

# 設定ファイルパス
CONFIG_PATH = "config.json"

# 検知時の措置の定数
ACTION_DELETE  = "delete"   # メッセージ削除のみ
ACTION_TIMEOUT = "timeout"  # タイムアウト（+削除）
ACTION_KICK    = "kick"     # キック（+削除）
ACTION_BAN     = "ban"      # BAN（+削除）

# タイムアウトのデフォルト時間（分）
DEFAULT_TIMEOUT_MINUTES = 60

def create_hijack_warning_embed(lang: str = DEFAULT_LOCALE, notice_type: str = "image", is_url: bool = False) -> discord.Embed:
    """アカウント乗っ取りの注意喚起用Embedを作成する"""
    if is_url or notice_type == "url":
        desc_key = "hijack_warning.description_url"
    elif notice_type == "file":
        desc_key = "hijack_warning.description_file"
    else:
        desc_key = "hijack_warning.description"

    embed = discord.Embed(
        title=t("hijack_warning.title", lang),
        description=t(desc_key, lang),
        color=discord.Color.red()
    )
    embed.add_field(
        name=t("hijack_warning.mobile_title", lang),
        value=t("hijack_warning.mobile_steps", lang),
        inline=False
    )
    embed.add_field(
        name=t("hijack_warning.pc_title", lang),
        value=t("hijack_warning.pc_steps", lang),
        inline=False
    )
    embed.set_footer(text=t("hijack_warning.footer", lang))
    return embed


def load_config() -> dict:
    if os.path.exists(CONFIG_PATH):
        with open(CONFIG_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    return {}


def save_config(config: dict):
    with open(CONFIG_PATH, "w", encoding="utf-8") as f:
        json.dump(config, f, ensure_ascii=False, indent=2)


def get_guild_config(guild_id: int) -> dict:
    """ギルド単位の設定を取得する。存在しない場合は空辞書を返す"""
    return config.get("guilds", {}).get(str(guild_id), {})


def set_guild_value(guild_id: int, key: str, value):
    """ギルド単位の設定を更新して保存する"""
    if "guilds" not in config:
        config["guilds"] = {}
    gid = str(guild_id)
    if gid not in config["guilds"]:
        config["guilds"][gid] = {}
    config["guilds"][gid][key] = value
    save_config(config)


def get_guild_lang(guild_id: int = None, guild: discord.Guild = None) -> str:
    """ギルド設定またはサーバーの優先言語から言語コードを取得する"""
    guild_cfg = get_guild_config(guild_id) if guild_id else {}
    return resolve_locale(guild_id=guild_id, guild=guild, guild_config=guild_cfg)


# 起動時に設定を読み込む
config = load_config()

# インテントの設定
intents = discord.Intents.default()
intents.message_content = True
intents.guilds = True
intents.messages = True

# ボットの作成
bot = commands.Bot(command_prefix="!", intents=intents)

# 詐欺検出器の初期化（モデルがなければ自動で初期学習が実行されます）
detector = ScamDetector(model_path="scam_detector.pth", threshold=0.85)

# 危険URL検出器の初期化（Google Safe Browsing / urlscan.io）
url_detector = URLDetector(
    google_api_key=GOOGLE_SAFE_BROWSING_API_KEY,
    urlscan_api_key=URLSCAN_API_KEY
)

# ファイルマルウェア検査器の初期化（MetaDefender Cloud）
file_detector = FileDetector(api_key=METADEFENDER_API_KEY)

# 再学習タスクのロック（複数同時実行によるCPU過負荷や競合を防止）
training_lock = asyncio.Lock()

# 報告画像の一時保管ディレクトリ
PENDING_DIR = os.path.join("images", "pending")


def get_next_label_dir() -> str:
    """images/ 以下の数値ディレクトリの次の番号を返す"""
    existing = [
        d for d in os.listdir("images")
        if os.path.isdir(os.path.join("images", d)) and d.isdigit()
    ]
    next_num = max((int(d) for d in existing), default=0) + 1
    return os.path.join("images", str(next_num))


class ReviewView(discord.ui.View):
    """承認・却下ボタンのView（ボット再起動後も機能するようpersistentで実装）"""

    def __init__(self, message_id: str, lang: str = DEFAULT_LOCALE):
        super().__init__(timeout=None)
        self.message_id = message_id
        self.lang = lang
        self.pending_folder = os.path.join(PENDING_DIR, message_id)

        # 言語に合わせてボタンラベルを設定
        self.approve_button.label = t("review.btn_approve", lang)
        self.reject_button.label = t("review.btn_reject", lang)

    @discord.ui.button(label="Approve", style=discord.ButtonStyle.success, custom_id="review_approve")
    async def approve_button(self, interaction: discord.Interaction, button: discord.ui.Button):
        lang = get_guild_lang(interaction.guild_id, interaction.guild) if interaction.guild else self.lang
        folder = os.path.join(PENDING_DIR, self.message_id)

        if not os.path.exists(folder):
            await interaction.response.send_message(t("review.not_found", lang), ephemeral=True)
            self._disable_all()
            await interaction.message.edit(view=self)
            return

        dest = get_next_label_dir()
        shutil.move(folder, dest)
        print(f"[承認] {folder} → {dest} に移動しました")

        self._disable_all()
        await interaction.message.edit(
            content=t("review.msg_approved", lang, dest=os.path.basename(dest)),
            view=self
        )
        await interaction.response.send_message(t("review.response_approved", lang), ephemeral=True)

    @discord.ui.button(label="Reject", style=discord.ButtonStyle.danger, custom_id="review_reject")
    async def reject_button(self, interaction: discord.Interaction, button: discord.ui.Button):
        lang = get_guild_lang(interaction.guild_id, interaction.guild) if interaction.guild else self.lang
        folder = os.path.join(PENDING_DIR, self.message_id)
        if os.path.exists(folder):
            shutil.rmtree(folder)
            print(f"[却下] {folder} を削除しました")

        self._disable_all()
        await interaction.message.edit(
            content=t("review.msg_rejected", lang),
            view=self
        )
        await interaction.response.send_message(t("review.response_rejected", lang), ephemeral=True)

    def _disable_all(self):
        for item in self.children:
            item.disabled = True


@bot.event
async def on_ready():
    print(f"ログインしました: {bot.user.name} ({bot.user.id})")

    # Persistent Viewの登録（再起動後もボタンが機能するように）
    if os.path.exists(PENDING_DIR):
        for folder_name in os.listdir(PENDING_DIR):
            if folder_name.isdigit():
                bot.add_view(ReviewView(message_id=folder_name))
    bot.add_view(ReviewView(message_id="0"))

    # アプリケーションコマンドの同期
    if GUILD_ID:
        guild = discord.Object(id=int(GUILD_ID))
        bot.tree.copy_global_to(guild=guild)
        await bot.tree.sync(guild=guild)
        print(f"ギルド {GUILD_ID} にコマンドを同期しました（即時反映用）。")
    else:
        await bot.tree.sync()
        print("グローバルにコマンドを同期しました（反映に最大1時間かかる場合があります）。")

    if not REVIEW_CHANNEL_ID:
        print("警告: REVIEW_CHANNEL_ID が設定されていません。承認フローが機能しません。")

    if GOOGLE_SAFE_BROWSING_API_KEY:
        print("URL検知: Google Safe Browsing API が有効です。")
    if URLSCAN_API_KEY:
        print("URL検知: urlscan.io API が有効です。")
    if not GOOGLE_SAFE_BROWSING_API_KEY and not URLSCAN_API_KEY:
        print("警告: GOOGLE_SAFE_BROWSING_API_KEY および URLSCAN_API_KEY が未設定です。.env を設定するとURL検知が機能します。")

    if METADEFENDER_API_KEY:
        print("ファイル検査: MetaDefender Cloud API が有効です。")
    else:
        print("警告: METADEFENDER_API_KEY が未設定です。.env を設定すると添付ファイルのマルウェア検査が機能します。")


# メッセージ監視イベント
@bot.event
async def on_message(message):
    if message.author.bot:
        return

    # メッセージ本文内のURLを検査
    if message.content:
        try:
            url_result = await url_detector.check_message_content(message.content)
            if url_result and url_result.is_malicious:
                print(f"[検知] 危険なURLを検出: 送信者={message.author} ({message.author.id}), URL={url_result.url}, 脅威={url_result.threat_type}, 検知元={url_result.source}")

                guild_id = message.guild.id if message.guild else None
                guild_cfg = get_guild_config(guild_id) if guild_id else {}
                lang = get_guild_lang(guild_id, message.guild)

                action = guild_cfg.get("action", ACTION_DELETE)
                timeout_minutes = guild_cfg.get("timeout_minutes", DEFAULT_TIMEOUT_MINUTES)

                # メッセージ削除は常に実行
                await message.delete()

                # 送信ユーザーに注意喚起DMを送信（可能な場合）
                try:
                    dm_embed = create_hijack_warning_embed(lang, is_url=True)
                    await message.author.send(embed=dm_embed)
                    print(f"[DM通知] {message.author} に注意喚起DM (Embed) を送信しました")
                except Exception as dm_err:
                    print(f"[DM通知スキップ] {message.author} へのDM送信に失敗しました: {dm_err}")

                member = message.guild.get_member(message.author.id) if message.guild else None
                warn_parts = [
                    t("detection.warn_url_prefix", lang, mention=message.author.mention, threat_type=url_result.threat_type)
                ]

                if action == ACTION_TIMEOUT and member:
                    until = discord.utils.utcnow() + datetime.timedelta(minutes=timeout_minutes)
                    await member.timeout(until, reason=f"Malicious URL detected: {url_result.url}")
                    warn_parts.append(t("detection.action_timeout", lang, minutes=timeout_minutes))
                    print(f"[措置] {message.author} を {timeout_minutes}分タイムアウト")
                elif action == ACTION_KICK and member:
                    await member.kick(reason=f"Malicious URL detected: {url_result.url}")
                    warn_parts.append(t("detection.action_kick", lang))
                    print(f"[措置] {message.author} をキック")
                elif action == ACTION_BAN and message.guild:
                    await message.guild.ban(message.author, reason=f"Malicious URL detected: {url_result.url}", delete_message_days=1)
                    warn_parts.append(t("detection.action_ban", lang))
                    print(f"[措置] {message.author} をBAN")
                else:
                    warn_parts.append(t("detection.action_delete", lang))

                await message.channel.send(" ".join(warn_parts), delete_after=10.0)

                # ログチャンネルへ通知
                log_channel_id = guild_cfg.get("log_channel_id")
                if log_channel_id:
                    log_channel = bot.get_channel(int(log_channel_id))
                    if log_channel:
                        action_key_map = {
                            ACTION_DELETE:  "actions.delete",
                            ACTION_TIMEOUT: "actions.timeout",
                            ACTION_KICK:    "actions.kick",
                            ACTION_BAN:     "actions.ban",
                        }
                        action_label = t(action_key_map.get(action, "actions.delete"), lang, minutes=timeout_minutes)
                        embed = discord.Embed(
                            title=t("log.url_title", lang),
                            color=discord.Color.red()
                        )
                        embed.add_field(name=t("log.sender", lang), value=f"{message.author.mention} (`{message.author.id}`)", inline=False)
                        embed.add_field(name=t("log.channel", lang), value=message.channel.mention, inline=True)
                        embed.add_field(name=t("log.threat_type", lang), value=url_result.threat_type, inline=True)
                        embed.add_field(name=t("log.source", lang), value=url_result.source, inline=True)
                        embed.add_field(name=t("log.url", lang), value=f"`{url_result.url[:100]}`", inline=False)
                        embed.add_field(name=t("log.action", lang), value=action_label, inline=True)
                        embed.set_footer(text=f"{t('log.message_id', lang)}: {message.id}")
                        await log_channel.send(embed=embed)

                return
        except Exception as url_err:
            print(f"メッセージ監視中のURL判定エラー: {url_err}")

    for attachment in message.attachments:
        try:
            file_bytes = await attachment.read()

            # 1. MetaDefender Cloud によるファイルのマルウェア検査
            if file_detector.api_key:
                try:
                    file_result = await file_detector.check_file(file_bytes, attachment.filename)
                    if file_result and file_result.is_malicious:
                        print(f"[検知] マルウェアファイルを検出: 送信者={message.author} ({message.author.id}), ファイル={file_result.filename}, 脅威={file_result.threat_name}, 検知数={file_result.engines_detected}/{file_result.total_engines}")

                        guild_id = message.guild.id if message.guild else None
                        guild_cfg = get_guild_config(guild_id) if guild_id else {}
                        lang = get_guild_lang(guild_id, message.guild)

                        action = guild_cfg.get("action", ACTION_DELETE)
                        timeout_minutes = guild_cfg.get("timeout_minutes", DEFAULT_TIMEOUT_MINUTES)

                        # メッセージ削除は常に実行
                        await message.delete()

                        # 送信ユーザーに注意喚起DMを送信（可能な場合）
                        try:
                            dm_embed = create_hijack_warning_embed(lang, notice_type="file")
                            await message.author.send(embed=dm_embed)
                            print(f"[DM通知] {message.author} に注意喚起DM (Embed) を送信しました")
                        except Exception as dm_err:
                            print(f"[DM通知スキップ] {message.author} へのDM送信に失敗しました: {dm_err}")

                        member = message.guild.get_member(message.author.id) if message.guild else None
                        warn_parts = [
                            t("detection.warn_file_prefix", lang, mention=message.author.mention, threat_name=file_result.threat_name)
                        ]

                        if action == ACTION_TIMEOUT and member:
                            until = discord.utils.utcnow() + datetime.timedelta(minutes=timeout_minutes)
                            await member.timeout(until, reason=f"Malware file detected: {file_result.filename}")
                            warn_parts.append(t("detection.action_timeout", lang, minutes=timeout_minutes))
                            print(f"[措置] {message.author} を {timeout_minutes}分タイムアウト")
                        elif action == ACTION_KICK and member:
                            await member.kick(reason=f"Malware file detected: {file_result.filename}")
                            warn_parts.append(t("detection.action_kick", lang))
                            print(f"[措置] {message.author} をキック")
                        elif action == ACTION_BAN and message.guild:
                            await message.guild.ban(message.author, reason=f"Malware file detected: {file_result.filename}", delete_message_days=1)
                            warn_parts.append(t("detection.action_ban", lang))
                            print(f"[措置] {message.author} をBAN")
                        else:
                            warn_parts.append(t("detection.action_delete", lang))

                        await message.channel.send(" ".join(warn_parts), delete_after=10.0)

                        # ログチャンネルへ通知
                        log_channel_id = guild_cfg.get("log_channel_id")
                        if log_channel_id:
                            log_channel = bot.get_channel(int(log_channel_id))
                            if log_channel:
                                action_key_map = {
                                    ACTION_DELETE:  "actions.delete",
                                    ACTION_TIMEOUT: "actions.timeout",
                                    ACTION_KICK:    "actions.kick",
                                    ACTION_BAN:     "actions.ban",
                                }
                                action_label = t(action_key_map.get(action, "actions.delete"), lang, minutes=timeout_minutes)
                                embed = discord.Embed(
                                    title=t("log.file_title", lang),
                                    color=discord.Color.red()
                                )
                                embed.add_field(name=t("log.sender", lang), value=f"{message.author.mention} (`{message.author.id}`)", inline=False)
                                embed.add_field(name=t("log.channel", lang), value=message.channel.mention, inline=True)
                                embed.add_field(name=t("log.filename", lang), value=f"`{file_result.filename}`", inline=True)
                                embed.add_field(name=t("log.threat_name", lang), value=file_result.threat_name, inline=True)
                                if file_result.total_engines > 0:
                                    embed.add_field(name=t("log.detection_rate", lang), value=f"{file_result.engines_detected}/{file_result.total_engines}", inline=True)
                                embed.add_field(name=t("log.action", lang), value=action_label, inline=True)
                                embed.set_footer(text=f"{t('log.message_id', lang)}: {message.id}")
                                await log_channel.send(embed=embed)

                        break
                except Exception as file_err:
                    print(f"ファイルマルウェア検査エラー: {file_err}")

            # 2. 画像ファイルの場合は既存の詐欺画像検知（ScamDetector）
            if attachment.content_type and attachment.content_type.startswith("image/"):
                is_scam, confidence = detector.predict(file_bytes)

                if is_scam:
                    print(f"[検知] 詐欺画像を検出: 送信者={message.author} ({message.author.id}), 確信度={confidence:.4f}")

                    # ギルド設定と言語を取得
                    guild_id = message.guild.id if message.guild else None
                    guild_cfg = get_guild_config(guild_id) if guild_id else {}
                    lang = get_guild_lang(guild_id, message.guild)

                    action = guild_cfg.get("action", ACTION_DELETE)
                    timeout_minutes = guild_cfg.get("timeout_minutes", DEFAULT_TIMEOUT_MINUTES)

                    # メッセージ削除は常に実行
                    await message.delete()

                    # 送信ユーザーに注意喚起DMを送信（可能な場合）
                    try:
                        dm_embed = create_hijack_warning_embed(lang, notice_type="image")
                        await message.author.send(embed=dm_embed)
                        print(f"[DM通知] {message.author} に注意喚起DM (Embed) を送信しました")
                    except Exception as dm_err:
                        print(f"[DM通知スキップ] {message.author} へのDM送信に失敗しました: {dm_err}")

                    member = message.guild.get_member(message.author.id) if message.guild else None
                    warn_parts = [
                        t("detection.warn_prefix", lang, mention=message.author.mention, confidence=f"{confidence*100:.1f}")
                    ]

                    if action == ACTION_TIMEOUT and member:
                        until = discord.utils.utcnow() + datetime.timedelta(minutes=timeout_minutes)
                        await member.timeout(until, reason="Scam image detected")
                        warn_parts.append(t("detection.action_timeout", lang, minutes=timeout_minutes))
                        print(f"[措置] {message.author} を {timeout_minutes}分タイムアウト")
                    elif action == ACTION_KICK and member:
                        await member.kick(reason="Scam image detected")
                        warn_parts.append(t("detection.action_kick", lang))
                        print(f"[措置] {message.author} をキック")
                    elif action == ACTION_BAN and message.guild:
                        await message.guild.ban(message.author, reason="Scam image detected", delete_message_days=1)
                        warn_parts.append(t("detection.action_ban", lang))
                        print(f"[措置] {message.author} をBAN")
                    else:
                        warn_parts.append(t("detection.action_delete", lang))

                    await message.channel.send(" ".join(warn_parts), delete_after=10.0)

                    # ログチャンネルへ通知
                    log_channel_id = guild_cfg.get("log_channel_id")
                    if log_channel_id:
                        log_channel = bot.get_channel(int(log_channel_id))
                        if log_channel:
                            action_key_map = {
                                ACTION_DELETE:  "actions.delete",
                                ACTION_TIMEOUT: "actions.timeout",
                                ACTION_KICK:    "actions.kick",
                                ACTION_BAN:     "actions.ban",
                            }
                            action_label = t(action_key_map.get(action, "actions.delete"), lang, minutes=timeout_minutes)
                            embed = discord.Embed(
                                title=t("log.title", lang),
                                color=discord.Color.red()
                            )
                            embed.add_field(name=t("log.sender", lang), value=f"{message.author.mention} (`{message.author.id}`)", inline=False)
                            embed.add_field(name=t("log.channel", lang), value=message.channel.mention, inline=True)
                            embed.add_field(name=t("log.confidence", lang), value=f"{confidence*100:.1f}%", inline=True)
                            embed.add_field(name=t("log.action", lang), value=action_label, inline=True)
                            embed.set_footer(text=f"{t('log.message_id', lang)}: {message.id}")
                            await log_channel.send(embed=embed)

                    # 画像を pending に保存してレビュー依頼を送信
                    if REVIEW_CHANNEL_ID:
                        try:
                            pending_folder = os.path.join(PENDING_DIR, str(message.id))
                            os.makedirs(pending_folder, exist_ok=True)

                            fname = attachment.filename
                            if not fname.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
                                fname += ".jpg"
                            fpath = os.path.join(pending_folder, fname)

                            with open(fpath, "wb") as img_f:
                                img_f.write(file_bytes)

                            review_channel = bot.get_channel(int(REVIEW_CHANNEL_ID))
                            if review_channel is None:
                                review_channel = await bot.fetch_channel(int(REVIEW_CHANNEL_ID))

                            review_guild = review_channel.guild if hasattr(review_channel, "guild") else None
                            review_lang = get_guild_lang(review_guild.id, review_guild) if review_guild else DEFAULT_LOCALE

                            review_embed = discord.Embed(
                                title=t("review.auto_title", review_lang),
                                color=discord.Color.gold()
                            )
                            review_embed.add_field(name=t("review.sender", review_lang), value=f"{message.author.mention} (`{message.author.id}`)", inline=True)
                            review_embed.add_field(name=t("review.confidence", review_lang), value=f"{confidence*100:.1f}%", inline=True)
                            review_embed.add_field(name=t("review.temp_storage", review_lang), value=f"`{pending_folder}`", inline=False)
                            review_embed.set_footer(text=f"{t('review.message_id', review_lang)}: {message.id}")

                            view = ReviewView(message_id=str(message.id), lang=review_lang)
                            await review_channel.send(
                                embed=review_embed,
                                file=discord.File(fpath),
                                view=view
                            )
                            print(f"[レビュー] {pending_folder} に保存し、レビュー依頼を送信しました")
                        except Exception as review_err:
                            print(f"レビュー依頼の送信中にエラー: {review_err}")

                    break
        except Exception as e:
            print(f"メッセージ監視中のファイル・画像判定エラー: {e}")

    await bot.process_commands(message)


# ── /settings コマンドグループ ──────────────────────────────────────

class SettingsGroup(app_commands.Group):
    """ボット設定コマンドグループ（管理者のみ）"""

    def __init__(self):
        super().__init__(name="settings", description="Configure Beast Detector settings (Admin only)")

    @app_commands.command(name="action", description="Set action when a scam image is detected")
    @app_commands.default_permissions(administrator=True)
    @app_commands.describe(
        action="Action on detection",
        timeout_minutes="Timeout duration in minutes (only valid when action is timeout)"
    )
    @app_commands.choices(action=[
        app_commands.Choice(name="Delete only", value=ACTION_DELETE),
        app_commands.Choice(name="Timeout (+ Delete)", value=ACTION_TIMEOUT),
        app_commands.Choice(name="Kick (+ Delete)", value=ACTION_KICK),
        app_commands.Choice(name="Ban (+ Delete)", value=ACTION_BAN),
    ])
    async def action(
        self,
        interaction: discord.Interaction,
        action: str,
        timeout_minutes: int = DEFAULT_TIMEOUT_MINUTES
    ):
        lang = get_guild_lang(interaction.guild_id, interaction.guild)
        if not interaction.user.guild_permissions.administrator:
            await interaction.response.send_message(t("settings.admin_only", lang), ephemeral=True)
            return

        set_guild_value(interaction.guild_id, "action", action)
        if action == ACTION_TIMEOUT:
            set_guild_value(interaction.guild_id, "timeout_minutes", timeout_minutes)

        action_key_map = {
            ACTION_DELETE:  "actions.delete",
            ACTION_TIMEOUT: "actions.timeout",
            ACTION_KICK:    "actions.kick",
            ACTION_BAN:     "actions.ban",
        }
        action_label = t(action_key_map.get(action, "actions.delete"), lang, minutes=timeout_minutes)
        print(f"[設定] ギルド {interaction.guild_id} の措置を「{action_label}」に変更しました")
        await interaction.response.send_message(
            t("settings.action_set", lang, action=action_label),
            ephemeral=True
        )

    @app_commands.command(name="log-channel", description="Set channel for scam detection logs")
    @app_commands.default_permissions(administrator=True)
    @app_commands.describe(channel="Channel to send logs to (omit to disable)")
    async def log_channel(
        self,
        interaction: discord.Interaction,
        channel: discord.TextChannel = None
    ):
        lang = get_guild_lang(interaction.guild_id, interaction.guild)
        if not interaction.user.guild_permissions.administrator:
            await interaction.response.send_message(t("settings.admin_only", lang), ephemeral=True)
            return

        if channel:
            set_guild_value(interaction.guild_id, "log_channel_id", str(channel.id))
            print(f"[設定] ギルド {interaction.guild_id} のログチャンネルを #{channel.name} ({channel.id}) に設定")
            await interaction.response.send_message(
                t("settings.log_channel_set", lang, channel=channel.mention),
                ephemeral=True
            )
        else:
            set_guild_value(interaction.guild_id, "log_channel_id", None)
            print(f"[設定] ギルド {interaction.guild_id} のログチャンネルを無効化")
            await interaction.response.send_message(
                t("settings.log_channel_disabled", lang),
                ephemeral=True
            )

    @app_commands.command(name="language", description="Set the bot display language")
    @app_commands.default_permissions(administrator=True)
    @app_commands.describe(language="Language to set for this server")
    @app_commands.choices(language=[
        app_commands.Choice(name="Auto (Follow server locale)", value="auto"),
        app_commands.Choice(name="English", value="en"),
        app_commands.Choice(name="日本語 (Japanese)", value="ja"),
        app_commands.Choice(name="Español (Spanish)", value="es"),
        app_commands.Choice(name="Português (Portuguese)", value="pt-BR"),
        app_commands.Choice(name="Français (French)", value="fr"),
        app_commands.Choice(name="Deutsch (German)", value="de"),
        app_commands.Choice(name="Русский (Russian)", value="ru"),
        app_commands.Choice(name="简体中文 (Simplified Chinese)", value="zh-CN"),
        app_commands.Choice(name="繁體中文 (Traditional Chinese)", value="zh-TW"),
        app_commands.Choice(name="한국어 (Korean)", value="ko"),
        app_commands.Choice(name="हिन्दी (Hindi)", value="hi"),
        app_commands.Choice(name="বাংলা (Bengali)", value="bn"),
        app_commands.Choice(name="العربية (Arabic)", value="ar"),
    ])
    async def language(
        self,
        interaction: discord.Interaction,
        language: str
    ):
        current_lang = get_guild_lang(interaction.guild_id, interaction.guild)
        if not interaction.user.guild_permissions.administrator:
            await interaction.response.send_message(t("settings.admin_only", current_lang), ephemeral=True)
            return

        set_guild_value(interaction.guild_id, "language", language)
        new_lang = get_guild_lang(interaction.guild_id, interaction.guild)

        if language == "auto":
            server_lang = resolve_locale(guild=interaction.guild)
            lang_display = t("settings.lang_auto", new_lang, locale=get_locale_name(server_lang))
        else:
            lang_display = get_locale_name(language)

        print(f"[設定] ギルド {interaction.guild_id} の言語を「{language}」に変更しました")
        await interaction.response.send_message(
            t("settings.language_set", new_lang, language=lang_display),
            ephemeral=True
        )

    @app_commands.command(name="show", description="Show current configuration")
    @app_commands.default_permissions(administrator=True)
    async def show(self, interaction: discord.Interaction):
        lang = get_guild_lang(interaction.guild_id, interaction.guild)
        if not interaction.user.guild_permissions.administrator:
            await interaction.response.send_message(t("settings.admin_only", lang), ephemeral=True)
            return

        guild_cfg = get_guild_config(interaction.guild_id)
        action = guild_cfg.get("action", ACTION_DELETE)
        timeout_minutes = guild_cfg.get("timeout_minutes", DEFAULT_TIMEOUT_MINUTES)
        log_channel_id = guild_cfg.get("log_channel_id")
        saved_lang = guild_cfg.get("language", "auto")

        action_key_map = {
            ACTION_DELETE:  "actions.delete",
            ACTION_TIMEOUT: "actions.timeout",
            ACTION_KICK:    "actions.kick",
            ACTION_BAN:     "actions.ban",
        }
        action_label = t(action_key_map.get(action, "actions.delete"), lang, minutes=timeout_minutes)
        log_text = f"<#{log_channel_id}>" if log_channel_id else t("settings.not_set", lang)

        if saved_lang == "auto":
            server_lang = resolve_locale(guild=interaction.guild)
            lang_display = t("settings.lang_auto", lang, locale=get_locale_name(server_lang))
        else:
            lang_display = get_locale_name(saved_lang)

        embed = discord.Embed(title=t("settings.current_title", lang), color=discord.Color.blurple())
        embed.add_field(name=t("settings.field_action", lang), value=action_label, inline=False)
        embed.add_field(name=t("settings.field_log_channel", lang), value=log_text, inline=False)
        embed.add_field(name=t("settings.field_language", lang), value=lang_display, inline=False)
        await interaction.response.send_message(embed=embed, ephemeral=True)


# SettingsGroupをコマンドツリーに登録
bot.tree.add_command(SettingsGroup())


# ── /admin コマンドグループ（OWNERのみ） ───────────────────────────────

class AdminGroup(app_commands.Group):
    """オーナー専用コマンドグループ"""

    def __init__(self):
        super().__init__(name="admin", description="Owner-only administrative commands")

    async def _check_owner(self, interaction: discord.Interaction, lang: str) -> bool:
        if interaction.user.id != OWNER_ID:
            await interaction.response.send_message(t("admin.owner_only", lang), ephemeral=True)
            return False
        return True

    @app_commands.command(name="retrain", description="Manually retrain the model (Owner only)")
    async def retrain(self, interaction: discord.Interaction):
        lang = get_guild_lang(interaction.guild_id, interaction.guild)
        if not await self._check_owner(interaction, lang):
            return

        if training_lock.locked():
            await interaction.response.send_message(t("admin.retrain_in_progress", lang), ephemeral=True)
            return

        await interaction.response.send_message(t("admin.retrain_started", lang), ephemeral=True)
        asyncio.create_task(run_rebuild_model(interaction.channel, lang=lang))
        print(f"[再学習] {interaction.user} が手動再学習を開始")

    @app_commands.command(name="status", description="Show bot status (Owner only)")
    async def status(self, interaction: discord.Interaction):
        lang = get_guild_lang(interaction.guild_id, interaction.guild)
        if not await self._check_owner(interaction, lang):
            return

        pending_count = 0
        if os.path.exists(PENDING_DIR):
            pending_count = len([
                d for d in os.listdir(PENDING_DIR)
                if os.path.isdigit(d) or d.isdigit()
            ])

        retrain_status = t("admin.status_running", lang) if training_lock.locked() else t("admin.status_idle", lang)

        embed = discord.Embed(title=t("admin.status_title", lang), color=discord.Color.green())
        embed.add_field(name=t("admin.model", lang), value="`scam_detector.pth`", inline=False)
        embed.add_field(name=t("admin.retrain_status", lang), value=retrain_status, inline=True)
        embed.add_field(name=t("admin.pending_reviews", lang), value=f"{pending_count}", inline=True)

        gsb_label = "Enabled" if GOOGLE_SAFE_BROWSING_API_KEY else "Disabled"
        urlscan_label = "Enabled" if URLSCAN_API_KEY else "Disabled"
        md_label = "Enabled" if METADEFENDER_API_KEY else "Disabled"
        embed.add_field(name="Safe Browsing", value=f"`{gsb_label}`", inline=True)
        embed.add_field(name="urlscan.io", value=f"`{urlscan_label}`", inline=True)
        embed.add_field(name="MetaDefender", value=f"`{md_label}`", inline=True)
        await interaction.response.send_message(embed=embed, ephemeral=True)

    @app_commands.command(name="reload-model", description="Reload model weights (Owner only)")
    async def reload_model(self, interaction: discord.Interaction):
        lang = get_guild_lang(interaction.guild_id, interaction.guild)
        if not await self._check_owner(interaction, lang):
            return

        try:
            await interaction.response.defer(ephemeral=True)
            await asyncio.to_thread(detector.reload_model)
            await interaction.followup.send(t("admin.reload_success", lang), ephemeral=True)
            print(f"[ディテクタ] {interaction.user} がモデルを手動リロード")
        except Exception as e:
            await interaction.followup.send(t("admin.reload_failed", lang, error=str(e)), ephemeral=True)


# AdminGroupをコマンドツリーに登録
bot.tree.add_command(AdminGroup())


# コンテキストメニュー（右クリックメニュー -> アプリ -> 詐欺を報告）
@bot.tree.context_menu(name="Report Scam")
@app_commands.default_permissions(administrator=True)
async def report_scam(interaction: discord.Interaction, message: discord.Message):
    lang = get_guild_lang(interaction.guild_id, interaction.guild)

    if not interaction.user.guild_permissions.administrator:
        await interaction.response.send_message(t("report.admin_only", lang), ephemeral=True)
        return

    image_attachments = [a for a in message.attachments if a.content_type and a.content_type.startswith("image/")]

    if not image_attachments:
        await interaction.response.send_message(t("report.no_images", lang), ephemeral=True)
        return

    if not REVIEW_CHANNEL_ID:
        await interaction.response.send_message(t("report.no_review_channel", lang), ephemeral=True)
        return

    await interaction.response.defer(ephemeral=True)

    try:
        pending_folder = os.path.join(PENDING_DIR, str(message.id))
        os.makedirs(pending_folder, exist_ok=True)

        saved_files = []
        for attachment in image_attachments:
            filename = attachment.filename
            if not filename.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
                filename += ".jpg"
            filepath = os.path.join(pending_folder, filename)
            await attachment.save(filepath)
            saved_files.append(filepath)

        review_channel = bot.get_channel(int(REVIEW_CHANNEL_ID))
        if review_channel is None:
            review_channel = await bot.fetch_channel(int(REVIEW_CHANNEL_ID))

        review_guild = review_channel.guild if hasattr(review_channel, "guild") else None
        review_lang = get_guild_lang(review_guild.id, review_guild) if review_guild else DEFAULT_LOCALE

        embed = discord.Embed(
            title=t("review.manual_title", review_lang),
            color=discord.Color.orange()
        )
        embed.add_field(name=t("review.reporter", review_lang), value=interaction.user.mention, inline=True)
        embed.add_field(name=t("review.original_poster", review_lang), value=message.author.mention, inline=True)
        embed.add_field(name=t("review.image_count", review_lang, count=len(saved_files)), value=f"{len(saved_files)}", inline=True)
        embed.add_field(name=t("review.temp_storage", review_lang), value=f"`{pending_folder}`", inline=False)
        embed.set_footer(text=f"{t('review.message_id', review_lang)}: {message.id}")

        discord_files = [discord.File(fp) for fp in saved_files]
        view = ReviewView(message_id=str(message.id), lang=review_lang)

        await review_channel.send(embed=embed, files=discord_files, view=view)

        await interaction.followup.send(
            t("report.success", lang, count=len(saved_files)),
            ephemeral=True
        )

    except Exception as e:
        print(f"詐欺画像報告処理中のエラー: {e}")
        await interaction.followup.send(t("report.error", lang, error=str(e)), ephemeral=True)


async def run_rebuild_model(channel, lang: str = DEFAULT_LOCALE):
    if training_lock.locked():
        await channel.send(t("admin.retrain_queued", lang))

    async with training_lock:
        status_msg = None
        try:
            status_msg = await channel.send(t("admin.retrain_starting_channel", lang))
            await asyncio.to_thread(train_model)
            detector.reload_model()

            if status_msg:
                await status_msg.edit(content=t("admin.retrain_completed", lang))
        except Exception as e:
            print(f"再学習中のエラー: {e}")
            err_msg = t("admin.retrain_error", lang, error=str(e))
            if status_msg:
                await status_msg.edit(content=err_msg)
            else:
                await channel.send(err_msg)


if __name__ == "__main__":
    if not TOKEN or TOKEN == "your_bot_token_here":
        print("エラー: .env ファイルを作成し、DISCORD_TOKEN を設定してください。")
        print(".env.template ファイルを参考に作成してください。")
    else:
        bot.run(TOKEN)
