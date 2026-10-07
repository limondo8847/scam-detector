export const languages = [
  {
    "code": "ja",
    "name": "日本語",
    "nativeName": "日本語",
    "dir": "ltr"
  },
  {
    "code": "en",
    "name": "English",
    "nativeName": "English",
    "dir": "ltr"
  },
  {
    "code": "es",
    "name": "Spanish",
    "nativeName": "Español",
    "dir": "ltr"
  },
  {
    "code": "pt-BR",
    "name": "Portuguese",
    "nativeName": "Português",
    "dir": "ltr"
  },
  {
    "code": "fr",
    "name": "French",
    "nativeName": "Français",
    "dir": "ltr"
  },
  {
    "code": "de",
    "name": "German",
    "nativeName": "Deutsch",
    "dir": "ltr"
  },
  {
    "code": "zh-CN",
    "name": "Simplified Chinese",
    "nativeName": "简体中文",
    "dir": "ltr"
  },
  {
    "code": "zh-TW",
    "name": "Traditional Chinese",
    "nativeName": "繁體中文",
    "dir": "ltr"
  },
  {
    "code": "ko",
    "name": "Korean",
    "nativeName": "한국어",
    "dir": "ltr"
  },
  {
    "code": "hi",
    "name": "Hindi",
    "nativeName": "हिन्दी",
    "dir": "ltr"
  },
  {
    "code": "bn",
    "name": "Bengali",
    "nativeName": "বাংলা",
    "dir": "ltr"
  },
  {
    "code": "ar",
    "name": "Arabic",
    "nativeName": "العربية",
    "dir": "rtl"
  },
  {
    "code": "ru",
    "name": "Russian",
    "nativeName": "Русский",
    "dir": "ltr"
  }
];

