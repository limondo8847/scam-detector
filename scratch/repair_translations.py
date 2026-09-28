# -*- coding: utf-8 -*-
import os
import re

from update_faq_translations import FAQ_DATA

def repair():
    file_path = "web/src/i18n/translations.js"
    with open(file_path, "r", encoding="utf-8") as f:
        content = f.read()

    # 1. ja の actionSimulator 〜 languages の破損箇所を復元
    # 破損行: detectedBadge: 'SCAM DE ... etectTitle: ...'
    broken_snippet = """      detectedBadge: 'SCAM DE          desc: '招待リンクをクリックし、導入先のDiscordサーバーを選択してボットを追加します。',
        },
        {
          num: '02',etectTitle: 'サーバー言語の自動マッピング',
      autoDetectDesc: 'サーバーの preferred_locale やユーザーのクライアント設定に応じて、最適な言語を自動で選択します。',
    },"""

    correct_snippet = """      detectedBadge: '詐欺画像を検知',
      simUser: 'SpammerUser#1234',
      botName: 'Scam Detector',
      botTag: 'BOT',
      originalMsg: 'MrBeast just gave away $5,600! Check this out!',
      deletedNotice: '元のメッセージは自動削除されました',
      warnPrefix: '詐欺の疑いがある画像（確信度: 99.4%）を検出しました。',
      actionResults: {
        delete: 'メッセージを自動削除しました。',
        timeout: '60分間タイムアウトしました。',
        kick: 'サーバーからキックしました。',
        ban: 'サーバーからBANしました。',
      },
      logEmbed: {
        title: '詐欺画像を検知しました',
        sender: '送信者: @SpammerUser (123456789012345678)',
        channel: 'チャンネル: #general',
        confidence: '確信度: 99.4%',
        actionHeader: '実行された措置: ',
      },
    },
    commands: {
      tag: 'COMMANDS',
      title: 'シンプルなスラッシュコマンド',
      subtitle: '直感的なDiscordスラッシュコマンドで、いつでもサーバー設定を変更・確認できます。',
      list: [
        {
          name: '/settings action',
          desc: '詐欺画像検知時の処置を設定します（削除のみ、タイムアウト、キック、BAN）。',
          perm: '管理者専用',
        },
        {
          name: '/settings log-channel',
          desc: '検知ログを通知するテキストチャンネルを指定します（未指定で無効化）。',
          perm: '管理者専用',
        },
        {
          name: '/settings language',
          desc: 'ボットの表示言語を設定します（自動追従または12言語から手動選択）。',
          perm: '管理者専用',
        },
        {
          name: '/settings show',
          desc: '現在のサーバー設定（アクション、ログチャンネル、言語）を表示します。',
          perm: '管理者専用',
        },
        {
          name: '/check',
          desc: '添付画像が詐欺画像であるかを個別に診断テストします。',
          perm: '一般ユーザー',
        },
        {
          name: '/report',
          desc: '見逃された不審な画像を管理者の承認キューに手動報告します。',
          perm: '管理者専用',
        },
      ],
    },
    languages: {
      tag: 'MULTILINGUAL',
      title: '多言語対応（12+言語）',
      subtitle: '世界中のコミュニティで利用できるよう、ボットのメッセージ・警告・ログは各言語に完全ローカライズされています。',
      autoDetectTitle: 'サーバー言語の自動マッピング',
      autoDetectDesc: 'サーバーの preferred_locale やユーザーのクライアント設定に応じて、最適な言語を自動で選択します。',
    },"""

    if broken_snippet in content:
        content = content.replace(broken_snippet, correct_snippet)
        print("Restored broken ja actionSimulator / commands snippet!")
    else:
        print("Warning: broken snippet not found directly, checking regex...")

    # 2. 全言語の steps[0] の中に挟まった faq ブロックを除去
    # パターン: steps[0] の閉じ括弧の後に挟まった faq: { ... },
    pattern = r"(\s+num:\s*'01',\s+title:\s*'[^']*',\s+desc:\s*'[^']*',\s+\},\n)\s+faq:\s*\{[\s\S]*?items:\s*\[[\s\S]*?\]\s*\},"
    content = re.sub(pattern, r"\1", content)
    print("Cleaned all misplaced FAQ blocks inside installation steps!")

    # 3. 既存のすべての faq ブロックを一旦綺麗に削除（重複防止）
    content = re.sub(r"\n\s+faq:\s*\{[\s\S]*?items:\s*\[[\s\S]*?\]\s*\},", "", content)

    # 4. 各言語の installation の直後に正しい faq を挿入
    for lang, data in FAQ_DATA.items():
        lang_escaped = re.escape(lang)

        # installation: { ... inviteBtn: '...' } の直後を探す
        target_pattern = rf"(('{lang_escaped}'|{lang_escaped}):\s*\{{[\s\S]*?installation:\s*\{{[\s\S]*?inviteBtn:\s*'[^']*',\s*\}},)"
        m = re.search(target_pattern, content)
        if not m:
            print(f"Could not find installation end for {lang}")
            continue

        target_str = m.group(1)

        # FAQ オブジェクトの文字列生成
        faq_obj = data['faq']
        items_js = "      items: [\n"
        for item in faq_obj['items']:
            safe_q = item['q'].replace("'", "\\'")
            safe_a = item['a'].replace("'", "\\'")
            has_link_str = ",\n          hasDemoLink: true" if item.get('hasDemoLink') else ""
            items_js += f"        {{\n          q: '{safe_q}',\n          a: '{safe_a}'{has_link_str}\n        }},\n"
        items_js += "      ],"

        safe_tag = faq_obj['tag'].replace("'", "\\'")
        safe_title = faq_obj['title'].replace("'", "\\'")
        safe_subtitle = faq_obj['subtitle'].replace("'", "\\'")
        safe_btn = faq_obj['tryDemoBtn'].replace("'", "\\'")

        faq_js = f"""\n    faq: {{
      tag: '{safe_tag}',
      title: '{safe_title}',
      subtitle: '{safe_subtitle}',
      tryDemoBtn: '{safe_btn}',
{items_js}
    }},"""

        content = content.replace(target_str, f"{target_str}{faq_js}", 1)

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(content)
    print("Repaired and updated translations.js successfully!")

if __name__ == "__main__":
    repair()