export const translations = {
  "ja": {
    "nav": {
      "features": "主な機能",
      "showcase": "検知事例",
      "simulator": "動作シミュレーター",
      "commands": "コマンド",
      "languages": "対応言語",
      "install": "導入方法",
      "addToDiscord": "Discordに追加",
      "demo": "デモ",
      "faq": "FAQ"
    },
    "hero": {
      "badge": "AIニューラルネットワーク搭載 Discordボット",
      "title": "Discordサーバーを詐欺画像から{highlight}に守る",
      "titleHighlight": "強力",
      "rotatingWords": [
        "詐欺画像",
        "危険なURL",
        "ウイルス",
        "マルウェア"
      ],
      "subtitle": "AIによる詐欺画像判定に加え、危険なフィッシングURLの検証や実行可能ファイル（exe/scr/zip等）のウイルス検査、乗っ取り被害ユーザーへの自動復旧DMまで一括対応。多層防御でコミュニティの安全を守ります。",
      "addBot": "サーバーにボットを追加",
      "viewDocs": "機能詳細を見る",
      "tryDemo": "ブラウザで判定を試す",
      "stats": {
        "accuracy": "95%以上",
        "accuracyLabel": "検知精度",
        "network": "MobileNetV3",
        "networkLabel": "CNNニューラルネットワーク",
        "actions": "4種類",
        "actionsSuffix": " 種類",
        "actionsLabel": "柔軟な処置（削除/タイムアウト/Kick/Ban）",
        "languages": "12+言語",
        "languagesSuffix": "+ 言語",
        "languagesLabel": "グローバル多言語対応"
      },
      "threatBadges": {
        "images": "詐欺画像検知 (AI)",
        "urls": "危険URLスキャン (Safe Browsing & urlscan)",
        "files": "ウイルス検査 (MetaDefender)",
        "dm": "乗っ取り復旧支援DM"
      }
    },
    "features": {
      "tag": "FEATURES",
      "title": "サーバーの平穏を守る先進機能",
      "subtitle": "Discordの管理者が安心してコミュニティを運営できる強固な保護機能を提供します。",
      "stats": {
        "accuracyLabel": "詐欺画像検知率",
        "languagesSuffix": "+ 言語",
        "languagesLabel": "ネイティブ対応言語",
        "actionsSuffix": " 段階",
        "actionsLabel": "柔軟な処置アクション",
        "speedSuffix": " ms 未満",
        "speedLabel": "リアルタイム推論速度"
      },
      "items": [
        {
          "title": "画像添付ファイルの自動監視",
          "description": "チャットに投稿される画像（PNG, JPG, WEBP等）をリアルタイムにスキャン。人間が見逃しがちな偽装画像をミリ秒単位で検知します。"
        },
        {
          "title": "95%以上の高い検知精度",
          "description": "最適化された畳み込みニューラルネットワークより、MrBeast偽装や偽プレゼントなどの詐欺パターンを95%以上の確信度で識別します。"
        },
        {
          "title": "選べる4つの自動処置",
          "description": "コミュニティのポリシーに合わせて「メッセージ削除」「タイムアウト」「Kick」「Ban」から検知時のアクションを自由に設定できます。"
        },
        {
          "title": "ログチャンネルへの詳細通知",
          "description": "検知発生時は指定の管理チャンネルへ送信者・確信度・実行アクションをEmbed形式で即座に記録・通知します。"
        },
        {
          "title": "12以上の言語ネイティブ対応",
          "description": "サーバーの言語設定やDiscordクライアントの言語を自動認識。日本語・英語をはじめとする12言語以上に対応しています。"
        },
        {
          "title": "承認レビュー＆継続的再学習",
          "description": "検知画像を管理者が確認・承認できるレビューフローを備え、新たな詐欺パターンにも迅速にモデルを再学習・適応させることが可能です。"
        },
        {
          "title": "危険URL・フィッシングサイト検知",
          "description": "チャット内のURLをGoogle Safe Browsingやurlscan.ioと照合し、悪質なフィッシングリンクや偽サイトを瞬時に検出・遮断します。"
        },
        {
          "title": "実行ファイルのウイルス検査",
          "description": "exe, scr, zip等の実行可能ファイルが添付された際、MetaDefender Cloudの複数セキュリティエンジンでマルウェアを迅速に検査します。"
        },
        {
          "title": "乗っ取り被害者への自動復旧DM",
          "description": "不正投稿を検知した際、送信者自身が乗っ取り被害に遭っている可能性を考慮し、パスワード再設定や連携アプリ解除の手順を多言語DMで案内します。"
        }
      ]
    },
    "showcase": {
      "tag": "DETECTION SHOWCASE",
      "title": "実際の詐欺画像検知事例",
      "subtitle": "Discord内で拡散される悪質な暗号資産詐欺や偽プレゼント画像を確実に捉えます。",
      "card1": {
        "title": "MrBeast偽装・仮想通貨詐欺ツイート",
        "description": "著名人の名前とアイコンを騙り、「$5,600ボーナス配布」と偽URL（bomawin.com等）へ誘導する手口。",
        "confidence": "99.4%",
        "verdict": "詐欺画像を検知（即時ブロック）"
      },
      "card2": {
        "title": "偽造された出金成功・残高画面",
        "description": "「$5600.00 出金完了」のポップアップとスマホ画面を並べ、正規サイトであるかのように誤認させる手口。",
        "confidence": "98.8%",
        "verdict": "詐欺画像を検知（即時ブロック）"
      },
      "note": "※上記は実際にサーバー上で検知・隔離された学習データの実例です。"
    },
    "simulator": {
      "tag": "SIMULATION",
      "title": "動作シミュレーター",
      "subtitle": "詐欺画像を検知した際のボットの動作を体験できます。アクションを切り替えてみてください。",
      "selectLabel": "検知時のアクションを選択:",
      "actions": {
        "delete": "メッセージ削除のみ",
        "timeout": "タイムアウト（+ 削除）",
        "kick": "キック（+ 削除）",
        "ban": "BAN（+ 削除）"
      },
      "discordPreviewTitle": "Discord チャットプレビュー",
      "logPreviewTitle": "管理者ログチャンネル通知",
      "detectedBadge": "SCAM DETECTED",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "MrBeast just gave away $5,600! Check this out!",
      "deletedNotice": "元のメッセージは自動削除されました",
      "warnPrefix": "詐欺の疑いがある画像（確信度: 99.4%）を検出しました。",
      "actionResults": {
        "delete": "メッセージを自動削除しました。",
        "timeout": "60分間タイムアウトしました。",
        "kick": "サーバーからキックしました。",
        "ban": "サーバーからBANしました。"
      },
      "logEmbed": {
        "title": "詐欺画像を検知しました",
        "sender": "送信者: @SpammerUser (123456789012345678)",
        "channel": "チャンネル: #general",
        "confidence": "確信度: 99.4%",
        "actionHeader": "実行された措置: "
      }
    },
    "commands": {
      "tag": "COMMANDS",
      "title": "シンプルなスラッシュコマンド",
      "subtitle": "直感的なDiscordスラッシュコマンドで、いつでもサーバー設定を変更・確認できます。",
      "list": [
        {
          "name": "/settings action",
          "desc": "詐欺画像検知時の処置を設定します（削除のみ、タイムアウト、キック、BAN）。",
          "perm": "管理者専用"
        },
        {
          "name": "/settings log-channel",
          "desc": "検知ログを通知するテキストチャンネルを指定します（未指定で無効化）。",
          "perm": "管理者専用"
        },
        {
          "name": "/settings language",
          "desc": "ボットの表示言語を設定します（自動追従または12言語から手動選択）。",
          "perm": "管理者専用"
        },
        {
          "name": "/settings show",
          "desc": "現在のサーバー設定（アクション、ログチャンネル、言語）を表示します。",
          "perm": "管理者専用"
        },
        {
          "name": "/check",
          "desc": "添付画像が詐欺画像であるかを個別に診断テストします。",
          "perm": "一般ユーザー"
        },
        {
          "name": "/report",
          "desc": "見逃された不審な画像を管理者の承認キューに手動報告します。",
          "perm": "管理者専用"
        }
      ]
    },
    "languages": {
      "tag": "MULTILINGUAL",
      "title": "多言語対応（12+言語）",
      "subtitle": "世界中のコミュニティで利用できるよう、ボットのメッセージ・警告・ログは各言語に完全ローカライズされています。",
      "autoDetectTitle": "サーバー言語の自動マッピング",
      "autoDetectDesc": "サーバーの preferred_locale やユーザーのクライアント設定に応じて、最適な言語を自動で選択します。"
    },
    "installation": {
      "tag": "INSTALLATION",
      "title": "簡単3ステップで導入",
      "subtitle": "わずか数分でサーバーへの導入と保護設定が完了します。",
      "steps": [
        {
          "num": "01",
          "title": "ボットをサーバーに追加",
          "desc": "招待リンクをクリックし、導入先のDiscordサーバーを選択してボットを追加します。"
        },
        {
          "num": "02",
          "title": "権限を確認",
          "desc": "メッセージの削除、メンバーのタイムアウト/キック/BAN、およびチャンネル閲覧権限を付与します。"
        },
        {
          "num": "03",
          "title": "/settings でお好みに設定",
          "desc": "`/settings action` で検知時の措置を選び、`/settings log-channel` で通知先を設定すれば完了です。"
        }
      ],
      "inviteBtn": "今すぐボットを招待する"
    },
    "footer": {
      "terms": "利用規約",
      "privacy": "プライバシーポリシー",
      "description": "AIニューラルネットワーク搭載 Discord詐欺検知ボット。安全で信頼できるコミュニティ環境を守ります。",
      "rights": "All rights reserved.",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "LIVE DEMO",
      "title": "AI画像判定デモ",
      "subtitle": "ボットで実際に使用されている判定モデルをブラウザ上で実行し、画像をリアルタイムに解析します。画像は外部サーバーに送信されず、お使いの端末内で安全に完結します。",
      "dropzoneTitle": "画像をドラッグ＆ドロップ、またはクリックして選択",
      "dropzoneSubtitle": "PNG, JPG, WEBP, GIF (端末内で直接解析)",
      "sampleTitle": "サンプル画像で即時テスト",
      "sampleScam1": "詐欺画像例 1",
      "sampleScam2": "詐欺画像例 2",
      "sampleNormal1": "正常画像例 1",
      "sampleNormal2": "正常画像例 2",
      "loadingModel": "モデルをロード中...",
      "analyzing": "画像を解析中...",
      "resultTitle": "判定結果",
      "statusScam": "詐欺画像を検知 (SCAM)",
      "statusSafe": "安全な画像 (SAFE)",
      "scamDesc": "詐欺や悪意あるプレゼント配布等の特徴が強く検出されました。ボット設定に応じた自動アクション（削除・タイムアウト・Kick・Ban）が発動します。",
      "safeDesc": "詐欺の特徴は検出されませんでした。通常のメッセージとしてサーバーへの投稿が許可されます。",
      "scamScore": "詐欺スコア (確信度)",
      "safeScore": "安全スコア (確信度)",
      "thresholdInfo": "判定基準: 詐欺確信度 85% 以上で自動処置 (ボット本体と同一)",
      "inferenceTime": "推論所要時間",
      "modelSpecs": "推論エンジン仕様",
      "specArch": "アーキテクチャ",
      "specArchVal": "MobileNetV3 Small (2クラス分類)",
      "specInput": "入力解像度",
      "specInputVal": "224 × 224 px (ImageNet正規化)",
      "specEngine": "推論エンジン",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "プライバシー保護",
      "specPrivacyVal": "画像は外部へ送信されず、お使いのブラウザ内でのみ処理されます。",
      "retest": "別の画像を判定する",
      "backToHome": "トップページへ戻る"
    },
    "faq": {
      "tag": "FAQ",
      "title": "よくある質問",
      "subtitle": "Scam Detector に関するよくあるご質問にお答えします。",
      "tryDemoBtn": "デモページで画像を判定する",
      "items": [
        {
          "q": "このボットは無料ですか？",
          "a": "はい。すべての機能を完全無料でご利用いただけます。"
        },
        {
          "q": "有料化や広告を追加する予定はありますか？",
          "a": "いいえ。今のところ有料化や広告掲載の予定はございません。"
        },
        {
          "q": "自分の画像でテストすることはできますか？",
          "a": "はい。当サイトのデモページにアクセスいただくと、ブラウザ上でローカル判定を行うことが可能です。画像は外部サーバーへ送信されません。",
          "hasDemoLink": true
        },
        {
          "q": "検知精度が95%以上と曖昧になっているのはなぜですか？",
          "a": "導入サーバー数が少なく正確な数値を計測できないためです。今後の運用とデータ蓄積を通じて精度向上と検証を継続してまいります。"
        },
        {
          "q": "導入に必要なDiscord権限は何ですか？",
          "a": "メッセージの閲覧、メッセージの削除、メンバーのタイムアウト/キック/BAN、およびログチャンネルへの送信権限が必要です。サーバー管理者が設定した自動処置アクションに応じて付与してください。"
        },
        {
          "q": "サーバーに送信された画像は保存されますか？",
          "a": "いいえ。画像は詐欺判定のためだけにメモリ上でリアルタイム解析され、サーバーディスクへの恒久的な保存や第三者への共有は一切行われません。"
        }
      ]
    }
  },
  "en": {
    "nav": {
      "features": "Features",
      "showcase": "Detection Showcase",
      "simulator": "Simulator",
      "commands": "Commands",
      "languages": "Languages",
      "install": "How to Install",
      "addToDiscord": "Add to Discord",
      "demo": "Demo",
      "faq": "FAQ"
    },
    "hero": {
      "badge": "AI Neural Network Powered Discord Bot",
      "title": "Protect Your Discord Server {highlight} Against Scam Images",
      "titleHighlight": "Powerfully",
      "rotatingWords": [
        "Scam Images",
        "Dangerous URLs",
        "Viruses",
        "Malware"
      ],
      "subtitle": "Comprehensive multi-layered protection: real-time AI scam image detection, malicious URL scanning, executable malware inspection, and automated account recovery alerts to keep your Discord server safe.",
      "addBot": "Add Bot to Discord",
      "viewDocs": "View Features",
      "tryDemo": "Try Browser Demo",
      "stats": {
        "accuracy": "95%+",
        "accuracyLabel": "Detection Accuracy",
        "network": "MobileNetV3",
        "networkLabel": "CNN Neural Network",
        "actions": "4 Actions",
        "actionsSuffix": " Actions",
        "actionsLabel": "Delete / Timeout / Kick / Ban",
        "languages": "12+ Locales",
        "languagesSuffix": "+ Locales",
        "languagesLabel": "Global Multilingual Support"
      },
      "threatBadges": {
        "images": "Scam Images (AI)",
        "urls": "Malicious URLs (Safe Browsing & urlscan)",
        "files": "Malware & Virus Scan (MetaDefender)",
        "dm": "Account Recovery DMs"
      }
    },
    "features": {
      "tag": "FEATURES",
      "title": "Advanced Protection for Community Peace",
      "subtitle": "Providing robust automated safeguards so server administrators can run communities with complete peace of mind.",
      "stats": {
        "accuracyLabel": "Scam Detection Rate",
        "languagesSuffix": "+ Locales",
        "languagesLabel": "Native Supported Locales",
        "actionsSuffix": " Actions",
        "actionsLabel": "Flexible Actions",
        "speedSuffix": " ms",
        "speedLabel": "Real-time Inference Speed"
      },
      "items": [
        {
          "title": "Real-time Image Scanning",
          "description": "Monitors all chat image attachments (PNG, JPG, WEBP) instantaneously, detecting deceptive screenshots in milliseconds."
        },
        {
          "title": "95%+ Detection Accuracy",
          "description": "Trained on state-of-the-art CNN architecture (MobileNetV3) to reliably classify MrBeast impersonation scams and fake giveaways."
        },
        {
          "title": "4 Configurable Actions",
          "description": "Customize penalties to match your moderation policy: Delete Only, Timeout (+ Delete), Kick (+ Delete), or Ban (+ Delete)."
        },
        {
          "title": "Comprehensive Log Channel",
          "description": "Instantly logs incidents to your designated staff channel with user info, confidence score, and action taken in a rich embed."
        },
        {
          "title": "12+ Supported Languages",
          "description": "Automatically respects server preferred locales or user preferences, supporting English, Japanese, Spanish, Portuguese, and more."
        },
        {
          "title": "Human Review & Continuous Learning",
          "description": "Integrated review queue allowing admins to approve or reject flagged samples for rapid continuous model retraining."
        },
        {
          "title": "Malicious URL & Phishing Detection",
          "description": "Verifies links against Google Safe Browsing and urlscan.io, blocking harmful phishing sites and fraudulent domains instantly."
        },
        {
          "title": "Executable Malware & Virus Inspection",
          "description": "Leverages MetaDefender Cloud to scan binaries, scripts, and archives (exe, zip, etc.) across multiple antivirus engines."
        },
        {
          "title": "Automated Account Recovery DMs",
          "description": "Proactively sends compromised users a private warning DM with localized, step-by-step instructions to reset passwords and revoke malicious apps."
        }
      ]
    },
    "showcase": {
      "tag": "DETECTION SHOWCASE",
      "title": "Real-World Scam Examples",
      "subtitle": "Catches sophisticated cryptocurrency giveaways and fabricated withdrawal confirmations circulating on Discord.",
      "card1": {
        "title": "Fake MrBeast Crypto Scam Tweet",
        "description": "Impersonating celebrities to lure victims into fake $5,600 bonus giveaways via fraudulent domains.",
        "confidence": "99.4%",
        "verdict": "Scam Image Flagged (Blocked)"
      },
      "card2": {
        "title": "Fabricated Withdrawal Success Screen",
        "description": "Showing fake \"$5,600.00 withdrawal completed\" dialogs paired with mobile screens to simulate legitimacy.",
        "confidence": "98.8%",
        "verdict": "Scam Image Flagged (Blocked)"
      },
      "note": "* Examples above are actual samples detected and isolated from server monitoring."
    },
    "simulator": {
      "tag": "SIMULATION",
      "title": "Action Simulator",
      "subtitle": "Test how Scam Detector reacts upon detecting a fraudulent image. Switch actions below.",
      "selectLabel": "Select Detection Action:",
      "actions": {
        "delete": "Delete Only",
        "timeout": "Timeout (+ Delete)",
        "kick": "Kick (+ Delete)",
        "ban": "Ban (+ Delete)"
      },
      "discordPreviewTitle": "Discord Chat Preview",
      "logPreviewTitle": "Moderator Log Channel",
      "detectedBadge": "SCAM DETECTED",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "MrBeast just gave away $5,600! Check this out!",
      "deletedNotice": "Original message was automatically deleted",
      "warnPrefix": "Suspected scam image detected (Confidence: 99.4%).",
      "actionResults": {
        "delete": "Message was automatically deleted.",
        "timeout": "Timed out for 60 minutes.",
        "kick": "Kicked from the server.",
        "ban": "Banned from the server."
      },
      "logEmbed": {
        "title": "Scam Image Detected",
        "sender": "Sender: @SpammerUser (123456789012345678)",
        "channel": "Channel: #general",
        "confidence": "Confidence: 99.4%",
        "actionHeader": "Action Taken: "
      }
    },
    "commands": {
      "tag": "COMMANDS",
      "title": "Intuitive Slash Commands",
      "subtitle": "Easily manage and audit bot settings using Discord native slash commands.",
      "list": [
        {
          "name": "/settings action",
          "desc": "Configure punishment for detected scam images (delete, timeout, kick, ban).",
          "perm": "Admin Only"
        },
        {
          "name": "/settings log-channel",
          "desc": "Designate a channel for scam alert logs (leave empty to disable).",
          "perm": "Admin Only"
        },
        {
          "name": "/settings language",
          "desc": "Set display language (auto-follow server or select from 12+ locales).",
          "perm": "Admin Only"
        },
        {
          "name": "/settings show",
          "desc": "Display current guild settings (action, log channel, language).",
          "perm": "Admin Only"
        },
        {
          "name": "/check",
          "desc": "Inspect an attached image for scam probability on demand.",
          "perm": "All Users"
        },
        {
          "name": "/report",
          "desc": "Submit suspicious images directly into the admin review queue.",
          "perm": "Admin Only"
        }
      ]
    },
    "languages": {
      "tag": "MULTILINGUAL",
      "title": "Global Language Support (12+ Languages)",
      "subtitle": "Built for international communities with native translation across warnings, logs, and UI components.",
      "autoDetectTitle": "Automatic Locale Mapping",
      "autoDetectDesc": "Automatically detects server preferred locale and user settings for a seamless native experience."
    },
    "installation": {
      "tag": "INSTALLATION",
      "title": "Install in 3 Simple Steps",
      "subtitle": "Protect your server in less than 2 minutes.",
      "steps": [
        {
          "num": "01",
          "title": "Invite Bot to Server",
          "desc": "Click the invite link and authorize Scam Detector into your Discord server."
        },
        {
          "num": "02",
          "title": "Verify Permissions",
          "desc": "Ensure Manage Messages, Timeout Members, and Kick/Ban permissions are granted."
        },
        {
          "num": "03",
          "title": "Configure via /settings",
          "desc": "Use `/settings action` to pick your action and `/settings log-channel` to receive alerts."
        }
      ],
      "inviteBtn": "Invite Bot Now"
    },
    "footer": {
      "terms": "Terms of Service",
      "privacy": "Privacy Policy",
      "description": "AI Neural Network Powered Discord Scam Detector Bot. Safeguarding communities worldwide.",
      "rights": "All rights reserved.",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "LIVE DEMO",
      "title": "AI Image Detection Demo",
      "subtitle": "Run the actual MobileNetV3 model in your browser to inspect images in real time. Images never leave your device.",
      "dropzoneTitle": "Drag & drop an image here, or click to browse",
      "dropzoneSubtitle": "Supports PNG, JPG, WEBP, GIF (Processed locally)",
      "sampleTitle": "Quick Test with Sample Images",
      "sampleScam1": "Scam Sample 1",
      "sampleScam2": "Scam Sample 2",
      "sampleNormal1": "Safe Sample 1",
      "sampleNormal2": "Safe Sample 2",
      "loadingModel": "Loading AI model...",
      "analyzing": "Analyzing image...",
      "resultTitle": "Detection Result",
      "statusScam": "Scam Detected (SCAM)",
      "statusSafe": "Safe Image (SAFE)",
      "scamDesc": "High probability of malicious scam or fake nitro distribution. Bot triggers automated action (Delete/Timeout/Kick/Ban) based on server configuration.",
      "safeDesc": "No scam patterns detected. The image is safe and allowed to be posted.",
      "scamScore": "Scam Score (Confidence)",
      "safeScore": "Safe Score (Confidence)",
      "thresholdInfo": "Threshold: Automated action triggered at 85%+ scam confidence (identical to bot)",
      "inferenceTime": "Inference Time",
      "modelSpecs": "Inference Engine Specs",
      "specArch": "Architecture",
      "specArchVal": "MobileNetV3 Small (2 classes)",
      "specInput": "Input Resolution",
      "specInputVal": "224 × 224 px (ImageNet normalized)",
      "specEngine": "Inference Engine",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "Privacy Protection",
      "specPrivacyVal": "100% Client-side. Images are never uploaded to any server.",
      "retest": "Test Another Image",
      "backToHome": "Back to Home"
    },
    "faq": {
      "tag": "FAQ",
      "title": "Frequently Asked Questions",
      "subtitle": "Find answers to common questions about Scam Detector.",
      "tryDemoBtn": "Try Live Image Demo",
      "items": [
        {
          "q": "Is this bot completely free to use?",
          "a": "Yes. All features and protections are available completely free of charge."
        },
        {
          "q": "Are there any plans for paid tiers or advertisements?",
          "a": "No. There are currently no plans to introduce paid tiers or display ads."
        },
        {
          "q": "Can I test the detection with my own images?",
          "a": "Yes. You can test your images on our Live Demo page, where inference runs entirely locally in your browser without uploading files to any server.",
          "hasDemoLink": true
        },
        {
          "q": "Why is the detection accuracy stated vaguely as \"over 95%\"?",
          "a": "Because the number of active servers is currently small, making it difficult to calculate precise long-term statistics. We will continue updating our accuracy metrics as data accumulates."
        },
        {
          "q": "What permissions does the bot require on my Discord server?",
          "a": "It requires permissions to Read Messages, Manage Messages (Delete), Moderate Members (Timeout), Kick/Ban Members, and Send Messages in the log channel, depending on your configured actions."
        },
        {
          "q": "Are scanned images stored on your servers?",
          "a": "No. Images are processed in-memory in real time solely for fraud detection and are never permanently saved to disk or shared with third parties."
        }
      ]
    }
  },
  "es": {
    "nav": {
      "features": "Funciones",
      "showcase": "Casos Detectados",
      "simulator": "Simulador",
      "commands": "Comandos",
      "languages": "Idiomas",
      "install": "Instalación",
      "addToDiscord": "Añadir a Discord",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "imágenes de estafa",
        "URLs peligrosas",
        "virus",
        "malware"
      ],
      "badge": "Bot de Discord con Red Neuronal AI",
      "title": "Protege tu servidor de Discord contra imágenes de estafa",
      "subtitle": "Protección integral multicapa: detección de imágenes de estafa con IA, escaneo de URLs maliciosas, inspección de malware en ejecutables y alertas automáticas de recuperación de cuenta.",
      "addBot": "Añadir a Discord",
      "viewDocs": "Ver Funciones",
      "stats": {
        "accuracy": "95%+",
        "accuracyLabel": "Precisión",
        "network": "MobileNetV3",
        "networkLabel": "Red Neuronal CNN",
        "actions": "4 Acciones",
        "actionsLabel": "Eliminar / Timeout / Expulsar / Banear",
        "languages": "12+ Idiomas",
        "languagesLabel": "Soporte Multilingüe"
      },
      "threatBadges": {
        "images": "Imágenes de estafa (IA)",
        "urls": "URLs maliciosas (Safe Browsing & urlscan)",
        "files": "Escaneo de virus (MetaDefender)",
        "dm": "DMs de recuperación"
      }
    },
    "features": {
      "tag": "FUNCIONES",
      "title": "Protección avanzada para tu comunidad",
      "subtitle": "Medidas de seguridad automáticas para gestionar servidores con total tranquilidad.",
      "items": [
        {
          "title": "Escaneo de imágenes en tiempo real",
          "description": "Supervisa todas las imágenes adjuntas al instante (PNG, JPG, WEBP), detectando capturas falsas en milisegundos."
        },
        {
          "title": "Más del 95% de precisión",
          "description": "Entrenado con MobileNetV3 para identificar estafas de suplantación de identidad y sorteos falsos de criptomonedas."
        },
        {
          "title": "4 acciones configurables",
          "description": "Ajusta la sanción: Solo eliminar, Silenciar (+ Eliminar), Expulsar (+ Eliminar) o Banear (+ Eliminar)."
        },
        {
          "title": "Canal de registros detallado",
          "description": "Envía alertas inmediatas a tu canal de moderación con autor, porcentaje de confianza y acción tomada."
        },
        {
          "title": "Más de 12 idiomas nativos",
          "description": "Reconoce automáticamente el idioma del servidor y de los usuarios para una experiencia natural."
        },
        {
          "title": "Revisión y reentrenamiento continuo",
          "description": "Los administradores pueden revisar imágenes reportadas para mejorar y reentrenar el modelo de IA."
        },
        {
          "title": "Detección de URLs maliciosas y phishing",
          "description": "Verifica los enlaces con Google Safe Browsing y urlscan.io, bloqueando sitios fraudulentos al instante."
        },
        {
          "title": "Inspección de malware en archivos ejecutables",
          "description": "Analiza archivos binarios y comprimidos (exe, zip, etc.) con múltiples motores antivirus mediante MetaDefender Cloud."
        },
        {
          "title": "DMs automáticos para cuentas comprometidas",
          "description": "Envía un mensaje privado al usuario comprometido con pasos para restablecer su contraseña y desvincular apps sospechosas."
        }
      ]
    },
    "showcase": {
      "tag": "CASOS DETECTADOS",
      "title": "Ejemplos reales de estafas detectadas",
      "subtitle": "Captura estafas de criptomonedas y capturas de pantalla de retiros falsos en Discord.",
      "card1": {
        "title": "Tuit falso de MrBeast - Estafa cripto",
        "description": "Suplantación de celebridades prometiendo bonos de $5,600 en sitios web fraudulentos.",
        "confidence": "99.4%",
        "verdict": "Imagen de estafa bloqueada"
      },
      "card2": {
        "title": "Retiro exitoso falsificado",
        "description": "Capturas manipuladas de \"$5,600.00 retirados con éxito\" para engañar a los usuarios.",
        "confidence": "98.8%",
        "verdict": "Imagen de estafa bloqueada"
      },
      "note": "* Ejemplos reales interceptados en servidores supervisados."
    },
    "simulator": {
      "tag": "SIMULACIÓN",
      "title": "Simulador de acciones",
      "subtitle": "Comprueba cómo reacciona el bot al detectar una imagen fraudulenta.",
      "selectLabel": "Seleccionar acción al detectar:",
      "actions": {
        "delete": "Solo eliminar",
        "timeout": "Silenciar (+ Eliminar)",
        "kick": "Expulsar (+ Eliminar)",
        "ban": "Banear (+ Eliminar)"
      },
      "discordPreviewTitle": "Vista previa de Discord",
      "logPreviewTitle": "Canal de registro de moderación",
      "detectedBadge": "ESTAFA DETECTADA",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "¡MrBeast acaba de regalar $5,600! ¡Miren esto!",
      "deletedNotice": "El mensaje original fue eliminado automáticamente",
      "warnPrefix": "Se detectó una imagen sospechosa de estafa (Confianza: 99.4%).",
      "actionResults": {
        "delete": "Mensaje eliminado automáticamente.",
        "timeout": "Se aplicó aislamiento por 60 minutos.",
        "kick": "Expulsado del servidor.",
        "ban": "Baneado permanentemente del servidor."
      },
      "logEmbed": {
        "title": "Imagen de estafa detectada",
        "sender": "Remitente: @SpammerUser (123456789012345678)",
        "channel": "Canal: #general",
        "confidence": "Confianza: 99.4%",
        "actionHeader": "Acción tomada: "
      }
    },
    "commands": {
      "tag": "COMANDOS",
      "title": "Comandos de barra intuitivos",
      "subtitle": "Configura el bot fácilmente con comandos nativos de Discord.",
      "list": [
        {
          "name": "/settings action",
          "desc": "Define la acción ante una imagen de estafa (eliminar, silenciar, expulsar, banear).",
          "perm": "Solo Administradores"
        },
        {
          "name": "/settings log-channel",
          "desc": "Establece el canal para alertas de estafa.",
          "perm": "Solo Administradores"
        },
        {
          "name": "/settings language",
          "desc": "Configura el idioma del bot (automático o selección manual).",
          "perm": "Solo Administradores"
        },
        {
          "name": "/settings show",
          "desc": "Muestra la configuración actual del servidor.",
          "perm": "Solo Administradores"
        },
        {
          "name": "/check",
          "desc": "Analiza una imagen adjunta para comprobar si es una estafa.",
          "perm": "Todos los usuarios"
        },
        {
          "name": "/report",
          "desc": "Envía imágenes sospechosas a la cola de revisión.",
          "perm": "Solo Administradores"
        }
      ]
    },
    "languages": {
      "tag": "MULTILINGÜE",
      "title": "Soporte para más de 12 idiomas",
      "subtitle": "Mensajes, advertencias y registros totalmente localizados para comunidades de todo el mundo.",
      "autoDetectTitle": "Detección automática de idioma",
      "autoDetectDesc": "Se adapta automáticamente a la configuración regional del servidor o usuario."
    },
    "installation": {
      "tag": "INSTALACIÓN",
      "title": "Instalación en 3 sencillos pasos",
      "subtitle": "Protege tu servidor en menos de dos minutos.",
      "steps": [
        {
          "num": "01",
          "title": "Invitar el bot",
          "desc": "Haz clic en el enlace de invitación y selecciona tu servidor."
        },
        {
          "num": "02",
          "title": "Verificar permisos",
          "desc": "Asegúrate de conceder permisos para gestionar mensajes y moderar miembros."
        },
        {
          "num": "03",
          "title": "Configurar con /settings",
          "desc": "Usa `/settings action` y `/settings log-channel` para activar la protección."
        }
      ],
      "inviteBtn": "Invitar Bot Ahora"
    },
    "footer": {
      "description": "Bot de Discord con Red Neuronal para detección de estafas. Protegiendo comunidades globales.",
      "rights": "Todos los derechos reservados.",
      "madein": "Made in Japan"
    },
    "faq": {
      "tag": "FAQ",
      "title": "Preguntas Frecuentes",
      "subtitle": "Respuestas a las dudas más habituales sobre Scam Detector.",
      "tryDemoBtn": "Probar demo de detección",
      "items": [
        {
          "q": "¿Este bot es gratuito?",
          "a": "Sí. Todas las funciones de protección están disponibles de forma totalmente gratuita."
        },
        {
          "q": "¿Hay planes de cobrar o añadir anuncios?",
          "a": "No. Actualmente no tenemos planes de monetización ni de incluir publicidad."
        },
        {
          "q": "¿Puedo probar la detección con mis propias imágenes?",
          "a": "Sí. Puedes acceder a nuestra página de Demostración para realizar pruebas locales en tu navegador, sin que las imágenes salgan de tu dispositivo.",
          "hasDemoLink": true
        },
        {
          "q": "¿Por qué la precisión se indica como \"más del 95%\"?",
          "a": "Porque el número de servidores activos aún es pequeño, lo que impide calcular un porcentaje estadístico exacto a gran escala."
        },
        {
          "q": "¿Qué permisos necesita el bot en el servidor?",
          "a": "Requiere permisos para ver mensajes, eliminar mensajes, aplicar timeout, expulsar o banear miembros, y enviar mensajes al canal de registros según las acciones configuradas."
        },
        {
          "q": "¿Se guardan las imágenes analizadas en sus servidores?",
          "a": "No. Las imágenes se procesan en tiempo real en la memoria y nunca se guardan en disco ni se comparten con terceros."
        }
      ]
    }
  },
  "pt-BR": {
    "nav": {
      "features": "Recursos",
      "showcase": "Casos Detectados",
      "simulator": "Simulador",
      "commands": "Comandos",
      "languages": "Idiomas",
      "install": "Como Instalar",
      "addToDiscord": "Adicionar ao Discord",
      "demo": "Demonstração",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "imagens fraudulentas",
        "links perigosos",
        "vírus",
        "malware"
      ],
      "badge": "Bot para Discord com Rede Neural IA",
      "title": "Proteja seu servidor Discord contra imagens de golpe",
      "subtitle": "Proteção abrangente em múltiplas camadas: detecção de imagens fraudulentas com IA, verificação de URLs maliciosas, inspeção de malware e alertas automáticos de recuperação de conta.",
      "addBot": "Adicionar ao Discord",
      "viewDocs": "Ver Recursos",
      "tryDemo": "Testar no Navegador",
      "stats": {
        "accuracy": "95%+",
        "accuracyLabel": "Precisão de Detecção",
        "network": "MobileNetV3",
        "networkLabel": "Rede Neural CNN",
        "actions": "4 Ações",
        "actionsLabel": "Excluir / Timeout / Kick / Ban",
        "languages": "12+ Idiomas",
        "languagesLabel": "Suporte Multilíngue"
      },
      "threatBadges": {
        "images": "Imagens de golpe (IA)",
        "urls": "URLs maliciosas (Safe Browsing & urlscan)",
        "files": "Varredura de malware (MetaDefender)",
        "dm": "DMs de recuperação"
      }
    },
    "features": {
      "tag": "RECURSOS",
      "title": "Proteção avançada para sua comunidade",
      "subtitle": "Segurança automatizada para moderadores administrarem servidores com total tranquilidade.",
      "items": [
        {
          "title": "Varredura de Imagens em Tempo Real",
          "description": "Analisa instantaneamente anexos de imagem (PNG, JPG, WEBP), identificando golpes em milissegundos."
        },
        {
          "title": "Precisão Superior a 95%",
          "description": "Treinado com arquitetura MobileNetV3 para reconhecer falsos sorteios e fraudes de criptomoedas."
        },
        {
          "title": "4 Ações Configuráveis",
          "description": "Defina a punição ideal: Apenas Excluir, Timeout (+ Excluir), Kick (+ Excluir) ou Ban (+ Excluir)."
        },
        {
          "title": "Canal de Registros Completo",
          "description": "Registra incidentes no canal de moderação com autor, índice de confiança e ação executada."
        },
        {
          "title": "Suporte a Mais de 12 Idiomas",
          "description": "Detecta automaticamente o idioma do servidor ou cliente Discord com localização completa."
        },
        {
          "title": "Revisão e Aprendizado Contínuo",
          "description": "Painel de aprovação para moderadores incluírem novos padrões em re-treinamentos do modelo."
        },
        {
          "title": "Detecção de URLs maliciosas e phishing",
          "description": "Verifica links com Google Safe Browsing e urlscan.io, bloqueando páginas de golpe instantaneamente."
        },
        {
          "title": "Inspeção de malware em arquivos executáveis",
          "description": "Escaneia anexos executáveis (exe, zip, etc.) com múltiplos motores antivírus via MetaDefender Cloud."
        },
        {
          "title": "DMs automáticas de recuperação de conta",
          "description": "Envia instruções passo a passo para redefinir senha e revogar aplicativos suspeitos quando uma conta for comprometida."
        }
      ]
    },
    "showcase": {
      "tag": "CASOS DETECTADOS",
      "title": "Exemplos Reais de Golpes Detectados",
      "subtitle": "Bloqueia fraudes de criptomoedas e comprovantes falsos de saque no Discord.",
      "card1": {
        "title": "Tuíte falso do MrBeast - Golpe Cripto",
        "description": "Imitação de celebridades prometendo $5.600 em bônus através de links maliciosos.",
        "confidence": "99.4%",
        "verdict": "Imagem Maliciosa Bloqueada"
      },
      "card2": {
        "title": "Tela de Saque Bem-Sucedido Forjada",
        "description": "Imagens forjadas de saque de $5.600 para enganar usuários em plataformas de golpe.",
        "confidence": "98.8%",
        "verdict": "Imagem Maliciosa Bloqueada"
      },
      "note": "* Exemplos reais interceptados em servidores protegidos."
    },
    "simulator": {
      "tag": "SIMULAÇÃO",
      "title": "Simulador de Ações",
      "subtitle": "Veja como o Scam Detector reage ao encontrar uma imagem maliciosa.",
      "selectLabel": "Selecione a ação na detecção:",
      "actions": {
        "delete": "Apenas Excluir",
        "timeout": "Timeout (+ Excluir)",
        "kick": "Kick (+ Excluir)",
        "ban": "Ban (+ Excluir)"
      },
      "discordPreviewTitle": "Pré-visualização do Discord",
      "logPreviewTitle": "Canal de Logs de Moderação",
      "detectedBadge": "GOLPE DETECTADO",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "O MrBeast acabou de doar $5.600! Olhem isso!",
      "deletedNotice": "A mensagem original foi excluída automaticamente",
      "warnPrefix": "Imagem suspeita de golpe detectada (Confiança: 99.4%).",
      "actionResults": {
        "delete": "Mensagem apagada automaticamente.",
        "timeout": "Usuário em castigo por 60 minutos.",
        "kick": "Expulso do servidor.",
        "ban": "Banido do servidor."
      },
      "logEmbed": {
        "title": "Imagem de Golpe Detectada",
        "sender": "Remetente: @SpammerUser (123456789012345678)",
        "channel": "Canal: #geral",
        "confidence": "Confiança: 99.4%",
        "actionHeader": "Ação executada: "
      }
    },
    "commands": {
      "tag": "COMANDOS",
      "title": "Comandos de Barra Intuitivos",
      "subtitle": "Controle e configure o bot rapidamente com comandos nativos do Discord.",
      "list": [
        {
          "name": "/settings action",
          "desc": "Configura a punição em caso de detecção (excluir, timeout, kick, ban).",
          "perm": "Apenas Administradores"
        },
        {
          "name": "/settings log-channel",
          "desc": "Define o canal para relatórios de detecção.",
          "perm": "Apenas Administradores"
        },
        {
          "name": "/settings language",
          "desc": "Altera o idioma de exibição do bot.",
          "perm": "Apenas Administradores"
        },
        {
          "name": "/settings show",
          "desc": "Exibe as configurações atuais do servidor.",
          "perm": "Apenas Administradores"
        },
        {
          "name": "/check",
          "desc": "Verifica manualmente uma imagem em busca de fraudes.",
          "perm": "Todos os Usuários"
        },
        {
          "name": "/report",
          "desc": "Envia imagens suspeitas para a fila de revisão da moderação.",
          "perm": "Apenas Administradores"
        }
      ]
    },
    "languages": {
      "tag": "MULTILÍNGUE",
      "title": "Suporte a Mais de 12 Idiomas",
      "subtitle": "Totalmente traduzido para proteger servidores ao redor do mundo.",
      "autoDetectTitle": "Detecção Automática de Idioma",
      "autoDetectDesc": "Acompanha as configurações de idioma do servidor e do cliente do usuário."
    },
    "installation": {
      "tag": "INSTALAÇÃO",
      "title": "Instale em 3 Passos Simples",
      "subtitle": "Proteja seu servidor em menos de dois minutos.",
      "steps": [
        {
          "num": "01",
          "title": "Convidar o Bot",
          "desc": "Acesse o link de convite e autorize o Scam Detector no seu servidor."
        },
        {
          "num": "02",
          "title": "Verificar Permissões",
          "desc": "Certifique-se de conceder permissões de moderação necessárias."
        },
        {
          "num": "03",
          "title": "Configurar com /settings",
          "desc": "Escolha a ação com `/settings action` e o canal de alertas com `/settings log-channel`."
        }
      ],
      "inviteBtn": "Convidar Bot Agora"
    },
    "footer": {
      "description": "Bot de Detecção de Golpes com Rede Neural IA para Discord. Protegendo comunidades globais.",
      "rights": "Todos os direitos reservados.",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "DEMONSTRAÇÃO AO VIVO",
      "title": "Demonstração de Detecção por IA",
      "subtitle": "Execute o modelo MobileNetV3 real no seu navegador para analisar imagens em tempo real. As imagens nunca saem do seu dispositivo.",
      "dropzoneTitle": "Arraste e solte uma imagem aqui, ou clique para selecionar",
      "dropzoneSubtitle": "Suporta PNG, JPG, WEBP, GIF (Processado localmente)",
      "sampleTitle": "Teste rápido com imagens de exemplo",
      "sampleScam1": "Exemplo de golpe 1",
      "sampleScam2": "Exemplo de golpe 2",
      "sampleNormal1": "Exemplo seguro 1",
      "sampleNormal2": "Exemplo seguro 2",
      "loadingModel": "Carregando modelo de IA...",
      "analyzing": "Analisando imagem...",
      "resultTitle": "Resultado da Detecção",
      "statusScam": "Golpe Detectado (SCAM)",
      "statusSafe": "Imagem Segura (SAFE)",
      "scamDesc": "Alta probabilidade de golpe malicioso. O bot executará a ação configurada (Excluir/Timeout/Kick/Ban).",
      "safeDesc": "Nenhum padrão de golpe detectado. A imagem é considerada normal e segura.",
      "scamScore": "Pontuação de Golpe (Confiança)",
      "safeScore": "Pontuação Segura (Confiança)",
      "thresholdInfo": "Critério: Ação automática ativada com 85%+ de confiança em golpe",
      "inferenceTime": "Tempo de Inferência",
      "modelSpecs": "Especificações do Modelo",
      "specArch": "Arquitetura",
      "specArchVal": "MobileNetV3 Small (2 classes)",
      "specInput": "Resolução de Entrada",
      "specInputVal": "224 × 224 px (Normalizado ImageNet)",
      "specEngine": "Motor de Inferência",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "Privacidade",
      "specPrivacyVal": "100% no cliente. Imagens nunca são enviadas a servidores externos.",
      "retest": "Testar outra imagem",
      "backToHome": "Voltar ao Início"
    },
    "faq": {
      "tag": "FAQ",
      "title": "Perguntas Frequentes",
      "subtitle": "Encontre respostas para as principais dúvidas sobre o Scam Detector.",
      "tryDemoBtn": "Testar no Demo do Navegador",
      "items": [
        {
          "q": "Este bot é totalmente gratuito?",
          "a": "Sim. Todos os recursos e proteções são totalmente gratuitos."
        },
        {
          "q": "Há planos para cobrar ou colocar anúncios?",
          "a": "Não. No momento, não há planos de cobrança ou exibição de anúncios."
        },
        {
          "q": "Posso testar a detecção com minhas próprias imagens?",
          "a": "Sim. Você pode acessar a página de Demonstração e testar imagens localmente no seu navegador, sem enviar arquivos para nenhum servidor.",
          "hasDemoLink": true
        },
        {
          "q": "Por que a precisão de detecção é descrita como \"mais de 95%\"?",
          "a": "Porque o número de servidores instalados ainda é pequeno para calcular uma porcentagem estatística exata em larga escala."
        },
        {
          "q": "Quais permissões o bot precisa no Discord?",
          "a": "Requer permissões para ler e apagar mensagens, aplicar timeout, expulsar ou banir membros, e enviar relatórios para o canal de logs."
        },
        {
          "q": "As imagens analisadas são salvas nos servidores?",
          "a": "Não. As imagens são processadas na memória em tempo real apenas para detecção e nunca são salvas em disco ou compartilhadas."
        }
      ]
    }
  },
  "fr": {
    "nav": {
      "features": "Fonctionnalités",
      "showcase": "Cas Détectés",
      "simulator": "Simulateur",
      "commands": "Commandes",
      "languages": "Langues",
      "install": "Installation",
      "addToDiscord": "Ajouter à Discord",
      "demo": "Démo",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "images frauduleuses",
        "liens dangereux",
        "virus",
        "malwares"
      ],
      "badge": "Bot Discord propulsé par Réseau Neuronal IA",
      "title": "Protégez votre serveur Discord contre les arnaques en image",
      "subtitle": "Protection multicouche complète : détection d'images frauduleuses par IA, analyse des URL malveillantes, inspection des exécutables contre les logiciels malveillants et alertes de récupération de compte.",
      "addBot": "Ajouter à Discord",
      "viewDocs": "Voir Fonctionnalités",
      "tryDemo": "Tester dans le Navigateur",
      "stats": {
        "accuracy": "95%+",
        "accuracyLabel": "Précision de Détection",
        "network": "MobileNetV3",
        "networkLabel": "Réseau Neuronal CNN",
        "actions": "4 Actions",
        "actionsSuffix": " Actions",
        "actionsLabel": "Supprimer / Timeout / Expulser / Bannir",
        "languages": "12+ Langues",
        "languagesSuffix": "+ Langues",
        "languagesLabel": "Support Multilingue"
      },
      "threatBadges": {
        "images": "Images d'arnaque (IA)",
        "urls": "URL malveillantes (Safe Browsing & urlscan)",
        "files": "Analyse antivirus (MetaDefender)",
        "dm": "Alerte de récupération DM"
      }
    },
    "features": {
      "tag": "FONCTIONNALITÉS",
      "title": "Protection avancée pour votre communauté",
      "subtitle": "Sécurité automatisée pour gérer vos serveurs en toute sérénité.",
      "stats": {
        "accuracyLabel": "Taux de détection",
        "languagesSuffix": "+ Langues",
        "languagesLabel": "Langues prises en charge",
        "actionsSuffix": " Niveaux",
        "actionsLabel": "Sanctions configurables",
        "speedSuffix": " ms",
        "speedLabel": "Vitesse d'inférence"
      },
      "items": [
        {
          "title": "Scan d'images en temps réel",
          "description": "Analyse instantanée des pièces jointes (PNG, JPG, WEBP) pour bloquer les fraudes en quelques millisecondes."
        },
        {
          "title": "Plus de 95% de précision",
          "description": "Modèle MobileNetV3 optimisé pour identifier les faux giveaways et usurpations d'identité."
        },
        {
          "title": "4 actions configurables",
          "description": "Suppression seule, exclusion temporaire (+ suppression), expulsion (+ suppression) ou bannissement (+ suppression)."
        },
        {
          "title": "Salon de logs détaillé",
          "description": "Envoie une notification riche avec l'auteur, le taux de confiance et l'action effectuée."
        },
        {
          "title": "Plus de 12 langues supportées",
          "description": "Traduction automatique selon les paramètres du serveur et de l'utilisateur."
        },
        {
          "title": "Revue et réentraînement continu",
          "description": "File d'attente de modération permettant d'améliorer continuellement le modèle IA."
        },
        {
          "title": "Détection des URL malveillantes et du phishing",
          "description": "Vérifie les liens en temps réel via Google Safe Browsing et urlscan.io pour bloquer immédiatement les sites frauduleux."
        },
        {
          "title": "Inspection des logiciels malveillants et virus",
          "description": "Analyse les fichiers exécutables et archives (exe, zip, etc.) avec plusieurs moteurs antivirus via MetaDefender Cloud."
        },
        {
          "title": "Alertes automatiques en DM de compte piraté",
          "description": "Envoie un message privé d'aide à l'utilisateur piraté avec les étapes guidées pour réinitialiser son mot de passe et révoquer les applications suspectes."
        }
      ]
    },
    "showcase": {
      "tag": "CAS DÉTECTÉS",
      "title": "Exemples réels d'arnaques détectées",
      "subtitle": "Intercepte les faux concours de cryptomonnaie et captures d'écran de retraits truquées.",
      "card1": {
        "title": "Faux tweet de MrBeast - Arnaque Crypto",
        "description": "Usurpation de célébrités promettant $5,600 de bonus via des sites frauduleux.",
        "confidence": "99.4%",
        "verdict": "Image frauduleuse bloquée"
      },
      "card2": {
        "title": "Fausse capture de retrait réussi",
        "description": "Fausses fenêtres de retrait de $5,600 pour tromper la vigilance des membres.",
        "confidence": "98.8%",
        "verdict": "Image frauduleuse bloquée"
      },
      "note": "* Exemples réels interceptés sur des serveurs surveillés."
    },
    "simulator": {
      "tag": "SIMULATION",
      "title": "Simulateur d'action",
      "subtitle": "Testez la réaction du bot face à une tentative d'escroquerie.",
      "selectLabel": "Sélectionner l'action :",
      "actions": {
        "delete": "Suppression seule",
        "timeout": "Exclusion temporaire (+ Suppression)",
        "kick": "Expulsion (+ Suppression)",
        "ban": "Bannissement (+ Suppression)"
      },
      "discordPreviewTitle": "Aperçu Discord",
      "logPreviewTitle": "Salon de logs de modération",
      "detectedBadge": "ARNAQUE DÉTECTÉE",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "MrBeast vient de donner $5,600 ! Regardez ça !",
      "deletedNotice": "Le message original a été automatiquement supprimé",
      "warnPrefix": "Image suspecte d'arnaque détectée (Confiance: 99.4%).",
      "actionResults": {
        "delete": "Message supprimé automatiquement.",
        "timeout": "Exclu temporairement pendant 60 minutes.",
        "kick": "Expulsé du serveur.",
        "ban": "Banni du serveur."
      },
      "logEmbed": {
        "title": "Image d'arnaque détectée",
        "sender": "Auteur : @SpammerUser (123456789012345678)",
        "channel": "Salon : #général",
        "confidence": "Confiance : 99.4%",
        "actionHeader": "Action appliquée : "
      }
    },
    "commands": {
      "tag": "COMMANDES",
      "title": "Commandes Slash intuitives",
      "subtitle": "Configurez le bot en toute simplicité directement depuis Discord.",
      "list": [
        {
          "name": "/settings action",
          "desc": "Définit la sanction en cas d'arnaque détectée.",
          "perm": "Administrateur"
        },
        {
          "name": "/settings log-channel",
          "desc": "Définit le salon où envoyer les alertes de détection.",
          "perm": "Administrateur"
        },
        {
          "name": "/settings language",
          "desc": "Modifie la langue d'affichage du bot.",
          "perm": "Administrateur"
        },
        {
          "name": "/settings show",
          "desc": "Affiche la configuration actuelle du serveur.",
          "perm": "Administrateur"
        },
        {
          "name": "/check",
          "desc": "Vérifie si une image attachée est frauduleuse.",
          "perm": "Tous les membres"
        },
        {
          "name": "/report",
          "desc": "Signale une image suspecte pour examen de modération.",
          "perm": "Administrateur"
        }
      ]
    },
    "languages": {
      "tag": "MULTILINGUE",
      "title": "Support de plus de 12 langues",
      "subtitle": "Alertes, messages et commandes traduits pour les communautés internationales.",
      "autoDetectTitle": "Détection automatique de la langue",
      "autoDetectDesc": "S'adapte aux préférences régionales de votre serveur Discord."
    },
    "installation": {
      "tag": "INSTALLATION",
      "title": "Installation en 3 étapes",
      "subtitle": "Sécurisez votre communauté en moins de deux minutes.",
      "steps": [
        {
          "num": "01",
          "title": "Inviter le Bot",
          "desc": "Cliquez sur le lien d'invitation et sélectionnez votre serveur."
        },
        {
          "num": "02",
          "title": "Vérifier les permissions",
          "desc": "Accordez les permissions de modération nécessaires."
        },
        {
          "num": "03",
          "title": "Configurer avec /settings",
          "desc": "Définissez vos actions avec `/settings action` et le salon de log."
        }
      ],
      "inviteBtn": "Inviter le bot"
    },
    "footer": {
      "terms": "Conditions d'utilisation",
      "privacy": "Politique de confidentialité",
      "description": "Bot Discord de détection d'arnaques par réseau neuronal. Protégez vos communautés.",
      "rights": "Tous droits réservés.",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "DÉMO EN DIRECT",
      "title": "Démo de Détection d’Images par IA",
      "subtitle": "Exécutez le modèle MobileNetV3 réel dans votre navigateur pour analyser des images en temps réel. Vos images ne quittent jamais votre appareil.",
      "dropzoneTitle": "Glissez-déposez une image ici ou cliquez pour choisir",
      "dropzoneSubtitle": "Supporte PNG, JPG, WEBP, GIF (Traitement local)",
      "sampleTitle": "Test rapide avec des images d’exemple",
      "sampleScam1": "Exemple d’arnaque 1",
      "sampleScam2": "Exemple d’arnaque 2",
      "sampleNormal1": "Exemple sûr 1",
      "sampleNormal2": "Exemple sûr 2",
      "loadingModel": "Chargement du modèle IA...",
      "analyzing": "Analyse de l’image...",
      "resultTitle": "Résultat de la Détection",
      "statusScam": "Arnaque Détectée (SCAM)",
      "statusSafe": "Image Sûre (SAFE)",
      "scamDesc": "Forte probabilité d’escroquerie. Le bot déclenche l’action configurée (Suppression/Timeout/Kick/Ban).",
      "safeDesc": "Aucun motif d’escroquerie détecté. L’image est considérée comme normale.",
      "scamScore": "Score d’Arnaque (Confiance)",
      "safeScore": "Score Sûr (Confiance)",
      "thresholdInfo": "Critère: Action automatique dès 85%+ de confiance d’arnaque",
      "inferenceTime": "Temps d’Inférence",
      "modelSpecs": "Spécifications du Modèle",
      "specArch": "Architecture",
      "specArchVal": "MobileNetV3 Small (2 classes)",
      "specInput": "Résolution d’Entrée",
      "specInputVal": "224 × 224 px (Normalisé ImageNet)",
      "specEngine": "Moteur d’Inférence",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "Protection de la Vie Privée",
      "specPrivacyVal": "100% côté client. Aucune image n’est transmise à un serveur.",
      "retest": "Tester une autre image",
      "backToHome": "Retour à l’Accueil"
    },
    "faq": {
      "tag": "FAQ",
      "title": "Foire Aux Questions",
      "subtitle": "Trouvez les réponses aux questions les plus fréquentes sur Scam Detector.",
      "tryDemoBtn": "Tester la Démo en Ligne",
      "items": [
        {
          "q": "Ce bot est-il gratuit ?",
          "a": "Oui. Toutes les fonctionnalités de protection sont totalement gratuites."
        },
        {
          "q": "Prévoyez-vous une version payante ou des publicités ?",
          "a": "Non. Il n’est actuellement pas prévu d’ajouter d’abonnements payants ni de publicités."
        },
        {
          "q": "Puis-je tester la détection avec mes propres images ?",
          "a": "Oui. Vous pouvez accéder à notre page de Démo pour tester vos images localement dans le navigateur, sans qu’elles soient envoyées sur un serveur.",
          "hasDemoLink": true
        },
        {
          "q": "Pourquoi la précision est-elle indiquée comme \"supérieure à 95%\" ?",
          "a": "Parce que le nombre de serveurs utilisateurs est encore restreint, ce qui ne permet pas d’établir un pourcentage statistique exact à grande échelle."
        },
        {
          "q": "De quelles permissions le bot a-t-il besoin sur Discord ?",
          "a": "Il nécessite les permissions de lire et supprimer les messages, d’exclure temporairement, d’expulser ou de bannir des membres, et d’envoyer des logs."
        },
        {
          "q": "Les images analysées sont-elles conservées sur vos serveurs ?",
          "a": "Non. Les images sont traitées en mémoire en temps réel pour l’analyse et ne sont jamais enregistrées sur disque ni partagées."
        }
      ]
    }
  },
  "de": {
    "nav": {
      "features": "Funktionen",
      "showcase": "Erkannte Fälle",
      "simulator": "Simulator",
      "commands": "Befehle",
      "languages": "Sprachen",
      "install": "Installation",
      "addToDiscord": "Zu Discord hinzufügen",
      "demo": "Demo",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "Betrugsbildern",
        "gefährlichen Links",
        "Viren",
        "Malware"
      ],
      "badge": "KI-Neuronales Netzwerk Discord Bot",
      "title": "Schütze deinen Discord-Server vor Betrugsbildern",
      "subtitle": "Umfassender mehrschichtiger Schutz: KI-Erkennung von Betrugsbildern, Überprüfung schädlicher URLs, Malware-Prüfung von ausführbaren Dateien und automatische Kontowiederherstellungs-DMs.",
      "addBot": "Zu Discord hinzufügen",
      "viewDocs": "Funktionen ansehen",
      "tryDemo": "Browser-Demo ausprobieren",
      "stats": {
        "accuracy": "95%+",
        "accuracyLabel": "Erkennungsgenauigkeit",
        "network": "MobileNetV3",
        "networkLabel": "CNN Neuronales Netzwerk",
        "actions": "4 Aktionen",
        "actionsSuffix": " Aktionen",
        "actionsLabel": "Löschen / Timeout / Kick / Ban",
        "languages": "12+ Sprachen",
        "languagesSuffix": "+ Sprachen",
        "languagesLabel": "Mehrsprachige Unterstützung"
      },
      "threatBadges": {
        "images": "Betrugsbilder (KI)",
        "urls": "Schädliche URLs (Safe Browsing & urlscan)",
        "files": "Malware-Prüfung (MetaDefender)",
        "dm": "Wiederherstellungs-DMs"
      }
    },
    "features": {
      "tag": "FUNKTIONEN",
      "title": "Erweiterter Schutz für deine Community",
      "subtitle": "Automatisierte Schutzmechanismen, damit Administratoren ihre Server sorgenfrei betreiben können.",
      "stats": {
        "accuracyLabel": "Erkennungsrate",
        "languagesSuffix": "+ Sprachen",
        "languagesLabel": "Unterstützte Sprachen",
        "actionsSuffix": " Stufen",
        "actionsLabel": "Flexible Maßnahmen",
        "speedSuffix": " ms",
        "speedLabel": "Echtzeit-Inferenz"
      },
      "items": [
        {
          "title": "Echtzeit-Bildüberwachung",
          "description": "Scannt Bildanhänge (PNG, JPG, WEBP) blitzschnell und erkennt manipulierte Screenshots in Millisekunden."
        },
        {
          "title": "Über 95% Erkennungsgenauigkeit",
          "description": "Trainiert auf MobileNetV3 zur zuverlässigen Erkennung von Krypto-Betrug und Fake-Gewinnspielen."
        },
        {
          "title": "4 konfigurierbare Aktionen",
          "description": "Wähle die passende Maßnahme: Nur Löschen, Timeout (+ Löschen), Kick (+ Löschen) oder Ban (+ Löschen)."
        },
        {
          "title": "Ausführlicher Protokollkanal",
          "description": "Sendet sofortige Warnungen an dein Moderationsteam inklusive Benutzer-ID, Konfidenz und Maßnahme."
        },
        {
          "title": "Über 12 Sprachen unterstützt",
          "description": "Passt sich automatisch an die Server- oder Client-Sprache an."
        },
        {
          "title": "Überprüfung & Kontinuierliches Lernen",
          "description": "Moderatoren können gemeldete Bilder prüfen, um das KI-Modell kontinuierlich zu verbessern."
        },
        {
          "title": "Erkennung schädlicher URLs & Phishing",
          "description": "Überprüft Links in Echtzeit mit Google Safe Browsing und urlscan.io, um betrügerische Domains sofort zu blockieren."
        },
        {
          "title": "Malware- und Virenprüfung für ausführbare Dateien",
          "description": "Prüft ausführbare Dateien und Archive (exe, zip usw.) mit mehreren Antiviren-Engines über MetaDefender Cloud."
        },
        {
          "title": "Automatische Warn-DMs bei Kontokompromittierung",
          "description": "Sendet kompromittierten Benutzern eine diskrete DM mit Schritt-für-Schritt-Anleitungen zum Zurücksetzen von Passwörtern und Entfernen verdächtiger Apps."
        }
      ]
    },
    "showcase": {
      "tag": "ERFASSTE FÄLLE",
      "title": "Echte Beispiele erkannter Betrugsbilder",
      "subtitle": "Stoppt gefälschte Krypto-Aktionen und manipulierte Auszahlungs-Screenshots.",
      "card1": {
        "title": "Gefälschter MrBeast Krypto-Tweet",
        "description": "Imitiert Prominente und verspricht $5.600 Bonus auf betrügerischen Websites.",
        "confidence": "99.4%",
        "verdict": "Betrugsbild blockiert"
      },
      "card2": {
        "title": "Gefälschte Auszahlungsbestätigung",
        "description": "Manipulierte Erfolgsmeldungen über $5.600 zur Täuschung argloser Nutzer.",
        "confidence": "98.8%",
        "verdict": "Betrugsbild blockiert"
      },
      "note": "* Echte Fälle von überwachten Servern."
    },
    "simulator": {
      "tag": "SIMULATION",
      "title": "Aktions-Simulator",
      "subtitle": "Erlebe, wie der Bot bei erkannten Betrugsbildern reagiert.",
      "selectLabel": "Aktion bei Erkennung wählen:",
      "actions": {
        "delete": "Nur Löschen",
        "timeout": "Timeout (+ Löschen)",
        "kick": "Kick (+ Löschen)",
        "ban": "Ban (+ Löschen)"
      },
      "discordPreviewTitle": "Discord Chat Vorschau",
      "logPreviewTitle": "Moderator-Logkanal",
      "detectedBadge": "SCAM ERKANNT",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "MrBeast hat gerade $5.600 verschenkt! Schaut mal!",
      "deletedNotice": "Die Originalnachricht wurde automatisch gelöscht",
      "warnPrefix": "Verdächtiges Betrugsbild erkannt (Konfidenz: 99.4%).",
      "actionResults": {
        "delete": "Nachricht wurde automatisch gelöscht.",
        "timeout": "Für 60 Minuten stummgeschaltet (Timeout).",
        "kick": "Vom Server gekickt.",
        "ban": "Vom Server gebannt."
      },
      "logEmbed": {
        "title": "Betrugsbild erkannt",
        "sender": "Absender: @SpammerUser (123456789012345678)",
        "channel": "Kanal: #general",
        "confidence": "Konfidenz: 99.4%",
        "actionHeader": "Ausgeführte Maßnahme: "
      }
    },
    "commands": {
      "tag": "BEFEHLE",
      "title": "Einfache Slash-Befehle",
      "subtitle": "Verwalte Bot-Einstellungen bequem über native Discord-Befehle.",
      "list": [
        {
          "name": "/settings action",
          "desc": "Bestimmt die Aktion bei Betrugsbildern (Löschen, Timeout, Kick, Ban).",
          "perm": "Nur Administratoren"
        },
        {
          "name": "/settings log-channel",
          "desc": "Legt den Kanal für Betrugsmeldungen fest.",
          "perm": "Nur Administratoren"
        },
        {
          "name": "/settings language",
          "desc": "Ändert die Sprache des Bots.",
          "perm": "Nur Administratoren"
        },
        {
          "name": "/settings show",
          "desc": "Zeigt die aktuellen Server-Einstellungen an.",
          "perm": "Nur Administratoren"
        },
        {
          "name": "/check",
          "desc": "Überprüft ein angehängtes Bild manuell.",
          "perm": "Alle Mitglieder"
        },
        {
          "name": "/report",
          "desc": "Reicht verdächtige Bilder zur Moderationsprüfung ein.",
          "perm": "Nur Administratoren"
        }
      ]
    },
    "languages": {
      "tag": "MEHRSPRACHIG",
      "title": "Über 12 Sprachen unterstützt",
      "subtitle": "Vollständig lokalisiert für weltweite Discord-Communitys.",
      "autoDetectTitle": "Automatische Spracherkennung",
      "autoDetectDesc": "Passt sich an die bevorzugte Serversprache an."
    },
    "installation": {
      "tag": "INSTALLATION",
      "title": "In 3 einfachen Schritten startklar",
      "subtitle": "Schütze deinen Server in weniger als 2 Minuten.",
      "steps": [
        {
          "num": "01",
          "title": "Bot einladen",
          "desc": "Klicke auf den Einladungslink und wähle deinen Server aus."
        },
        {
          "num": "02",
          "title": "Berechtigungen prüfen",
          "desc": "Erteile die benötigten Moderationsrechte."
        },
        {
          "num": "03",
          "title": "Mit /settings konfigurieren",
          "desc": "Wähle deine Maßnahme und lege den Logkanal fest."
        }
      ],
      "inviteBtn": "Bot jetzt einladen"
    },
    "footer": {
      "terms": "Nutzungsbedingungen",
      "privacy": "Datenschutzerklärung",
      "description": "KI-gestützter Discord Scam-Detector Bot. Zuverlässiger Schutz für deine Community.",
      "rights": "Alle Rechte vorbehalten.",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "LIVE-DEMO",
      "title": "KI-Bilderkennungs-Demo",
      "subtitle": "Führen Sie das echte MobileNetV3-Modell in Ihrem Browser aus, um Bilder in Echtzeit zu prüfen. Bilder verlassen Ihr Gerät nicht.",
      "dropzoneTitle": "Bild hierher ziehen oder zum Auswählen klicken",
      "dropzoneSubtitle": "Unterstützt PNG, JPG, WEBP, GIF (Lokal verarbeitet)",
      "sampleTitle": "Schnelltest mit Beispielbildern",
      "sampleScam1": "Scam-Beispiel 1",
      "sampleScam2": "Scam-Beispiel 2",
      "sampleNormal1": "Sicheres Beispiel 1",
      "sampleNormal2": "Sicheres Beispiel 2",
      "loadingModel": "KI-Modell wird geladen...",
      "analyzing": "Bild wird analysiert...",
      "resultTitle": "Erkennungsergebnis",
      "statusScam": "Betrug Erkannt (SCAM)",
      "statusSafe": "Sicheres Bild (SAFE)",
      "scamDesc": "Hohe Wahrscheinlichkeit für betrügerische Inhalte. Der Bot führt die konfigurierte Aktion aus (Löschen/Timeout/Kick/Ban).",
      "safeDesc": "Keine Betrugsmuster erkannt. Das Bild wird als sicher eingestuft.",
      "scamScore": "Betrugs-Score (Konfidenz)",
      "safeScore": "Sicherheits-Score (Konfidenz)",
      "thresholdInfo": "Kriterium: Automatische Aktion ab 85%+ Betrugs-Konfidenz",
      "inferenceTime": "Inferenzzeit",
      "modelSpecs": "Modellspezifikationen",
      "specArch": "Architektur",
      "specArchVal": "MobileNetV3 Small (2 Klassen)",
      "specInput": "Eingangsauflösung",
      "specInputVal": "224 × 224 px (ImageNet-normalisiert)",
      "specEngine": "Inferenz-Engine",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "Datenschutz",
      "specPrivacyVal": "100% Client-seitig. Bilder werden nicht an externe Server übertragen.",
      "retest": "Anderes Bild prüfen",
      "backToHome": "Zur Startseite"
    },
    "faq": {
      "tag": "FAQ",
      "title": "Häufig gestellte Fragen",
      "subtitle": "Antworten auf die wichtigsten Fragen zu Scam Detector.",
      "tryDemoBtn": "Demo im Browser testen",
      "items": [
        {
          "q": "Ist dieser Bot kostenlos?",
          "a": "Ja. Alle Schutzfunktionen können vollständig kostenlos genutzt werden."
        },
        {
          "q": "Gibt es Pläne für kostenpflichtige Versionen oder Werbung?",
          "a": "Nein. Derzeit sind weder kostenpflichtige Funktionen noch Werbeeinblendungen geplant."
        },
        {
          "q": "Kann ich den Bot mit eigenen Bildern testen?",
          "a": "Ja. Sie können unsere Live-Demo-Seite aufrufen, auf der die Erkennung lokal in Ihrem Browser läuft, ohne dass Bilder hochgeladen werden.",
          "hasDemoLink": true
        },
        {
          "q": "Warum wird die Erkennungsgenauigkeit vage mit \"über 95%\" angegeben?",
          "a": "Weil die Anzahl der installierten Server noch gering ist und genaue statistische Langzeitwerte erst noch ermittelt werden."
        },
        {
          "q": "Welche Berechtigungen benötigt der Bot auf Discord?",
          "a": "Er benötigt Berechtigungen zum Lesen und Löschen von Nachrichten, zum Timeouten, Kicken oder Bannen von Mitgliedern sowie zum Senden von Protokollen."
        },
        {
          "q": "Werden gescannte Bilder auf Ihren Servern gespeichert?",
          "a": "Nein. Bilder werden ausschließlich im flüchtigen Speicher in Echtzeit analysiert und niemals dauerhaft gespeichert oder weitergegeben."
        }
      ]
    }
  },
  "zh-CN": {
    "nav": {
      "features": "核心功能",
      "showcase": "拦截案例",
      "simulator": "模拟体验",
      "commands": "指令列表",
      "languages": "支持语言",
      "install": "接入指南",
      "addToDiscord": "添加至Discord",
      "demo": "在线演示",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "诈骗图片",
        "危险网址",
        "病毒",
        "恶意软件"
      ],
      "badge": "AI 神经网络驱动的 Discord 反诈机器人",
      "title": "为你的 Discord 社区构建坚实的诈骗图片防线",
      "subtitle": "全方位多层防护：AI实时检测诈骗图片、恶意网址拦截、可执行文件恶意软件与病毒查杀，以及针对被盗号用户的自动恢复警报私信。",
      "addBot": "添加至 Discord",
      "viewDocs": "了解功能",
      "tryDemo": "体验浏览器端检测",
      "stats": {
        "accuracy": "95%以上",
        "accuracyLabel": "拦截准确率",
        "network": "MobileNetV3",
        "networkLabel": "CNN 神经网络模型",
        "actions": "4种处置",
        "actionsLabel": "删除 / 禁言 / 踢出 / 封禁",
        "languages": "12+ 种语言",
        "languagesLabel": "原生多语言支持"
      },
      "threatBadges": {
        "images": "诈骗图片检测 (AI)",
        "urls": "恶意网址扫描 (Safe Browsing & urlscan)",
        "files": "病毒与恶意软件查杀 (MetaDefender)",
        "dm": "被盗号恢复指引私信"
      }
    },
    "features": {
      "tag": "核心功能",
      "title": "守护社区安宁的专业防线",
      "subtitle": "提供全自动化安全机制，让服务器管理员无忧运营。",
      "items": [
        {
          "title": "实时图片附件监测",
          "description": "毫秒级自动扫描聊天中发送的所有图片（PNG、JPG、WEBP等），精准识别伪造截图。"
        },
        {
          "title": "高达95%以上的检出率",
          "description": "基于 MobileNetV3 卷积神经网络训练，专门针对仿冒名人的虚假赠品与加密货币诈骗。"
        },
        {
          "title": "4种可自定义处置方式",
          "description": "可按需选择：仅删除消息、禁言(+删除)、踢出服务器(+删除)或永久封禁(+删除)。"
        },
        {
          "title": "详尽的日志频道通知",
          "description": "拦截事件发生时，立即向指定管理频道发送包含发送者、置信度与处置结果的 Embed 报告。"
        },
        {
          "title": "支持12种以上语言",
          "description": "根据服务器首选语言或客户端设置自动切换，原生支持简体中文、英语、日语等。"
        },
        {
          "title": "人工审核与持续学习",
          "description": "提供管理员审核队列，随时将新变种图片样本纳入模型重训管线，持续提升拦截能力。"
        },
        {
          "title": "恶意网址与钓鱼网站检测",
          "description": "通过 Google Safe Browsing 与 urlscan.io 实时比对聊天链接，瞬间拦截钓鱼欺诈网址。"
        },
        {
          "title": "可执行文件病毒与恶意软件查杀",
          "description": "对接 MetaDefender Cloud 多引擎查杀技术，严格扫描 exe、zip 等可执行文件与压缩包。"
        },
        {
          "title": "被盗号用户自动恢复提示私信",
          "description": "检测到异常发布时，主动向可能被盗号的用户发送多语言私信，详细指导重置密码和解绑可疑应用。"
        }
      ]
    },
    "showcase": {
      "tag": "真实拦截案例",
      "title": "社区高发诈骗图片识别展示",
      "subtitle": "精准拦截冒充知名博主空投及虚假提现到账界面的新型骗局。",
      "card1": {
        "title": "仿冒 MrBeast 虚假加密货币空投推文",
        "description": "冒充知名博主声称赠送 $5,600 并诱导访问钓鱼网站。",
        "confidence": "99.4%",
        "verdict": "已判定为诈骗图片并拦截"
      },
      "card2": {
        "title": "伪造提现成功与手机钱包到账截图",
        "description": "利用合成的 $5,600 成功提现弹窗营造假象诱骗成员。",
        "confidence": "98.8%",
        "verdict": "已判定为诈骗图片并拦截"
      },
      "note": "* 以上为在受保护服务器中实际拦截并归档的样本。"
    },
    "simulator": {
      "tag": "模拟体验",
      "title": "处置动作模拟器",
      "subtitle": "体验检测到诈骗图片时机器人的响应效果。",
      "selectLabel": "选择触发处置动作：",
      "actions": {
        "delete": "仅删除消息",
        "timeout": "禁言超时 (+ 删除)",
        "kick": "踢出服务器 (+ 删除)",
        "ban": "封禁成员 (+ 删除)"
      },
      "discordPreviewTitle": "Discord 聊天频道预览",
      "logPreviewTitle": "管理员日志频道通知",
      "detectedBadge": "已检测到诈骗",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "MrBeast 正在赠送 $5,600！快点击领取！",
      "deletedNotice": "原始消息已被自动删除",
      "warnPrefix": "检测到疑似诈骗图片（置信度：99.4%）。",
      "actionResults": {
        "delete": "已自动删除违规消息。",
        "timeout": "已禁言该用户 60 分钟。",
        "kick": "已将该成员踢出服务器。",
        "ban": "已将该成员从服务器封禁。"
      },
      "logEmbed": {
        "title": "已检测并拦截诈骗图片",
        "sender": "发送者: @SpammerUser (123456789012345678)",
        "channel": "频道: #general",
        "confidence": "置信度: 99.4%",
        "actionHeader": "执行处置: "
      }
    },
    "commands": {
      "tag": "指令说明",
      "title": "直观的斜杠指令",
      "subtitle": "使用 Discord 原生 Slash 指令快速配置机器人。",
      "list": [
        {
          "name": "/settings action",
          "desc": "配置检测到诈骗图片时的处置方案（删除、禁言、踢出、封禁）。",
          "perm": "仅限管理员"
        },
        {
          "name": "/settings log-channel",
          "desc": "指定发送告警日志的频道（留空则关闭）。",
          "perm": "仅限管理员"
        },
        {
          "name": "/settings language",
          "desc": "设置机器人语言（自动跟随或从列表中选择）。",
          "perm": "仅限管理员"
        },
        {
          "name": "/settings show",
          "desc": "查看当前服务器的设置状态。",
          "perm": "仅限管理员"
        },
        {
          "name": "/check",
          "desc": "单独检测一张图片是否含有诈骗风险。",
          "perm": "全体成员"
        },
        {
          "name": "/report",
          "desc": "手动上报可疑图片至管理员审核队列。",
          "perm": "仅限管理员"
        }
      ]
    },
    "languages": {
      "tag": "多语言支持",
      "title": "支持 12 种以上主流语言",
      "subtitle": "消息与日志深度本地化，适应全球化 Discord 社区。",
      "autoDetectTitle": "自动映射语言环境",
      "autoDetectDesc": "智能适配服务器语言设置与用户客户端首选语言。"
    },
    "installation": {
      "tag": "接入流程",
      "title": "仅需 3 步即可完成部署",
      "subtitle": "两分钟内为您的社区建立防护。",
      "steps": [
        {
          "num": "01",
          "title": "邀请机器人进群",
          "desc": "点击邀请链接，选择您的目标 Discord 服务器并授权。"
        },
        {
          "num": "02",
          "title": "检查权限配置",
          "desc": "确保已授予管理消息、禁言及踢出/封禁等必要权限。"
        },
        {
          "num": "03",
          "title": "使用 /settings 完成配置",
          "desc": "运行 `/settings action` 选择处置策略，并配置日志频道。"
        }
      ],
      "inviteBtn": "立即邀请机器人"
    },
    "footer": {
      "description": "AI 神经网络驱动的 Discord 诈骗图片防御机器人。守护您的社区安全。",
      "rights": "版权所有。",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "LIVE DEMO",
      "title": "AI 图像欺诈检测演示",
      "subtitle": "在浏览器中直接运行实际使用的 MobileNetV3 模型进行实时图片分析。图片完全在本地设备处理，绝不上传到任何服务器。",
      "dropzoneTitle": "拖拽图片到此处，或点击选择图片",
      "dropzoneSubtitle": "支持 PNG, JPG, WEBP, GIF（本地直接推理）",
      "sampleTitle": "使用示例图片快速测试",
      "sampleScam1": "诈骗图片示例 1",
      "sampleScam2": "诈骗图片示例 2",
      "sampleNormal1": "正常图片示例 1",
      "sampleNormal2": "正常图片示例 2",
      "loadingModel": "正在加载 AI 模型...",
      "analyzing": "正在分析图像...",
      "resultTitle": "检测结果",
      "statusScam": "检测到诈骗图像 (SCAM)",
      "statusSafe": "安全图像 (SAFE)",
      "scamDesc": "高度疑似诈骗或恶意赠送图片。Bot 将根据服务器配置自动执行处置（删除/禁言/踢出/封禁）。",
      "safeDesc": "未检测到诈骗特征，判定为正常图片，允许发送。",
      "scamScore": "诈骗置信度 (Scam 概率)",
      "safeScore": "安全置信度 (Normal 概率)",
      "thresholdInfo": "判定标准: 诈骗置信度达到 85% 以上自动触发处置（与 Bot 完全一致）",
      "inferenceTime": "推理耗时",
      "modelSpecs": "模型规格说明",
      "specArch": "模型架构",
      "specArchVal": "MobileNetV3 Small (2分类)",
      "specInput": "输入分辨率",
      "specInputVal": "224 × 224 px (ImageNet 标准化)",
      "specEngine": "推理引擎",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "隐私安全保障",
      "specPrivacyVal": "纯客户端运行，图片绝不离开您的浏览器。",
      "retest": "检测其他图片",
      "backToHome": "返回首页"
    },
    "faq": {
      "tag": "FAQ",
      "title": "常见问题解答",
      "subtitle": "解答关于 Scam Detector 机器人的常见疑问。",
      "tryDemoBtn": "前往在线演示测试",
      "items": [
        {
          "q": "这个机器人完全免费吗？",
          "a": "是的。所有防护功能均可完全免费使用。"
        },
        {
          "q": "未来会推出付费版本或添加广告吗？",
          "a": "不会。目前没有任何收费或投放广告的计划，请放心使用。"
        },
        {
          "q": "我可以用自己的图片进行测试吗？",
          "a": "可以。您可以访问本站的“在线演示”页面，推理完全在您的浏览器本地运行，图片不会上传到任何服务器。",
          "hasDemoLink": true
        },
        {
          "q": "为什么检测准确率模糊地写为“95%以上”？",
          "a": "因为目前安装的服务器数量较少，样本规模尚无法得出精准的统计数字。后续会随着运行持续完善统计指标。"
        },
        {
          "q": "机器人在 Discord 社区中需要什么权限？",
          "a": "根据您配置的处置动作，需要“读取消息”、“管理消息（删除）”、“禁言成员”、“踢出/封禁成员”以及向日志频道发送消息的权限。"
        },
        {
          "q": "发送到服务器中的图片会被保存吗？",
          "a": "不会。图片仅在内存中进行实时推理分析，绝不会保存到服务器磁盘或与第三方共享。"
        }
      ]
    }
  },
  "zh-TW": {
    "nav": {
      "features": "核心功能",
      "showcase": "攔截案例",
      "simulator": "模擬體驗",
      "commands": "指令列表",
      "languages": "支援語言",
      "install": "接入指南",
      "addToDiscord": "新增至Discord",
      "demo": "線上展示",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "詐騙圖片",
        "危險網址",
        "病毒",
        "惡意軟體"
      ],
      "badge": "AI 神經網路驅動的 Discord 防詐機器人",
      "title": "為您的 Discord 社群建立強大的詐騙圖片防護",
      "subtitle": "全方位多層防護：AI即時偵測詐騙圖片、惡意網址攔截、可執行檔案惡意軟體與病毒查殺，以及針對被盜號用戶的自動復原警告私信。",
      "addBot": "新增至 Discord",
      "viewDocs": "檢視功能",
      "tryDemo": "體驗瀏覽器端檢測",
      "stats": {
        "accuracy": "95%以上",
        "accuracyLabel": "攔截準確率",
        "network": "MobileNetV3",
        "networkLabel": "CNN 神經網路模型",
        "actions": "4種處置",
        "actionsLabel": "刪除 / 禁言 / 踢出 / 封鎖",
        "languages": "12+ 種語言",
        "languagesLabel": "原生多語言支援"
      },
      "threatBadges": {
        "images": "詐騙圖片偵測 (AI)",
        "urls": "惡意網址掃描 (Safe Browsing & urlscan)",
        "files": "病毒與惡意軟體查殺 (MetaDefender)",
        "dm": "被盜號復原指引私信"
      }
    },
    "features": {
      "tag": "核心功能",
      "title": "守護社群安寧的專業防線",
      "subtitle": "提供全自動化防護機制，讓伺服器管理員安心運營。",
      "items": [
        {
          "title": "即時圖片附件偵測",
          "description": "毫秒級掃描聊天中所有圖片（PNG、JPG、WEBP等），精準識別偽造截圖。"
        },
        {
          "title": "95%以上的高準確率",
          "description": "基於 MobileNetV3 卷積神經網路，精準分類冒名詐騙與假加密貨幣贈禮。"
        },
        {
          "title": "4種彈性處置方式",
          "description": "可自訂：僅刪除訊息、禁言(+刪除)、踢出伺服器(+刪除)或永久封鎖(+刪除)。"
        },
        {
          "title": "詳盡的紀錄頻道通知",
          "description": "攔截時立即向指定管理頻道發送包含發送者、置信度與處置結果的 Embed 報告。"
        },
        {
          "title": "支援12種以上語言",
          "description": "根據伺服器或使用者語言自動切換，原生支援繁體中文、英語、日語等。"
        },
        {
          "title": "人工審核與持續學習",
          "description": "提供管理員審核佇列，隨時將新型詐騙圖片納入模型重訓流程。"
        },
        {
          "title": "惡意網址與釣魚網站偵測",
          "description": "透過 Google Safe Browsing 與 urlscan.io 即時比對訊息連結，即時攔截釣魚欺詐網址。"
        },
        {
          "title": "可執行檔案病毒與惡意軟體查殺",
          "description": "串接 MetaDefender Cloud 多引擎查殺技術，嚴格掃描 exe、zip 等可執行檔案與壓縮包。"
        },
        {
          "title": "被盜號用戶自動復原提示私信",
          "description": "偵測到異常發布時，主動向可能被盜號的用戶發送多語言私信，詳細指引重設密碼與解除可疑應用授權。"
        }
      ]
    },
    "showcase": {
      "tag": "真實案例",
      "title": "社群真實詐騙圖片攔截展示",
      "subtitle": "精準識別冒充名人空投及虛假提現成功的騙局。",
      "card1": {
        "title": "假冒 MrBeast 加密貨幣詐騙貼文",
        "description": "冒充名人聲稱贈送 $5,600 並誘導至釣魚網站。",
        "confidence": "99.4%",
        "verdict": "已判定為詐騙圖片並攔截"
      },
      "card2": {
        "title": "偽造提現成功與錢包到帳畫面",
        "description": "利用合成的 $5,600 提現彈窗騙取社群成員信任。",
        "confidence": "98.8%",
        "verdict": "已判定為詐騙圖片並攔截"
      },
      "note": "* 以上為在受保護伺服器中實際攔截並歸檔的樣本。"
    },
    "simulator": {
      "tag": "模擬體驗",
      "title": "處置動作模擬器",
      "subtitle": "體驗偵測到詐騙圖片時機器人的即時反應。",
      "selectLabel": "選擇觸發處置動作：",
      "actions": {
        "delete": "僅刪除訊息",
        "timeout": "禁言逾時 (+ 刪除)",
        "kick": "踢出伺服器 (+ 刪除)",
        "ban": "封鎖成員 (+ 刪除)"
      },
      "discordPreviewTitle": "Discord 聊天頻道預覽",
      "logPreviewTitle": "管理員紀錄頻道通知",
      "detectedBadge": "已偵測到詐騙",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "MrBeast 正在贈送 $5,600！快來領取！",
      "deletedNotice": "原始訊息已被自動刪除",
      "warnPrefix": "偵測到疑似詐騙圖片（置信度：99.4%）。",
      "actionResults": {
        "delete": "已自動刪除違規訊息。",
        "timeout": "已禁言該使用者 60 分鐘。",
        "kick": "已將該成員踢出伺服器。",
        "ban": "已將該成員從伺服器封鎖。"
      },
      "logEmbed": {
        "title": "已偵測並攔截詐騙圖片",
        "sender": "發送者: @SpammerUser (123456789012345678)",
        "channel": "頻道: #general",
        "confidence": "置信度: 99.4%",
        "actionHeader": "執行處置: "
      }
    },
    "commands": {
      "tag": "指令說明",
      "title": "直覺的斜線指令",
      "subtitle": "使用 Discord 原生 Slash 指令輕鬆管理機器人設定。",
      "list": [
        {
          "name": "/settings action",
          "desc": "設定偵測到詐騙圖片時的處置方式（刪除、禁言、踢出、封鎖）。",
          "perm": "僅限管理員"
        },
        {
          "name": "/settings log-channel",
          "desc": "指定發送警報紀錄的文字頻道。",
          "perm": "僅限管理員"
        },
        {
          "name": "/settings language",
          "desc": "設定機器人顯示語言。",
          "perm": "僅限管理員"
        },
        {
          "name": "/settings show",
          "desc": "檢視目前伺服器的設定。",
          "perm": "僅限管理員"
        },
        {
          "name": "/check",
          "desc": "單獨檢查圖片是否為詐騙圖片。",
          "perm": "所有成員"
        },
        {
          "name": "/report",
          "desc": "手動提報可疑圖片至審核佇列。",
          "perm": "僅限管理員"
        }
      ]
    },
    "languages": {
      "tag": "多語言支援",
      "title": "支援 12 種以上語言",
      "subtitle": "警報與紀錄深度本地化，無縫支援跨國社群。",
      "autoDetectTitle": "自動語言對應",
      "autoDetectDesc": "自動讀取伺服器或使用者用戶端設定。"
    },
    "installation": {
      "tag": "安裝流程",
      "title": "簡單 3 步驟完成部署",
      "subtitle": "兩分鐘內保護您的伺服器。",
      "steps": [
        {
          "num": "01",
          "title": "邀請機器人",
          "desc": "點擊邀請連結，選擇目標伺服器並授權。"
        },
        {
          "num": "02",
          "title": "檢查權限",
          "desc": "確認已賦予管理訊息與處置成員之必要權限。"
        },
        {
          "num": "03",
          "title": "透過 /settings 設定",
          "desc": "執行 `/settings action` 與 `/settings log-channel` 即可啟動。"
        }
      ],
      "inviteBtn": "立即邀請機器人"
    },
    "footer": {
      "description": "AI 神經網路驅動之 Discord 防詐機器人。守護您的社群安全。",
      "rights": "版權所有。",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "LIVE DEMO",
      "title": "AI 圖片詐騙檢測展示",
      "subtitle": "在瀏覽器中直接運行實際使用的 MobileNetV3 模型進行即時圖片分析。圖片完全在本地裝置處理，絕不傳輸至任何外部伺服器。",
      "dropzoneTitle": "拖曳圖片至此處，或點擊選取圖片",
      "dropzoneSubtitle": "支援 PNG, JPG, WEBP, GIF（本地直接推論）",
      "sampleTitle": "使用範例圖片快速測試",
      "sampleScam1": "詐騙圖片範例 1",
      "sampleScam2": "詐騙圖片範例 2",
      "sampleNormal1": "正常圖片範例 1",
      "sampleNormal2": "正常圖片範例 2",
      "loadingModel": "正在載入 AI 模型...",
      "analyzing": "正在分析圖片...",
      "resultTitle": "檢測結果",
      "statusScam": "檢測到詐騙圖片 (SCAM)",
      "statusSafe": "安全圖片 (SAFE)",
      "scamDesc": "高度疑似詐騙或惡意贈送圖片。Bot 將依伺服器設定自動執行處置（刪除/禁言/踢出/封鎖）。",
      "safeDesc": "未檢測到詐騙特徵，判定為正常圖片，允許發送。",
      "scamScore": "詐騙信心度 (Scam 機率)",
      "safeScore": "安全信心度 (Normal 機率)",
      "thresholdInfo": "判定標準: 詐騙信心度達 85% 以上自動觸發處置（與 Bot 完全一致）",
      "inferenceTime": "推論耗時",
      "modelSpecs": "模型規格說明",
      "specArch": "模型架構",
      "specArchVal": "MobileNetV3 Small (2分類)",
      "specInput": "輸入解析度",
      "specInputVal": "224 × 224 px (ImageNet 標準化)",
      "specEngine": "推論引擎",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "隱私安全保障",
      "specPrivacyVal": "純客戶端運行，圖片絕不離開您的瀏覽器。",
      "retest": "檢測其他圖片",
      "backToHome": "返回首頁"
    },
    "faq": {
      "tag": "FAQ",
      "title": "常見問題解答",
      "subtitle": "解答關於 Scam Detector 機器人的常見疑問。",
      "tryDemoBtn": "前往線上展示測試",
      "items": [
        {
          "q": "這個機器人完全免費嗎？",
          "a": "是的。所有防護功能皆可完全免費使用。"
        },
        {
          "q": "未來會推出付費版本或加入廣告嗎？",
          "a": "不會。目前沒有任何收費或置入廣告的規劃，請安心使用。"
        },
        {
          "q": "我可以用自己的圖片進行測試嗎？",
          "a": "可以。您可以造訪本站的「線上展示」頁面，推論完全在您的瀏覽器本地執行，圖片絕不傳輸至任何伺服器。",
          "hasDemoLink": true
        },
        {
          "q": "為什麼檢測準確率模糊地寫為「95%以上」？",
          "a": "因為目前安裝的伺服器數量較少，樣本規模尚無法得出精準的長期統計數字。後續會隨累積數據持續更新。"
        },
        {
          "q": "機器人在 Discord 社群中需要什麼權限？",
          "a": "依您設定的處置動作，需要「讀取訊息」、「管理訊息（刪除）」、「將成員設為靜音」、「踢出/封鎖成員」以及向日誌頻道發送訊息的權限。"
        },
        {
          "q": "發送到伺服器中的圖片會被儲存嗎？",
          "a": "不會。圖片僅在記憶體中進行即時推論分析，絕不會儲存至伺服器磁碟或與第三方分享。"
        }
      ]
    }
  },
  "ko": {
    "nav": {
      "features": "주요 기능",
      "showcase": "탐지 사례",
      "simulator": "시뮬레이터",
      "commands": "명령어",
      "languages": "지원 언어",
      "install": "도입 방법",
      "addToDiscord": "Discord에 추가",
      "demo": "데모",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "스캠 이미지",
        "위험한 URL",
        "바이러스",
        "악성코드"
      ],
      "badge": "AI 신경망 기반 Discord 사기 탐지 봇",
      "title": "Discord 서버를 사기 이미지로부터 안전하게 보호하세요",
      "subtitle": "포괄적인 다계층 보안: AI 스캠 이미지 실시간 감지, 위험한 URL 검사, 실행 파일 악성코드 및 바이러스 검사, 계정 탈취 피해자를 위한 복구 안내 DM까지 완벽 지원합니다.",
      "addBot": "Discord에 추가하기",
      "viewDocs": "기능 살펴보기",
      "tryDemo": "브라우저에서 직접 테스트",
      "stats": {
        "accuracy": "95% 이상",
        "accuracyLabel": "탐지 정확도",
        "network": "MobileNetV3",
        "networkLabel": "CNN 신경망 모델",
        "actions": "4가지 조치",
        "actionsSuffix": "가지 조치",
        "actionsLabel": "삭제 / 타임아웃 / 킥 / 밴",
        "languages": "12개 이상",
        "languagesSuffix": "개 이상 언어",
        "languagesLabel": "글로벌 다국어 지원"
      },
      "threatBadges": {
        "images": "스캠 이미지 감지 (AI)",
        "urls": "위험 URL 검사 (Safe Browsing & urlscan)",
        "files": "바이러스 검사 (MetaDefender)",
        "dm": "계정 복구 지원 DM"
      }
    },
    "features": {
      "tag": "주요 기능",
      "title": "서버 평화를 지키는 스마트 보안",
      "subtitle": "관리자가 안심하고 커뮤니티를 운영할 수 있는 완벽한 자동 보호 기능을 제공합니다.",
      "stats": {
        "accuracyLabel": "사기 이미지 탐지율",
        "languagesSuffix": "개 이상 언어",
        "languagesLabel": "네이티브 지원 언어",
        "actionsSuffix": "단계 조치",
        "actionsLabel": "맞춤형 처벌 수位",
        "speedSuffix": " ms 미만",
        "speedLabel": "실시간 추론 속도"
      },
      "items": [
        {
          "title": "실시간 이미지 첨부파일 감시",
          "description": "채팅에 업로드되는 이미지(PNG, JPG, WEBP 등)를 즉시 검사하여 위조 스크린샷을 밀리초 단위로 찾아냅니다."
        },
        {
          "title": "95% 이상의 높은 정확도",
          "description": "MobileNetV3 합성곱 신경망을 기반으로 유명인 사칭 사기와 가짜 코인 증정 이미지를 정밀하게 판별합니다."
        },
        {
          "title": "4가지 맞춤형 자동 조치",
          "description": "서버 정책에 맞춰 메시지 삭제, 타임아웃, 킥, 밴 중 원하는 처벌 수위를 자유롭게 설정할 수 있습니다."
        },
        {
          "title": "상세한 로그 채널 알림",
          "description": "탐지 즉시 지정된 관리 채널에 보낸 사람, 신뢰도, 적용된 조치를 담은 Embed 로그를 발송합니다."
        },
        {
          "title": "12개 이상 다국어 완벽 지원",
          "description": "서버 및 사용자의 언어 설정을 자동으로 감지하여 한국어, 영어, 일본어 등 다양한 언어로 안내합니다."
        },
        {
          "title": "관리자 검토 및 지속적 재학습",
          "description": "새로운 형태의 사기 이미지를 관리자가 검토 승인하여 AI 모델을 지속적으로 업그레이드할 수 있습니다."
        },
        {
          "title": "위험 URL 및 피싱 사이트 탐지",
          "description": "Google Safe Browsing 및 urlscan.io와 연동하여 채팅 내 링크를 실시간으로 확인하고 위험 사이트를 즉시 차단합니다."
        },
        {
          "title": "실행 파일 악성코드 및 바이러스 검사",
          "description": "MetaDefender Cloud의 다중 안티바이러스 엔진을 활용하여 exe, zip 등의 첨부 파일을 철저히 검사합니다."
        },
        {
          "title": "계정 탈취 피해자를 위한 자동 경고 DM",
          "description": "악성 게시글 감지 시 계정 탈취 가능성을 고려해 사용자에게 비밀번호 재설정 및 연동 앱 해제 방법을 DM으로 안내합니다."
        }
      ]
    },
    "showcase": {
      "tag": "탐지 사례",
      "title": "실제 사기 이미지 탐지 예시",
      "subtitle": "Discord 내에서 유포되는 악성 가상화폐 사기 및 출금 조작 이미지를 정확히 차단합니다.",
      "card1": {
        "title": "MrBeast 사칭 가상화폐 사기 트윗",
        "description": "유명인을 사칭하여 $5,600 보너스를 준다며 피싱 사이트로 유도하는 전형적 수법.",
        "confidence": "99.4%",
        "verdict": "사기 이미지 감지 (즉시 차단)"
      },
      "card2": {
        "title": "위조된 출금 성공 및 잔고 화면",
        "description": "$5,600.00 출금 완료 팝업과 스마트폰 화면을 합성하여 신뢰를 유도하는 수법.",
        "confidence": "98.8%",
        "verdict": "사기 이미지 감지 (즉시 차단)"
      },
      "note": "* 실제 보호 중인 서버에서 탐지 및 격리된 학습 데이터 예시입니다."
    },
    "simulator": {
      "tag": "시뮬레이션",
      "title": "동작 시뮬레이터",
      "subtitle": "사기 이미지가 감지되었을 때 봇의 동작을 직접 체험해보세요.",
      "selectLabel": "감지 시 조치 선택:",
      "actions": {
        "delete": "메시지 삭제만",
        "timeout": "타임아웃 (+ 삭제)",
        "kick": "킥 (+ 삭제)",
        "ban": "밴 (+ 삭제)"
      },
      "discordPreviewTitle": "Discord 채팅 미리보기",
      "logPreviewTitle": "관리자 로그 채널 알림",
      "detectedBadge": "사기 이미지 감지됨",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "MrBeast가 방금 $5,600을 줬어요! 확인해보세요!",
      "deletedNotice": "원본 메시지가 자동으로 삭제되었습니다",
      "warnPrefix": "사기 의심 이미지(신뢰도: 99.4%)가 감지되었습니다.",
      "actionResults": {
        "delete": "메시지가 자동으로 삭제되었습니다.",
        "timeout": "60분 동안 타임아웃되었습니다.",
        "kick": "서버에서 킥(추방)되었습니다.",
        "ban": "서버에서 차단(밴)되었습니다."
      },
      "logEmbed": {
        "title": "사기 이미지를 감지했습니다",
        "sender": "보낸 사람: @SpammerUser (123456789012345678)",
        "channel": "채널: #일반",
        "confidence": "신뢰도: 99.4%",
        "actionHeader": "적용된 조치: "
      }
    },
    "commands": {
      "tag": "명령어",
      "title": "간편한 슬래시 명령어",
      "subtitle": "Discord 기본 슬래시 명령어로 손쉽게 설정을 변경하고 확인할 수 있습니다.",
      "list": [
        {
          "name": "/settings action",
          "desc": "사기 이미지 감지 시 조치를 설정합니다 (삭제, 타임아웃, 킥, 밴).",
          "perm": "관리자 전용"
        },
        {
          "name": "/settings log-channel",
          "desc": "알림 로그를 전송할 텍스트 채널을 지정합니다.",
          "perm": "관리자 전용"
        },
        {
          "name": "/settings language",
          "desc": "봇의 표시 언어를 설정합니다 (자동 감지 또는 언어 선택).",
          "perm": "관리자 전용"
        },
        {
          "name": "/settings show",
          "desc": "현재 서버의 설정 상태를 확인합니다.",
          "perm": "관리자 전용"
        },
        {
          "name": "/check",
          "desc": "첨부된 이미지가 사기 이미지인지 수동으로 검사합니다.",
          "perm": "모든 유저"
        },
        {
          "name": "/report",
          "desc": "의심스러운 이미지를 관리자 검토 대기열에 보고합니다.",
          "perm": "관리자 전용"
        }
      ]
    },
    "languages": {
      "tag": "다국어 지원",
      "title": "12개 이상 언어 지원",
      "subtitle": "전 세계 커뮤니티가 원활하게 사용할 수 있도록 모든 메시지가 완벽히 현지화되어 있습니다.",
      "autoDetectTitle": "자동 언어 감지",
      "autoDetectDesc": "서버 및 사용자의 언어 환경에 맞게 자동으로 최적의 언어를 선택합니다."
    },
    "installation": {
      "tag": "도입 가이드",
      "title": "단 3단계로 간편 도입",
      "subtitle": "2분 만에 서버 보안 설정을 완료하세요.",
      "steps": [
        {
          "num": "01",
          "title": "봇 초대하기",
          "desc": "초대 링크를 클릭하고 적용할 Discord 서버를 선택합니다."
        },
        {
          "num": "02",
          "title": "권한 확인",
          "desc": "메시지 관리, 타임아웃, 추방/차단 권한이 정상 부여되었는지 확인합니다."
        },
        {
          "num": "03",
          "title": "/settings로 설정",
          "desc": "`/settings action`과 `/settings log-channel`로 원하는 조치를 지정합니다."
        }
      ],
      "inviteBtn": "지금 봇 초대하기"
    },
    "footer": {
      "terms": "이용약관",
      "privacy": "개인정보처리방침",
      "description": "AI 신경망 기반 Discord 사기 탐지 봇. 소중한 커뮤니티를 안전하게 지킵니다.",
      "rights": "All rights reserved.",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "LIVE DEMO",
      "title": "AI 이미지 사기 탐지 데모",
      "subtitle": "봇에서 실제로 구동되는 MobileNetV3 모델을 브라우저 내에서 직접 실행하여 실시간으로 이미지를 판별합니다. 이미지는 외부 서버로 전송되지 않습니다.",
      "dropzoneTitle": "이미지를 드래그 앤 드롭하거나 클릭하여 선택",
      "dropzoneSubtitle": "PNG, JPG, WEBP, GIF 지원 (기기 내 직접 추론)",
      "sampleTitle": "샘플 이미지로 즉시 테스트",
      "sampleScam1": "사기 이미지 샘플 1",
      "sampleScam2": "사기 이미지 샘플 2",
      "sampleNormal1": "정상 이미지 샘플 1",
      "sampleNormal2": "정상 이미지 샘플 2",
      "loadingModel": "AI 모델 로드 중...",
      "analyzing": "이미지 분석 중...",
      "resultTitle": "판별 결과",
      "statusScam": "사기 이미지 감지 (SCAM)",
      "statusSafe": "안전한 이미지 (SAFE)",
      "scamDesc": "악성 스캠 및 가짜 선물 배포 특징이 감지되었습니다. 봇 설정에 따른 자동 조치(삭제/타임아웃/Kick/Ban)가 실행됩니다.",
      "safeDesc": "사기 패턴이 감지되지 않았습니다. 안전한 정상 이미지로 허용됩니다.",
      "scamScore": "사기 확률 (신뢰도)",
      "safeScore": "안전 확률 (신뢰도)",
      "thresholdInfo": "판별 기준: 사기 확률 85% 이상 시 자동 조치 (봇 본체와 동일)",
      "inferenceTime": "추론 소요 시간",
      "modelSpecs": "추론 엔진 사양",
      "specArch": "아키텍처",
      "specArchVal": "MobileNetV3 Small (2개 클래스)",
      "specInput": "입력 해상도",
      "specInputVal": "224 × 224 px (ImageNet 정규화)",
      "specEngine": "추론 엔진",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "개인정보 보호",
      "specPrivacyVal": "100% 클라이언트 환경에서 실행되며 이미지는 외부로 전송되지 않습니다.",
      "retest": "다른 이미지 테스트",
      "backToHome": "홈으로 돌아가기"
    },
    "faq": {
      "tag": "FAQ",
      "title": "자주 묻는 질문",
      "subtitle": "Scam Detector 봇에 대해 궁금한 점을 안내해 드립니다.",
      "tryDemoBtn": "데모 페이지에서 테스트하기",
      "items": [
        {
          "q": "이 봇은 무료로 이용할 수 있나요?",
          "a": "네. 모든 기능과 보안 보호 조치를 완전 무료로 이용하실 수 있습니다."
        },
        {
          "q": "유료화나 광고를 추가할 계획이 있나요?",
          "a": "아니요. 현재 유료 플랜이나 광고 게재 계획은 전혀 없습니다. 안심하고 사용하세요."
        },
        {
          "q": "사용자 본인의 이미지로 직접 테스트할 수 있나요?",
          "a": "네. 웹사이트의 데모 페이지에서 브라우저 내 로컬 추론을 통해 외부 서버 전송 없이 안전하게 테스트하실 수 있습니다.",
          "hasDemoLink": true
        },
        {
          "q": "검출 정확도가 95% 이상으로 모호하게 표기된 이유는 무엇인가요?",
          "a": "현재 봇이 도입된 서버 수가 적어 대규모의 정확한 통계 수치를 산출하기 어렵기 때문입니다. 운영이 지속됨에 따라 정확도 지표를 지속적으로 업데이트할 예정입니다."
        },
        {
          "q": "Discord 서버 도입에 필요한 권한은 무엇인가요?",
          "a": "메시지 읽기, 메시지 관리(삭제), 멤버 타임아웃, 멤버 추방/차단 및 로그 채널 메시지 전송 권한이 필요합니다."
        },
        {
          "q": "서버에 올라온 이미지가 별도로 저장되나요?",
          "a": "아니요. 이미지는 실시간 사기 판별을 위해 메모리 상에서만 즉시 분석되며 디스크에 영구 저장되거나 외부에 공유되지 않습니다."
        }
      ]
    }
  },
  "hi": {
    "nav": {
      "features": "विशेषताएं",
      "showcase": "पहचाने गए मामले",
      "simulator": "सिम्युलेटर",
      "commands": "कमांड्स",
      "languages": "भाषाएँ",
      "install": "इंस्टॉलेशन",
      "addToDiscord": "डिस्कॉर्ड में जोड़ें",
      "demo": "डेमो",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "धोखाधड़ी वाली छवियों",
        "खतरनाक URL",
        "वायरस",
        "मैलवेयर"
      ],
      "badge": "एआई न्यूरल नेटवर्क डिस्कॉर्ड बॉट",
      "title": "अपने डिस्कॉर्ड सर्वर को स्कैम इमेज से सुरक्षित रखें",
      "subtitle": "व्यापक बहु-स्तरीय सुरक्षा: एआई स्कैम छवि पहचान, दुर्भावनापूर्ण यूआरएल स्कैनिंग, निष्पादन योग्य मैलवेयर जांच और स्वचालित खाता पुनर्प्राप्ति अलर्ट।",
      "addBot": "डिस्कॉर्ड में जोड़ें",
      "viewDocs": "सुविधाएं देखें",
      "tryDemo": "ब्राउज़र डेमो आज़माएं",
      "stats": {
        "accuracy": "95%+",
        "accuracyLabel": "पहचान सटीकता",
        "network": "MobileNetV3",
        "networkLabel": "सीएनएन न्यूरल नेटवर्क",
        "actions": "4 एक्शन",
        "actionsSuffix": " एक्शन",
        "actionsLabel": "हटाना / टाइमआउट / किक / बैन",
        "languages": "12+ भाषाएं",
        "languagesSuffix": "+ भाषाएं",
        "languagesLabel": "बहुभाषी समर्थन"
      },
      "threatBadges": {
        "images": "स्कैम छवियां (AI)",
        "urls": "खतरनाक URL (Safe Browsing & urlscan)",
        "files": "मैलवेयर जांच (MetaDefender)",
        "dm": "पुनर्प्राप्ति DM"
      }
    },
    "features": {
      "tag": "विशेषताएं",
      "title": "आपके सर्वर की सुरक्षा के लिए उन्नत तकनीक",
      "subtitle": "समुदाय को धोखाधड़ी से बचाने के लिए स्वचालित और विश्वसनीय सुरक्षा।",
      "stats": {
        "accuracyLabel": "स्कैम पहचान दर",
        "languagesSuffix": "+ भाषाएं",
        "languagesLabel": "समर्थित मूल भाषाएँ",
        "actionsSuffix": " स्तर",
        "actionsLabel": "लचीली कार्रवाइयां",
        "speedSuffix": " ms से कम",
        "speedLabel": "रीयल-टाइम अनुमान गति"
      },
      "items": [
        {
          "title": "रीयल-टाइम इमेज स्कैनिंग",
          "description": "चैट में साझा की गई सभी छवियों (PNG, JPG, WEBP) को मिलीसेकंड में स्कैन करता है।"
        },
        {
          "title": "95% से अधिक सटीकता",
          "description": "MobileNetV3 द्वारा प्रशिक्षित जो फर्जी क्रिप्टोकरेंसी उपहारों को तुरंत पकड़ता है।"
        },
        {
          "title": "4 विन्यास योग्य कार्रवाइयां",
          "description": "अपनी पसंद अनुसार चुनें: केवल हटाएं, टाइमआउट दें, किक करें या सीधे बैन करें।"
        },
        {
          "title": "विस्तृत लॉग चैनल",
          "description": "उपयोगकर्ता, विश्वास स्कोर और की गई कार्रवाई के साथ मॉडरेटर को तुरंत सूचना देता है।"
        },
        {
          "title": "12 से अधिक भाषाएं",
          "description": "सर्वर और उपयोगकर्ता की भाषा के अनुसार स्वचालित अनुकूलन।"
        },
        {
          "title": "समीक्षा और निरंतर सीखना",
          "description": "मॉडरेटर नए स्कैम पैटर्न को दोबारा प्रशिक्षित करने के लिए स्वीकृत कर सकते हैं।"
        },
        {
          "title": "दुर्भावनापूर्ण URL और फ़िशिंग पहचान",
          "description": "Google Safe Browsing और urlscan.io के माध्यम से लिंक की वास्तविक समय में पुष्टि करके फ़िशिंग साइटों को तुरंत ब्लॉक करता है।"
        },
        {
          "title": "मैलवेयर और वायरस फ़ाइल जांच",
          "description": "MetaDefender Cloud के माध्यम से निष्पादन योग्य फ़ाइलों (exe, zip आदि) को कई एंटीवायरस इंजनों से स्कैन करता है।"
        },
        {
          "title": "हैक किए गए खातों के लिए स्वचालित DM अलर्ट",
          "description": "पासवर्ड रीसेट करने और संदिग्ध ऐप्स को हटाने के लिए प्रभावित उपयोगकर्ताओं को चरण-दर-चरण सहायता DM भेजता है।"
        }
      ]
    },
    "showcase": {
      "tag": "स्कैम के वास्तविक उदाहरण",
      "title": "पहचाने गए स्कैम इमेज",
      "subtitle": "फर्जी क्रिप्टो उपहार और झूठे निकासी स्क्रीनशॉट को तुरंत ब्लॉक करता है।",
      "card1": {
        "title": "फर्जी MrBeast क्रिप्टो स्कैम ट्वीट",
        "description": "प्रसिद्ध हस्तियों की नकल कर $5,600 देने का झांसा देकर धोखाधड़ी वाली वेबसाइटों पर ले जाना।",
        "confidence": "99.4%",
        "verdict": "स्कैम इमेज ब्लॉक की गई"
      },
      "card2": {
        "title": "झूठा निकासी सफल स्क्रीनशॉट",
        "description": "विश्वास जीतने के लिए $5,600 की झूठी निकासी दिखाना।",
        "confidence": "98.8%",
        "verdict": "स्कैम इमेज ब्लॉक की गई"
      },
      "note": "* यह वास्तविक सर्वर से पकड़ी गई छवियों के उदाहरण हैं।"
    },
    "simulator": {
      "tag": "सिमुलेशन",
      "title": "कार्रवाई सिम्युलेटर",
      "subtitle": "देखें कि स्कैम इमेज मिलने पर बॉट कैसे प्रतिक्रिया देता है।",
      "selectLabel": "कार्रवाई चुनें:",
      "actions": {
        "delete": "केवल हटाएं",
        "timeout": "टाइमआउट (+ हटाएं)",
        "kick": "किक (+ हटाएं)",
        "ban": "बैन (+ हटाएं)"
      },
      "discordPreviewTitle": "डिस्कॉर्ड चैट पूर्वावलोकन",
      "logPreviewTitle": "मॉडरेटर लॉग चैनल",
      "detectedBadge": "स्कैम पकड़ा गया",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "MrBeast ने अभी $5,600 बांटे हैं! यहां देखें!",
      "deletedNotice": "मूल संदेश स्वचालित रूप से हटा दिया गया",
      "warnPrefix": "संदिग्ध स्कैम इमेज मिली (सटीकता: 99.4%)।",
      "actionResults": {
        "delete": "संदेश तुरंत हटा दिया गया।",
        "timeout": "उपयोगकर्ता को 60 मिनट का टाइमआउट दिया गया।",
        "kick": "सर्वर से किक कर दिया गया।",
        "ban": "सर्वर से स्थायी रूप से बैन किया गया।"
      },
      "logEmbed": {
        "title": "स्कैम इमेज पकड़ी गई",
        "sender": "भेजने वाला: @SpammerUser (123456789012345678)",
        "channel": "चैनल: #general",
        "confidence": "सटीकता: 99.4%",
        "actionHeader": "की गई कार्रवाई: "
      }
    },
    "commands": {
      "tag": "कमांड्स",
      "title": "सरल स्लैश कमांड्स",
      "subtitle": "डिस्कॉर्ड स्लैश कमांड्स से आसानी से बॉट को कॉन्फ़िगर करें।",
      "list": [
        {
          "name": "/settings action",
          "desc": "स्कैम इमेज मिलने पर की जाने वाली कार्रवाई सेट करें।",
          "perm": "केवल एडमिन"
        },
        {
          "name": "/settings log-channel",
          "desc": "अलर्ट लॉग्स के लिए चैनल सेट करें।",
          "perm": "केवल एडमिन"
        },
        {
          "name": "/settings language",
          "desc": "बॉट की भाषा सेट करें।",
          "perm": "केवल एडमिन"
        },
        {
          "name": "/settings show",
          "desc": "वर्तमान सर्वर सेटिंग्स देखें।",
          "perm": "केवल एडमिन"
        },
        {
          "name": "/check",
          "desc": "संलग्न इमेज की जांच करें।",
          "perm": "सभी उपयोगकर्ता"
        },
        {
          "name": "/report",
          "desc": "समीक्षा के लिए संदिग्ध इमेज सबमिट करें।",
          "perm": "केवल एडमिन"
        }
      ]
    },
    "languages": {
      "tag": "बहुभाषी",
      "title": "12+ भाषाओं का समर्थन",
      "subtitle": "दुनिया भर के समुदायों के लिए स्थानीयकृत संदेश और चेतावनियां।",
      "autoDetectTitle": "स्वचालित भाषा पहचान",
      "autoDetectDesc": "सर्वर और यूजर सेटिंग्स के अनुसार स्वचालित रूप से चुनी जाती है।"
    },
    "installation": {
      "tag": "इंस्टॉलेशन",
      "title": "3 सरल चरणों में सेटअप करें",
      "subtitle": "2 मिनट से भी कम समय में सुरक्षा शुरू करें।",
      "steps": [
        {
          "num": "01",
          "title": "बॉट को आमंत्रित करें",
          "desc": "लिंक पर क्लिक करें और अपने सर्वर में बॉट जोड़ें।"
        },
        {
          "num": "02",
          "title": "अनुमतियां जांचें",
          "desc": "सुनिश्चित करें कि संदेश हटाने और मॉडरेशन की अनुमति दी गई है।"
        },
        {
          "num": "03",
          "title": "/settings से सेट करें",
          "desc": "`/settings action` और `/settings log-channel` सेट करें।"
        }
      ],
      "inviteBtn": "अभी बॉट जोड़ें"
    },
    "footer": {
      "terms": "सेवा की शर्तें",
      "privacy": "गोपनीयता नीति",
      "description": "एआई न्यूरल नेटवर्क डिस्कॉर्ड स्कैम डिटेक्टर बॉट। आपके समुदाय की सुरक्षा।",
      "rights": "सर्वाधिकार सुरक्षित।",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "लाइव डेमो",
      "title": "AI छवि धोखाधड़ी पहचान डेमो",
      "subtitle": "वास्तविक MobileNetV3 मॉडल को सीधे अपने ब्राउज़र में चलाकर वास्तविक समय में छवियों का विश्लेषण करें। चित्र कभी आपके उपकरण से बाहर नहीं जाते।",
      "dropzoneTitle": "छवि को यहाँ खींचें और छोड़ें, या चयन करने के लिए क्लिक करें",
      "dropzoneSubtitle": "PNG, JPG, WEBP, GIF समर्थित (स्थानीय रूप से प्रसंस्कृत)",
      "sampleTitle": "नमूना छवियों के साथ त्वरित परीक्षण",
      "sampleScam1": "धोखाधड़ी नमूना 1",
      "sampleScam2": "धोखाधड़ी नमूना 2",
      "sampleNormal1": "सुरक्षित नमूना 1",
      "sampleNormal2": "सुरक्षित नमूना 2",
      "loadingModel": "AI मॉडल लोड हो रहा है...",
      "analyzing": "छवि का विश्लेषण जारी है...",
      "resultTitle": "पहचान परिणाम",
      "statusScam": "धोखाधड़ी का पता चला (SCAM)",
      "statusSafe": "सुरक्षित छवि (SAFE)",
      "scamDesc": "धोखाधड़ी की अत्यधिक संभावना है। बॉट कॉन्फ़िगर की गई कार्रवाई करेगा।",
      "safeDesc": "कोई धोखाधड़ी नहीं पाई गई। छवि सुरक्षित है।",
      "scamScore": "धोखाधड़ी स्कोर (विश्वास)",
      "safeScore": "सुरक्षित स्कोर (विश्वास)",
      "thresholdInfo": "मापदंड: 85%+ धोखाधड़ी विश्वास पर स्वतः कार्रवाई",
      "inferenceTime": "अनुमान समय",
      "modelSpecs": "मॉडल विनिर्देश",
      "specArch": "संरचना",
      "specArchVal": "MobileNetV3 Small",
      "specInput": "इनपुट रिज़ॉल्यूशन",
      "specInputVal": "224 × 224 px",
      "specEngine": "अनुमान इंजन",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "गोपनीयता सुरक्षा",
      "specPrivacyVal": "100% क्लाइंट-साइड। छवियां कभी अपलोड नहीं की जाती हैं।",
      "retest": "दूसरी छवि जांचें",
      "backToHome": "होम पर वापस जाएं"
    },
    "faq": {
      "tag": "FAQ",
      "title": "अक्सर पूछे जाने वाले प्रश्न",
      "subtitle": "Scam Detector बॉट के बारे में सामान्य प्रश्नों के उत्तर।",
      "tryDemoBtn": "डेमो पेज पर छवि जांचें",
      "items": [
        {
          "q": "क्या यह बॉट पूरी तरह से मुफ़्त है?",
          "a": "हाँ। सभी सुरक्षा सुविधाएं पूरी तरह से मुफ़्त में उपलब्ध हैं।"
        },
        {
          "q": "क्या सशुल्क संस्करण या विज्ञापन जोड़ने की कोई योजना है?",
          "a": "नहीं। वर्तमान में कोई सशुल्क योजना या विज्ञापन जोड़ने की योजना नहीं है।"
        },
        {
          "q": "क्या मैं अपनी छवियों के साथ परीक्षण कर सकता हूँ?",
          "a": "हाँ। आप हमारे लाइव डेमो पेज पर ब्राउज़र में स्थानीय रूप से छवियों का परीक्षण कर सकते हैं।",
          "hasDemoLink": true
        },
        {
          "q": "पहचान सटीकता 95%+ के रूप में क्यों दी गई है?",
          "a": "क्योंकि वर्तमान में सक्रिय सर्वरों की संख्या कम है, जिससे सटीक आँकड़े निकालना संभव नहीं है।"
        },
        {
          "q": "बॉट को कौन सी अनुमतियाँ चाहिए?",
          "a": "संदेश पढ़ने, हटाने, सदस्यों को टाइमआउट/किक/बैन करने और लॉग चैनल में संदेश भेजने की अनुमति चाहिए।"
        },
        {
          "q": "क्या जांची गई छवियां सर्वर पर संग्रहीत की जाती हैं?",
          "a": "नहीं। छवियां केवल वास्तविक समय में विश्लेषण की जाती हैं और कभी संग्रहीत नहीं की जाती हैं।"
        }
      ]
    }
  },
  "bn": {
    "nav": {
      "features": "বৈশিষ্ট্যসমূহ",
      "showcase": "শনাক্তকৃত ঘটনা",
      "simulator": "সিমুলেটর",
      "commands": "কমান্ড",
      "languages": "ভাষাসমূহ",
      "install": "ইনস্টলেশন",
      "addToDiscord": "ডিসকর্ড-এ যুক্ত করুন",
      "demo": "ডেমো",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "প্রতারণামূলক ছবি",
        "বিপজ্জনক URL",
        "ভাইরাস",
        "ম্যালওয়্যার"
      ],
      "badge": "এআই নিউরাল নেটওয়ার্ক চালিত ডিসকর্ড বট",
      "title": "স্ক্যাম ইমেজ থেকে আপনার ডিসকর্ড সার্ভার সুরক্ষিত রাখুন",
      "subtitle": "ব্যাপক বহু-স্তরীয় সুরক্ষা: এআই স্ক্যাম ছবি সনাক্তকরণ, ক্ষতিকারক ইউআরএল স্ক্যানিং, ম্যালওয়্যার ফাইল পরিদর্শন এবং স্বয়ংক্রিয় অ্যাকাউন্ট পুনরুদ্ধার সতর্কতা।",
      "addBot": "ডিসকর্ড-এ যুক্ত করুন",
      "viewDocs": "ফিচার দেখুন",
      "tryDemo": "ব্রাউজারে পরীক্ষা করুন",
      "stats": {
        "accuracy": "৯৫%+",
        "accuracyLabel": "শনাক্তকরণ নির্ভুলতা",
        "network": "MobileNetV3",
        "networkLabel": "সিএনএন নিউরাল নেটওয়ার্ক",
        "actions": "৪টি ব্যবস্থা",
        "actionsSuffix": "টি ব্যবস্থা",
        "actionsLabel": "ডিলিট / টাইমআউট / কিক / ব্যান",
        "languages": "১২+ ভাষা",
        "languagesSuffix": "+ ভাষা",
        "languagesLabel": "বহুভাষিক সমর্থন"
      },
      "threatBadges": {
        "images": "স্ক্যাম ছবি (AI)",
        "urls": "ক্ষতিকারক URL (Safe Browsing & urlscan)",
        "files": "ম্যালওয়্যার স্ক্যান (MetaDefender)",
        "dm": "অ্যাকাউন্ট পুনরুদ্ধার DM"
      }
    },
    "features": {
      "tag": "বৈশিষ্ট্যসমূহ",
      "title": "কমিউনিটির সুরক্ষায় উন্নত প্রযুক্তি",
      "subtitle": "সার্ভার অ্যাডমিনদের জন্য সম্পূর্ণ স্বয়ংক্রিয় নিরাপত্তা ব্যবস্থা।",
      "stats": {
        "accuracyLabel": "স্ক্যাম শনাক্তকরণ হার",
        "languagesSuffix": "+ ভাষা",
        "languagesLabel": "সমর্থিত মাতৃভাষা",
        "actionsSuffix": "টি স্তর",
        "actionsLabel": "নমনীয় শাস্তিমূলক ব্যবস্থা",
        "speedSuffix": " ms এর কম",
        "speedLabel": "রিয়েল-টাইম ইনফারেন্স স্পিড"
      },
      "items": [
        {
          "title": "রিয়েল-টাইম ইমেজ স্ক্যানিং",
          "description": "চ্যাটে শেয়ার করা সব ছবি (PNG, JPG, WEBP) মিলিসেকেন্ডে স্ক্যান করে প্রতারণা রোধ করে।"
        },
        {
          "title": "৯৫% এর বেশি নির্ভুলতা",
          "description": "MobileNetV3 মডেলের মাধ্যমে ভুয়া ক্রিপ্টো গিভওয়ে নিখুঁতভাবে চিহ্নিত করে।"
        },
        {
          "title": "৪টি কাস্টমাইজযোগ্য শাস্তি",
          "description": "শুধু ডিলিট, টাইমআউট (+ ডিলিট), কিক (+ ডিলিট) বা ব্যান (+ ডিলিট) বেছে নিন।"
        },
        {
          "title": "বিস্তারিত লগ চ্যানেল",
          "description": "প্রেরক, কনফিডেন্স স্কোর ও গৃহীত পদক্ষেপ সহ অ্যাডমিন চ্যানেলে তাৎক্ষণিক নোটিফিকেশন পাঠায়।"
        },
        {
          "title": "১২টির বেশি ভাষার সমর্থন",
          "description": "সার্ভার ও ব্যবহারকারীর ভাষা অনুযায়ী স্বয়ংক্রিয়ভাবে সমন্বয় করে।"
        },
        {
          "title": "পর্যালোচনা ও পুনঃপ্রশিক্ষণ",
          "description": "নতুন প্রতারণার ছবি পর্যালোচনা করে মডেলটিকে আরও শক্তিশালী করা যায়।"
        },
        {
          "title": "ক্ষতিকারক ইউআরএল এবং ফিশিং সনাক্তকরণ",
          "description": "Google Safe Browsing এবং urlscan.io-এর মাধ্যমে রিয়েল-টাইমে লিংক যাচাই করে ফিশিং সাইট দ্রুত ব্লক করে।"
        },
        {
          "title": "ম্যালওয়্যার এবং ভাইরাস ফাইল পরিদর্শন",
          "description": "MetaDefender Cloud ব্যবহার করে একাধিক অ্যান্টিভাইরাস ইঞ্জিনের মাধ্যমে এক্সিকিউটেবল ফাইল স্ক্যান করে।"
        },
        {
          "title": "হ্যাক হওয়া অ্যাকাউন্টের জন্য স্বয়ংক্রিয় DM সতর্কতা",
          "description": "পাসওয়ার্ড রিসেট এবং সন্দেহজনক অ্যাপ বাতিলের নির্দেশাবলী সহ আক্রান্ত ব্যবহারকারীকে ব্যক্তিগত DM পাঠায়।"
        }
      ]
    },
    "showcase": {
      "tag": "শনাক্তকৃত ঘটনা",
      "title": "বাস্তব স্ক্যাম ইমেজের উদাহরণ",
      "subtitle": "ভুয়া ক্রিপ্টোকারেন্সি এবং নকল উইথড্রয়াল স্ক্রিনশট তাৎক্ষণিক প্রতিহত করে।",
      "card1": {
        "title": "ভুয়া MrBeast ক্রিপ্টো টুইট",
        "description": "সেলিব্রিটির পরিচয় নকল করে $5,600 বোনাসের প্রলোভন দেখানো প্রতারণা।",
        "confidence": "99.4%",
        "verdict": "স্ক্যাম ইমেজ ব্লক করা হয়েছে"
      },
      "card2": {
        "title": "নকল উইথড্রয়াল স্ক্রিনশট",
        "description": "$5,600 উত্তোলনের মিথ্যা পপ-আপ দেখিয়ে সদস্যদের বিভ্রান্ত করার অপচেষ্টা।",
        "confidence": "98.8%",
        "verdict": "স্ক্যাম ইমেজ ব্লক করা হয়েছে"
      },
      "note": "* সার্ভার থেকে সরাসরি আটকানো নমুনার উদাহরণ।"
    },
    "simulator": {
      "tag": "সিমুলেশন",
      "title": "অ্যাকশন সিমুলেটর",
      "subtitle": "স্ক্যাম ইমেজ শনাক্ত হলে বটের প্রতিক্রিয়া কেমন হয় তা পরীক্ষা করুন।",
      "selectLabel": "শনাক্তকরণের ব্যবস্থা নির্বাচন করুন:",
      "actions": {
        "delete": "শুধু ডিলিট",
        "timeout": "টাইমআউট (+ ডিলিট)",
        "kick": "কিক (+ ডিলিট)",
        "ban": "ব্যান (+ ডিলিট)"
      },
      "discordPreviewTitle": "ডিসকর্ড চ্যাট প্রিভিউ",
      "logPreviewTitle": "মডারেশন লগ চ্যানেল",
      "detectedBadge": "স্ক্যাম শনাক্ত হয়েছে",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "MrBeast এইমাত্র $5,600 উপহার দিয়েছে! দেখে নিন!",
      "deletedNotice": "মূল বার্তাটি স্বয়ংক্রিয়ভাবে মুছে ফেলা হয়েছে",
      "warnPrefix": "সন্দেহজনক প্রতারণামূলক ছবি শনাক্ত হয়েছে (কনফিডেন্স: ৯৯.৪%)।",
      "actionResults": {
        "delete": "বার্তাটি স্বয়ংক্রিয়ভাবে ডিলিট করা হয়েছে।",
        "timeout": "৬০ মিনিটের জন্য টাইমআউট করা হয়েছে।",
        "kick": "সার্ভার থেকে কিক করা হয়েছে।",
        "ban": "সার্ভার থেকে ব্যান করা হয়েছে।"
      },
      "logEmbed": {
        "title": "স্ক্যাম ইমেজ শনাক্ত হয়েছে",
        "sender": "প্রেরক: @SpammerUser (123456789012345678)",
        "channel": "চ্যানেল: #general",
        "confidence": "কনফিডেন্স: ৯৯.৪%",
        "actionHeader": "গৃহীত ব্যবস্থা: "
      }
    },
    "commands": {
      "tag": "কমান্ডসমূহ",
      "title": "সহজ স্ল্যাশ কমান্ড",
      "subtitle": "ডিসকর্ডের স্ল্যাশ কমান্ডের মাধ্যমে সহজে বট নিয়ন্ত্রণ করুন।",
      "list": [
        {
          "name": "/settings action",
          "desc": "স্ক্যাম ছবি শনাক্ত হলে কি ব্যবস্থা নেওয়া হবে তা ঠিক করুন।",
          "perm": "শুধুমাত্র অ্যাডমিন"
        },
        {
          "name": "/settings log-channel",
          "desc": "লগ নোটিফিকেশনের জন্য চ্যানেল নির্বাচন করুন।",
          "perm": "শুধুমাত্র অ্যাডমিন"
        },
        {
          "name": "/settings language",
          "desc": "বটের ভাষা নির্ধারণ করুন।",
          "perm": "শুধুমাত্র অ্যাডমিন"
        },
        {
          "name": "/settings show",
          "desc": "বর্তমান সার্ভার কনফিগারেশন দেখুন।",
          "perm": "শুধুমাত্র অ্যাডমিন"
        },
        {
          "name": "/check",
          "desc": "ছবিতে প্রতারণা আছে কিনা তা পরীক্ষা করুন।",
          "perm": "সকল ব্যবহারকারী"
        },
        {
          "name": "/report",
          "desc": "সন্দেহজনক ছবি পর্যালোচনার জন্য জমা দিন।",
          "perm": "শুধুমাত্র অ্যাডমিন"
        }
      ]
    },
    "languages": {
      "tag": "বহুভাষিক",
      "title": "১২টিরও বেশি ভাষার সমর্থন",
      "subtitle": "বিশ্বব্যাপী বিভিন্ন সম্প্রদায়ের জন্য সম্পূর্ণভাবে স্থানীয়কৃত।",
      "autoDetectTitle": "স্বয়ংক্রিয় ভাষা শনাক্তকরণ",
      "autoDetectDesc": "সার্ভার সেটিংস অনুযায়ী উপযুক্ত ভাষা স্বয়ংক্রিয়ভাবে বেছে নেয়।"
    },
    "installation": {
      "tag": "ইনস্টলেশন",
      "title": "সহজ ৩ ধাপে সেটআপ",
      "subtitle": "২ মিনিটের মধ্যে সার্ভারের সুরক্ষা নিশ্চিত করুন।",
      "steps": [
        {
          "num": "01",
          "title": "বট ইনভাইট করুন",
          "desc": "ইনভাইট লিঙ্কে ক্লিক করে আপনার সার্ভারে বট যুক্ত করুন।"
        },
        {
          "num": "02",
          "title": "পারমিশন নিশ্চিত করুন",
          "desc": "মেসেজ ডিলিট ও সদস্য মডারেশনের অধিকার দিন।"
        },
        {
          "num": "03",
          "title": "/settings দিয়ে সাজান",
          "desc": "`/settings action` ও `/settings log-channel` সেট করুন।"
        }
      ],
      "inviteBtn": "এখনই বট যুক্ত করুন"
    },
    "footer": {
      "terms": "ব্যবহারের শর্তাবলী",
      "privacy": "গোপনীয়তা নীতি",
      "description": "এআই নিউরাল নেটওয়ার্ক ডিসকর্ড স্ক্যাম ডিটেক্টর বট। আপনার কমিউনিটির রক্ষক।",
      "rights": "সর্বস্বত্ব সংরক্ষিত।",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "লাইভ ডেমো",
      "title": "AI ছবি স্ক্যাম সনাক্তকরণ ডেমো",
      "subtitle": "সরাসরি ব্রাউজারে আসল MobileNetV3 মডেল চালিয়ে রিয়েল-টাইমে ছবি বিশ্লেষণ করুন। ছবি আপনার ডিভাইস ত্যাগ করে না।",
      "dropzoneTitle": "ছবি এখানে টেনে আনুন বা নির্বাচন করতে ক্লিক করুন",
      "dropzoneSubtitle": "PNG, JPG, WEBP, GIF সমর্থিত (স্থানীয়ভাবে প্রক্রিয়াকৃত)",
      "sampleTitle": "নমুনা ছবি দিয়ে দ্রুত পরীক্ষা",
      "sampleScam1": "স্ক্যাম নমুনা ১",
      "sampleScam2": "স্ক্যাম নমুনা ২",
      "sampleNormal1": "নিরাপদ নমুনা ১",
      "sampleNormal2": "নিরাপদ নমুনা ২",
      "loadingModel": "AI মডেল লোড হচ্ছে...",
      "analyzing": "ছবি বিশ্লেষণ করা হচ্ছে...",
      "resultTitle": "ফলাফল",
      "statusScam": "স্ক্যাম সনাক্ত হয়েছে (SCAM)",
      "statusSafe": "নিরাপদ ছবি (SAFE)",
      "scamDesc": "প্রতারণার উচ্চ সম্ভাবনা রয়েছে। বট স্বয়ংক্রিয় পদক্ষেপ গ্রহণ করবে।",
      "safeDesc": "কোনো স্ক্যাম বৈশিষ্ট্য পাওয়া যায়নি। ছবিটি নিরাপদ।",
      "scamScore": "স্ক্যাম স্কোর (নির্ভরযোগ্যতা)",
      "safeScore": "নিরাপদ স্কোর (নির্ভরযোগ্যতা)",
      "thresholdInfo": "মাপকাঠি: ৮৫%+ স্ক্যাম স্কোরে স্বয়ংক্রিয় পদক্ষেপ",
      "inferenceTime": "অনুমান সময়",
      "modelSpecs": "মডেল বৈশিষ্ট্য",
      "specArch": "আর্কিটেকচার",
      "specArchVal": "MobileNetV3 Small",
      "specInput": "ইনপুট রেজোলিউশন",
      "specInputVal": "২২৪ × ২২৪ px",
      "specEngine": "ইঞ্জিন",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "গোপনীয়তা",
      "specPrivacyVal": "সম্পূর্ণ ক্লায়েন্ট সাইড। ছবি আপলোড হয় না।",
      "retest": "অন্য ছবি পরীক্ষা করুন",
      "backToHome": "হোমে ফিরে যান"
    },
    "faq": {
      "tag": "FAQ",
      "title": "সাধারণ জিজ্ঞাসা (FAQ)",
      "subtitle": "Scam Detector বট সম্পর্কিত সাধারণ প্রশ্নের উত্তর।",
      "tryDemoBtn": "ডেমো পেজে পরীক্ষা করুন",
      "items": [
        {
          "q": "এই বটটি কি সম্পূর্ণ বিনামূল্যে ব্যবহার করা যায়?",
          "a": "হ্যাঁ। সমস্ত নিরাপত্তা ফিচার সম্পূর্ণ বিনামূল্যে ব্যবহারযোগ্য।"
        },
        {
          "q": "ভবিষ্যতে কোনো পেইড সংস্করণ বা বিজ্ঞাপন যুক্ত করার পরিকল্পনা আছে কি?",
          "a": "না। বর্তমানে কোনো পেইড প্ল্যান বা বিজ্ঞাপন যুক্ত করার পরিকল্পনা নেই।"
        },
        {
          "q": "আমি কি আমার নিজস্ব ছবি দিয়ে পরীক্ষা করতে পারি?",
          "a": "হ্যাঁ। আমাদের ডেমো পেজে ব্রাউজারের মাধ্যমে ছবি আপলোড না করেই স্থানীয়ভাবে পরীক্ষা করতে পারবেন।",
          "hasDemoLink": true
        },
        {
          "q": "সনাক্তকরণ নির্ভুলতা ৯৫%+ হিসাবে অস্পষ্ট কেন?",
          "a": "কারণ বর্তমানে ইনস্টল করা সার্ভারের সংখ্যা কম, তাই সুনির্দিষ্ট পরিসংখ্যান নির্ধারণ করা কঠিন।"
        },
        {
          "q": "বটটির ডিসকর্ড সার্ভারে কী কী পারমিশন প্রয়োজন?",
          "a": "মেসেজ পড়া, ডিলিট করা, টাইমআউট/কিক/ব্যান করা এবং লগ চ্যানেলে মেসেজ পাঠানোর পারমিশন প্রয়োজন।"
        },
        {
          "q": "স্ক্যান করা ছবিগুলো কি সার্ভারে সংরক্ষণ করা হয়?",
          "a": "না। ছবিগুলো শুধুমাত্র রিয়েল-টাইমে মেমরিতে বিশ্লেষণ করা হয় এবং কখনো সেভ করা হয় না।"
        }
      ]
    }
  },
  "ar": {
    "nav": {
      "features": "المميزات",
      "showcase": "حالات الكشف",
      "simulator": "المحاكي",
      "commands": "الأوامر",
      "languages": "اللغات",
      "install": "طريقة التثبيت",
      "addToDiscord": "إضافة إلى ديسكورد",
      "demo": "تجربة حية",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "الصور الاحتيالية",
        "الروابط الخطيرة",
        "الفيروسات",
        "البرمجيات الخبيثة"
      ],
      "badge": "بوت ديسكورد مدعوم بشبكة عصبية بالذكاء الاصطناعي",
      "title": "احمِ سيرفر ديسكورد الخاص بك من الصور الاحتيالية",
      "subtitle": "حماية شاملة متعددة الطبقات: كشف الصور الاحتيالية بالذكاء الاصطناعي، وفحص الروابط الخبيثة، واختبار الملفات التنفيذية ضد الفيروسات، وتنبيهات استعادة الحساب المخترق تلقائياً.",
      "addBot": "إضافة البوت إلى ديسكورد",
      "viewDocs": "استعراض المميزات",
      "tryDemo": "جرب الفحص عبر المتصفح",
      "stats": {
        "accuracy": "أكثر من 95%",
        "accuracyLabel": "دقة الكشف",
        "network": "MobileNetV3",
        "networkLabel": "شبكة عصبية تلافيفية CNN",
        "actions": "4 إجراءات",
        "actionsSuffix": " إجراءات",
        "actionsLabel": "حذف / حظر مؤقت / طرد / حظر نهائي",
        "languages": "12+ لغة",
        "languagesSuffix": "+ لغة",
        "languagesLabel": "دعم متعدد اللغات"
      },
      "threatBadges": {
        "images": "صور احتيالية (AI)",
        "urls": "روابط خبيثة (Safe Browsing & urlscan)",
        "files": "فحص الفيروسات (MetaDefender)",
        "dm": "رسائل استعادة الحساب"
      }
    },
    "features": {
      "tag": "المميزات",
      "title": "حماية متقدمة لاستقرار مجتمعك",
      "subtitle": "حماية آلية متطورة تمنح مشرفي السيرفرات راحة البال التامة.",
      "stats": {
        "accuracyLabel": "معدل كشف الاحتيال",
        "languagesSuffix": "+ لغة",
        "languagesLabel": "اللغات المدعومة أصلياً",
        "actionsSuffix": " مستويات",
        "actionsLabel": "إجراءات عقابية مرنة",
        "speedSuffix": " مللي ثانية",
        "speedLabel": "سرعة الاستدلال الفوري"
      },
      "items": [
        {
          "title": "فحص فوري لمرفقات الصور",
          "description": "مراقبة فورية للصور المنشورة (PNG, JPG, WEBP) وكشف التزوير في أجزاء من الثانية."
        },
        {
          "title": "دقة فائقة تفوق 95%",
          "description": "نموذج MobileNetV3 مدرب خصيصاً لرصد احتيال العملات المشفرة وتزييف حسابات المشاهير."
        },
        {
          "title": "4 إجراءات عقابية مخصصة",
          "description": "اختر الإجراء المناسب: حذف فقط، حظر مؤقت (+ حذف)، طرد (+ حذف)، أو حظر نهائي (+ حذف)."
        },
        {
          "title": "قناة سجلات وتنبيهات مفصلة",
          "description": "إرسال تنبيهات فورية للمشرفين تتضمن اسم المرسل، نسبة الثقة، والإجراء المتخذ في شكل Embed."
        },
        {
          "title": "دعم أصيل لأكثر من 12 لغة",
          "description": "يتعرف تلقائياً على لغة السيرفر والمستخدم لتقديم تجربة ملائمة تماماً."
        },
        {
          "title": "مراجعة بشرية وإعادة تدريب مستمر",
          "description": "إمكانية مراجعة الصور المشبوهة وتحديث النموذج لمواجهة أساليب الاحتيال الجديدة."
        },
        {
          "title": "كشف الروابط الخبيثة والتصيد الاحتيالي",
          "description": "يتحقق من الروابط فورياً عبر Google Safe Browsing و urlscan.io لحظر المواقع الاحتيالية على الفور."
        },
        {
          "title": "فحص البرمجيات الخبيثة والفيروسات في الملفات التنفيذية",
          "description": "يفحص الملفات التنفيذية والمضغوطة (exe, zip وغيرها) عبر محركات حماية متعددة بواسطة MetaDefender Cloud."
        },
        {
          "title": "رسائل تنبيه خاصة لاستعادة الحسابات المخترقة",
          "description": "يرسل رسالة مباشرة للمستخدمين المخترقين تتضمن إرشادات واضحة لإعادة تعيين كلمة المرور وإلغاء التطبيقات المشبوهة."
        }
      ]
    },
    "showcase": {
      "tag": "حالات الكشف",
      "title": "أمثلة واقعية لصور الاحتيال المرصودة",
      "subtitle": "اعتراض فوري لمسابقات العملات المشفرة الوهمية ولقطات السحب المزيفة.",
      "card1": {
        "title": "تغريدة احتيالية منسوبة لـ MrBeast",
        "description": "انتحال شخصية المشاهير للترويج لمكافآت $5,600 وهمية عبر مواقع تصيد.",
        "confidence": "99.4%",
        "verdict": "تم كشف صورة احتيال وحظرها"
      },
      "card2": {
        "title": "إشعار سحب أموال مزور",
        "description": "تزييف شاشات سحب بقيمة $5,600 لإيهام الأعضاء بمصداقية المنصة.",
        "confidence": "98.8%",
        "verdict": "تم كشف صورة احتيال وحظرها"
      },
      "note": "* أمثلة واقعية تم رصدها واحتجازها من سيرفرات نشطة."
    },
    "simulator": {
      "tag": "المحاكاة",
      "title": "محاكي الإجراءات",
      "subtitle": "شاهد كيف يتصرف البوت عند اكتشاف صورة احتيال. بدّل بين الإجراءات أدناه.",
      "selectLabel": "اختر الإجراء عند الكشف:",
      "actions": {
        "delete": "حذف الرسالة فقط",
        "timeout": "حظر مؤقت (+ حذف)",
        "kick": "طرد (+ حذف)",
        "ban": "حظر نهائي (+ حذف)"
      },
      "discordPreviewTitle": "معاينة شات ديسكورد",
      "logPreviewTitle": "قناة سجلات الإشراف",
      "detectedBadge": "تم اكتشاف احتيال",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "لقد قام MrBeast بتوزيع $5,600 للتو! سارع بالتحقق!",
      "deletedNotice": "تم حذف الرسالة الأصلية تلقائياً",
      "warnPrefix": "تم اكتشاف صورة يُشتبه في أنها احتيالية (نسبة الثقة: 99.4%).",
      "actionResults": {
        "delete": "تم حذف الرسالة تلقائياً.",
        "timeout": "تم تطبيق حظر مؤقت لمدة 60 دقيقة.",
        "kick": "تم طرد العضو من السيرفر.",
        "ban": "تم حظر العضو نهائياً من السيرفر."
      },
      "logEmbed": {
        "title": "تم رصد صورة احتيالية",
        "sender": "المرسل: @SpammerUser (123456789012345678)",
        "channel": "القناة: #general",
        "confidence": "نسبة الثقة: 99.4%",
        "actionHeader": "الإجراء المتخذ: "
      }
    },
    "commands": {
      "tag": "الأوامر",
      "title": "أوامر سلاش سهلة وبديهية",
      "subtitle": "تحكم بإعدادات البوت بسهولة عبر أوامر ديسكورد الأصلية.",
      "list": [
        {
          "name": "/settings action",
          "desc": "تحديد العقوبة المطبقة عند كشف احتيال (حذف، حظر مؤقت، طرد، حظر نهائي).",
          "perm": "للمشرفين فقط"
        },
        {
          "name": "/settings log-channel",
          "desc": "تحديد قناة إرسال سجلات التنبيه.",
          "perm": "للمشرفين فقط"
        },
        {
          "name": "/settings language",
          "desc": "تحديد لغة عرض البوت.",
          "perm": "للمشرفين فقط"
        },
        {
          "name": "/settings show",
          "desc": "عرض إعدادات السيرفر الحالية.",
          "perm": "للمشرفين فقط"
        },
        {
          "name": "/check",
          "desc": "فحص صورة مرفقة والتأكد من سلامتها.",
          "perm": "لكافة الأعضاء"
        },
        {
          "name": "/report",
          "desc": "إرسال صورة مشبوهة إلى قائمة المراجعة.",
          "perm": "للمشرفين فقط"
        }
      ]
    },
    "languages": {
      "tag": "متعدد اللغات",
      "title": "دعم أكثر من 12 لغة",
      "subtitle": "رسائل وتنبيهات وسجلات مترجمة بالكامل لخدمة المجتمعات العالمية.",
      "autoDetectTitle": "كشف تلقائي للغة",
      "autoDetectDesc": "يتوافق تلقائياً مع إعدادات السيرفر ولغة تطبيق المستخدم."
    },
    "installation": {
      "tag": "التثبيت",
      "title": "التثبيت في 3 خطوات بسيطة",
      "subtitle": "أمّن مجتمعك في أقل من دقيقتين.",
      "steps": [
        {
          "num": "01",
          "title": "دعوة البوت",
          "desc": "انقر فوق رابط الدعوة واختر سيرفر ديسكورد الخاص بك."
        },
        {
          "num": "02",
          "title": "التحقق من الصلاحيات",
          "desc": "تأكد من منح صلاحيات إدارة الرسائل وتطبيق العقوبات."
        },
        {
          "num": "03",
          "title": "الضبط عبر /settings",
          "desc": "حدد الإجراء باستخدام `/settings action` وقناة السجل."
        }
      ],
      "inviteBtn": "ادعُ البوت الآن"
    },
    "footer": {
      "terms": "شروط الخدمة",
      "privacy": "سياسة الخصوصية",
      "description": "بوت ديسكورد لكشف الاحتيال مدعوم بشبكة عصبية بالذكاء الاصطناعي. أمان تام لمجتمعك.",
      "rights": "جميع الحقوق محفوظة.",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "عرض حي",
      "title": "تجربة فحص الصور بالذكاء الاصطناعي",
      "subtitle": "شغّل نموذج MobileNetV3 الفعلي مباشرة في متصفحك لفحص الصور فورياً دون مغادرة جهازك.",
      "dropzoneTitle": "اسحب الصورة وأفلتها هنا، أو اضغط للاختيار",
      "dropzoneSubtitle": "يدعم PNG, JPG, WEBP, GIF (معالجة محلية بالكامل)",
      "sampleTitle": "اختبار سريع باستخدام صور تجريبية",
      "sampleScam1": "عينة احتيالية 1",
      "sampleScam2": "عينة احتيالية 2",
      "sampleNormal1": "عينة آمنة 1",
      "sampleNormal2": "عينة آمنة 2",
      "loadingModel": "جاري تحميل نموذج الذكاء الاصطناعي...",
      "analyzing": "جاري تحليل الصورة...",
      "resultTitle": "نتيجة الفحص",
      "statusScam": "تم كشف صورة احتيالية (SCAM)",
      "statusSafe": "صورة آمنة (SAFE)",
      "scamDesc": "احتمالية عالية جداً للاحتيال أو الروابط المزيفة. ينفذ البوت الإجراء المحدد تلقائياً.",
      "safeDesc": "لم يتم رصد أي أنماط احتيالية. تعتبر الصورة آمنة تماماً.",
      "scamScore": "نسبة الاحتيال (درجة التأكد)",
      "safeScore": "نسبة الأمان (درجة التأكد)",
      "thresholdInfo": "معيار الفحص: إجراء تلقائي عند تجاوز نسبة الاحتيال 85%",
      "inferenceTime": "وقت المعالجة",
      "modelSpecs": "مواصفات نموذج الذكاء الاصطناعي",
      "specArch": "البنية",
      "specArchVal": "MobileNetV3 Small (فئتان)",
      "specInput": "دقة الإدخال",
      "specInputVal": "224 × 224 px (ImageNet)",
      "specEngine": "محرك المعالجة",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "حماية الخصوصية",
      "specPrivacyVal": "100% داخل المتصفح. لا يتم رفع الصور إلى أي خادم خارجي.",
      "retest": "فحص صورة أخرى",
      "backToHome": "العودة للرئيسية"
    },
    "faq": {
      "tag": "FAQ",
      "title": "الأسئلة الشائعة",
      "subtitle": "إجابات على الأسئلة الأكثر تداولاً حول بوت Scam Detector.",
      "tryDemoBtn": "تجربة فحص الصور في صفحة العرض",
      "items": [
        {
          "q": "هل هذا البوت مجاني تماماً؟",
          "a": "نعم. جميع ميزات الحماية متاحة مجاناً بالكامل دون أي رسوم."
        },
        {
          "q": "هل هناك خطط لفرض رسوم أو إضافة إعلانات؟",
          "a": "لا. لا توجد أي خطط حالياً لإضافة ميزات مدفوعة أو عرض إعلانات."
        },
        {
          "q": "هل يمكنني تجربة الفحص بصوري الخاصة؟",
          "a": "نعم. يمكنك التوجه لصفحة التجربة الحية لفحص صورك محلياً داخل المتصفح دون رفعها إلى أي خادم.",
          "hasDemoLink": true
        },
        {
          "q": "لماذا تم تحديد دقة الفحص بأكثر من 95% بشكل عام؟",
          "a": "نظراً لأن عدد الخوادم المشتركة حالياً لا يزال صغيراً، مما يصعب حساب نسبة دقيقة على نطاق واسع."
        },
        {
          "q": "ما هي الصلاحيات المطلوبة للبوت في سيرفر ديسكورد؟",
          "a": "يتطلب صلاحيات قراءة الرسائل وحذفها، وإعطاء تايم آوت أو طرد أو حظر الأعضاء، وإرسال التقارير في قناة السجلات."
        },
        {
          "q": "هل يتم تخزين الصور المفحوصة في خوادمكم؟",
          "a": "لا. تُعالج الصور في الذاكرة المؤقتة فورياً لأغراض الفحص فقط ولا يتم حفظها على القرص أو مشاركتها مطلقاً."
        }
      ]
    }
  },
  "ru": {
    "nav": {
      "features": "Функции",
      "showcase": "Примеры детекции",
      "simulator": "Симулятор",
      "commands": "Команды",
      "languages": "Языки",
      "install": "Установка",
      "addToDiscord": "Добавить в Discord",
      "demo": "Демо",
      "faq": "FAQ"
    },
    "hero": {
      "rotatingWords": [
        "мошеннических изображений",
        "опасных ссылок",
        "вирусов",
        "вредоносного ПО"
      ],
      "badge": "Discord-бот на базе нейросети",
      "title": "Защитите ваш Discord-сервер от скам-изображений",
      "subtitle": "Комплексная многоуровневая защита: ИИ-распознавание скам-изображений, проверка опасных URL, сканирование исполняемых файлов на вирусы и автоматические ЛС для восстановления аккаунтов.",
      "addBot": "Добавить в Discord",
      "viewDocs": "Смотреть функции",
      "tryDemo": "Попробовать в браузере",
      "stats": {
        "accuracy": "95%+",
        "accuracyLabel": "Точность распознавания",
        "network": "MobileNetV3",
        "networkLabel": "Нейросеть CNN",
        "actions": "4 действия",
        "actionsSuffix": " действия",
        "actionsLabel": "Удаление / Тайм-аут / Кик / Бан",
        "languages": "12+ языков",
        "languagesSuffix": "+ языков",
        "languagesLabel": "Мультиязычность"
      },
      "threatBadges": {
        "images": "Скам-изображения (ИИ)",
        "urls": "Опасные ссылки (Safe Browsing & urlscan)",
        "files": "Проверка на вирусы (MetaDefender)",
        "dm": "ЛС для восстановления"
      }
    },
    "features": {
      "tag": "ФУНКЦИИ",
      "title": "Продвинутая защита вашего сообщества",
      "subtitle": "Автоматические меры безопасности для полного спокойствия модераторов.",
      "stats": {
        "accuracyLabel": "Точность детекции",
        "languagesSuffix": "+ языков",
        "languagesLabel": "Поддерживаемых языков",
        "actionsSuffix": " уровня",
        "actionsLabel": "Гибкие меры наказания",
        "speedSuffix": " мс",
        "speedLabel": "Скорость инференса"
      },
      "items": [
        {
          "title": "Сканирование изображений в реальном времени",
          "description": "Мгновенно проверяет все прикрепленные изображения (PNG, JPG, WEBP), выявляя подделки за миллисекунды."
        },
        {
          "title": "Точность более 95%",
          "description": "Обученная модель MobileNetV3 безошибочно выявляет фейковые раздачи криптовалют и скам."
        },
        {
          "title": "4 настраиваемых действия",
          "description": "Только удаление, тайм-аут (+ удаление), кик (+ удаление) или бан (+ удаление)."
        },
        {
          "title": "Подробный канал логов",
          "description": "Мгновенно отправляет эмбед-отчет в канал модерации с указанием автора, уверенности и меры наказания."
        },
        {
          "title": "Поддержка 12+ языков",
          "description": "Автоматически определяет язык сервера или пользователя для комфортного взаимодействия."
        },
        {
          "title": "Модерация и дообучение",
          "description": "Очередь проверки для администраторов позволяет быстро дообучать модель на новых шаблонах."
        },
        {
          "title": "Обнаружение опасных URL и фишинга",
          "description": "Проверяет ссылки в реальном времени через Google Safe Browsing и urlscan.io, мгновенно блокируя фишинговые сайты."
        },
        {
          "title": "Проверка исполняемых файлов на вирусы и вредоносное ПО",
          "description": "Проверяет исполняемые файлы и архивы (exe, zip и др.) на множестве антивирусных движков через MetaDefender Cloud."
        },
        {
          "title": "Автоматические ЛС при взломе аккаунта",
          "description": "Отправляет скомпрометированным пользователям пошаговую инструкцию по сбросу пароля и отзыву подозрительных приложений."
        }
      ]
    },
    "showcase": {
      "tag": "ПРИМЕРЫ ДЕТЕКЦИИ",
      "title": "Реальные примеры заблокированного скама",
      "subtitle": "Блокирует фейковые крипто-раздачи и поддельные скриншоты вывода средств.",
      "card1": {
        "title": "Фейковый твит MrBeast - Криптоскам",
        "description": "Имитация профилей знаменитостей с обещанием $5,600 на мошеннических сайтах.",
        "confidence": "99.4%",
        "verdict": "Скам-изображение заблокировано"
      },
      "card2": {
        "title": "Поддельный экран успешного вывода",
        "description": "Сфабрикованные уведомления о выводе $5,600 для обмана пользователей.",
        "confidence": "98.8%",
        "verdict": "Скам-изображение заблокировано"
      },
      "note": "* Реальные примеры, зафиксированные на серверах."
    },
    "simulator": {
      "tag": "СИМУЛЯЦИЯ",
      "title": "Симулятор действий",
      "subtitle": "Посмотрите, как бот реагирует на обнаружение скам-картинки.",
      "selectLabel": "Выберите действие при детекции:",
      "actions": {
        "delete": "Только удаление",
        "timeout": "Тайм-аут (+ Удаление)",
        "kick": "Кик (+ Удаление)",
        "ban": "Бан (+ Удаление)"
      },
      "discordPreviewTitle": "Предпросмотр чата Discord",
      "logPreviewTitle": "Канал логов модерации",
      "detectedBadge": "СКАМ ОБНАРУЖЕН",
      "simUser": "SpammerUser#1234",
      "botName": "Scam Detector",
      "botTag": "BOT",
      "originalMsg": "MrBeast только что раздал $5,600! Скорее забирайте!",
      "deletedNotice": "Исходное сообщение автоматически удалено",
      "warnPrefix": "Обнаружено подозрительное изображение (Уверенность: 99.4%).",
      "actionResults": {
        "delete": "Сообщение автоматически удалено.",
        "timeout": "Пользователь отправлен в тайм-аут на 60 минут.",
        "kick": "Пользователь исключен с сервера (кик).",
        "ban": "Пользователь заблокирован на сервере (бан)."
      },
      "logEmbed": {
        "title": "Обнаружено скам-изображение",
        "sender": "Отправитель: @SpammerUser (123456789012345678)",
        "channel": "Канал: #general",
        "confidence": "Уверенность: 99.4%",
        "actionHeader": "Примененная мера: "
      }
    },
    "commands": {
      "tag": "КОМАНДЫ",
      "title": "Простые слэш-команды",
      "subtitle": "Управляйте настройками бота с помощью удобных слэш-команд.",
      "list": [
        {
          "name": "/settings action",
          "desc": "Настроить действие при обнаружении скама (удаление, тайм-аут, кик, бан).",
          "perm": "Только для админов"
        },
        {
          "name": "/settings log-channel",
          "desc": "Указать канал для оповещений о скаме.",
          "perm": "Только для админов"
        },
        {
          "name": "/settings language",
          "desc": "Выбрать язык бота.",
          "perm": "Только для админов"
        },
        {
          "name": "/settings show",
          "desc": "Показать текущие настройки сервера.",
          "perm": "Только для админов"
        },
        {
          "name": "/check",
          "desc": "Проверить прикрепленное изображение на скам.",
          "perm": "Для всех"
        },
        {
          "name": "/report",
          "desc": "Отправить подозрительное изображение на модерацию.",
          "perm": "Только для админов"
        }
      ]
    },
    "languages": {
      "tag": "МУЛЬТИЯЗЫЧНОСТЬ",
      "title": "Поддержка 12+ языков",
      "subtitle": "Полная локализация предупреждений и логов для сообществ со всего мира.",
      "autoDetectTitle": "Автоопределение языка",
      "autoDetectDesc": "Синхронизируется с языком сервера или клиента пользователя."
    },
    "installation": {
      "tag": "УСТАНОВКА",
      "title": "Настройка в 3 простых шага",
      "subtitle": "Защитите ваш сервер менее чем за 2 минуты.",
      "steps": [
        {
          "num": "01",
          "title": "Пригласите бота",
          "desc": "Перейдите по ссылке и выберите нужный сервер Discord."
        },
        {
          "num": "02",
          "title": "Проверьте права",
          "desc": "Убедитесь в наличии прав на удаление сообщений и модерацию."
        },
        {
          "num": "03",
          "title": "Настройте через /settings",
          "desc": "Выберите действие с помощью `/settings action` и укажите канал логов."
        }
      ],
      "inviteBtn": "Пригласить бота сейчас"
    },
    "footer": {
      "terms": "Условия использования",
      "privacy": "Политика конфиденциальности",
      "description": "Discord-бот для детекции скама на базе нейросети. Безопасность вашего сообщества.",
      "rights": "Все права защищены.",
      "madein": "Made in Japan"
    },
    "demo": {
      "tag": "ДЕМО ОНЛАЙН",
      "title": "Демо проверки изображений ИИ",
      "subtitle": "Запустите реальную модель MobileNetV3 в вашем браузере для проверки изображений в реальном времени. Изображения не покидают ваше устройство.",
      "dropzoneTitle": "Перетащите изображение сюда или нажмите для выбора",
      "dropzoneSubtitle": "Поддерживает PNG, JPG, WEBP, GIF (Локальная обработка)",
      "sampleTitle": "Быстрый тест на образцах",
      "sampleScam1": "Пример мошенничества 1",
      "sampleScam2": "Пример мошенничества 2",
      "sampleNormal1": "Безопасный образец 1",
      "sampleNormal2": "Безопасный образец 2",
      "loadingModel": "Загрузка модели ИИ...",
      "analyzing": "Анализ изображения...",
      "resultTitle": "Результат проверки",
      "statusScam": "Обнаружен обман (SCAM)",
      "statusSafe": "Безопасное изображение (SAFE)",
      "scamDesc": "Высокая вероятность мошеннического контента. Бот выполнит настроенное действие (Удаление/Тайм-аут/Кик/Бан).",
      "safeDesc": "Признаков обмана не обнаружено. Изображение считается нормальным.",
      "scamScore": "Оценка мошенничества (Уверенность)",
      "safeScore": "Оценка безопасности (Уверенность)",
      "thresholdInfo": "Критерий: Автоматическое действие при уверенности 85%+",
      "inferenceTime": "Время инференса",
      "modelSpecs": "Характеристики модели",
      "specArch": "Архитектура",
      "specArchVal": "MobileNetV3 Small (2 класса)",
      "specInput": "Входное разрешение",
      "specInputVal": "224 × 224 px (ImageNet)",
      "specEngine": "Движок инференса",
      "specEngineVal": "ONNX Runtime Web (WASM)",
      "specPrivacy": "Конфиденциальность",
      "specPrivacyVal": "100% на стороне клиента. Изображения не передаются на сервер.",
      "retest": "Проверить другое изображение",
      "backToHome": "На главную"
    },
    "faq": {
      "tag": "FAQ",
      "title": "Часто Задаваемые Вопросы",
      "subtitle": "Ответы на популярные вопросы о боте Scam Detector.",
      "tryDemoBtn": "Проверить в демо-режиме",
      "items": [
        {
          "q": "Этот бот полностью бесплатен?",
          "a": "Да. Все защитные функции предоставляются абсолютно бесплатно."
        },
        {
          "q": "Планируется ли платная подписка или реклама?",
          "a": "Нет. На данный момент планов по монетизации или рекламе нет."
        },
        {
          "q": "Могу ли я протестировать распознавание на своих изображениях?",
          "a": "Да. На странице интерактивного демо вы можете проверить свои изображения локально в браузере без загрузки на сервер.",
          "hasDemoLink": true
        },
        {
          "q": "Почему точность указана приблизительно как \"более 95%\"?",
          "a": "Потому что число серверов пока невелико, что затрудняет сбор масштабной статистики. Данные будут уточняться со временем."
        },
        {
          "q": "Какие права требуются боту на сервере Discord?",
          "a": "Требуются права на чтение и удаление сообщений, тайм-аут, кик и бан участников, а также отправку сообщений в канал логов."
        },
        {
          "q": "Сохраняются ли проверенные изображения на ваших серверах?",
          "a": "Нет. Изображения обрабатываются в оперативной памяти в реальном времени и никогда не сохраняются на диск."
        }
      ]
    }
  }
};
