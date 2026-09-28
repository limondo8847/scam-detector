import React, { useEffect } from 'react';
import { Lock, ArrowLeft, ShieldCheck, Database, Trash2 } from 'lucide-react';

export default function PrivacyPolicy({ onBack, t, currentLang }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const isJa = currentLang === 'ja';

  return (
    <div className="py-12 bg-white dark:bg-gray-900 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ホームに戻るボタン */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isJa ? 'トップページに戻る' : 'Back to Home'}</span>
        </button>

        {/* ドキュメントヘッダー */}
        <div className="border-b border-gray-200 dark:border-gray-800 pb-6 mb-8">
          <div className="inline-flex p-2.5 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
            {isJa ? 'プライバシーポリシー（Privacy Policy）' : 'Privacy Policy'}
          </h1>
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
            {isJa ? '最終更新日: 2026年9月15日' : 'Last Updated: September 15, 2026'}
          </p>
        </div>

        {/* 本文コンテンツ */}
        <div className="prose prose-sm dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 space-y-8 text-xs sm:text-sm leading-relaxed">
          
          {isJa ? (
            <>
              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  1. 基本方針
                </h2>
                <p>
                  「Scam Detector」（以下「当ボット」といいます）は、ユーザーのプライバシーを尊重し、個人情報およびDiscordプラットフォーム上で取り扱うデータの保護に最大限配慮して開発・運用されています。
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  2. 取得・処理するデータ
                </h2>
                <p>当ボットは、詐欺検知およびサーバー保護機能の提供に必要な以下のデータのみを取得・処理します。</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>添付画像データ（PNG, JPG, WEBP等）:</strong> チャットに投稿された添付画像は、詐欺判定のためにメモリ上で一時的に推論処理されます。正常と判定された画像データは即座にメモリ上から破棄されます。
                  </li>
                  <li>
                    <strong>Discord識別子:</strong> 詐欺画像検知時の処置およびログ記録のため、送信者のユーザーID、メッセージID、チャンネルID、およびサーバーID（ギルドID）を取得します。
                  </li>
                  <li>
                    <strong>サーバー設定データ:</strong> 管理者が指定した検知時アクション（削除/タイムアウト/Kick/Ban）、ログチャンネルID、および言語設定。
                  </li>
                </ul>
                <div className="p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-md text-xs">
                  ※当ボットは、クレジットカード番号、実名、住所、電話番号、パスワードなどの機密個人情報を取得することはありません。
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  3. データの利用目的
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>ディープラーニング（CNN）モデルを用いた詐欺画像のリアルタイム判定</li>
                  <li>サーバー管理者が指定したログチャンネルへの検知通知（Embed）の送信</li>
                  <li>管理者が設定した自動処置（メッセージ削除、タイムアウト、キック、BAN）の実行</li>
                  <li>疑わしい画像の審査（レビューキュー）および誤検知防止・モデル再学習のための素材管理</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  4. データの保存と安全管理
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    詐欺の疑いがあると検知された画像は、管理者の審査および学習素材として一時保管ディレクトリ（`images/pending/` 等）に隔離保管されます。審査により却下された画像は直ちに削除されます。
                  </li>
                  <li>取得したデータは適切なアクセス制御のもと安全に管理され、第三者へ販売・提供されることは一切ありません。</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  5. データの削除要請
                </h2>
                <p>
                  サーバー管理者またはユーザーは、自身のサーバーに関連する設定データや一時保管画像の削除をいつでも要請することができます。ボットをサーバーから退出させた場合、またはサポート窓口へご連絡いただいた場合、速やかに対応いたします。
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  1. Overview
                </h2>
                <p>
                  Scam Detector ("the Bot") is committed to protecting your privacy and handling all user data with the highest security standards in compliance with Discord Developer Terms and Guidelines.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  2. Data Collected and Processed
                </h2>
                <p>The Bot processes only the minimal data strictly required for moderation:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Image Attachments:</strong> Images sent in chats are temporarily evaluated in memory. Clean images are immediately discarded.
                  </li>
                  <li>
                    <strong>Discord Identifiers:</strong> User IDs, Message IDs, Channel IDs, and Guild IDs are recorded strictly for alert logs and action execution.
                  </li>
                  <li>
                    <strong>Guild Configurations:</strong> Customized action settings, designated log channel IDs, and language preferences.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  3. Purpose of Processing
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Real-time classification of scam image attachments via deep learning models.</li>
                  <li>Dispatching incident alerts to designated moderation channels.</li>
                  <li>Executing server-configured automated moderation actions (delete, timeout, kick, ban).</li>
                  <li>Providing administrative review workflows for continuous model improvement.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  4. Data Storage & Security
                </h2>
                <p>
                  Flagged images are temporarily isolated in pending storage for moderation review. Rejected images are permanently deleted. We never sell, rent, or share user data with third parties.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  5. Data Retention & Deletion
                </h2>
                <p>
                  Server administrators may request deletion of guild configurations and stored data at any time by removing the bot or contacting our support team.
                </p>
              </section>
            </>
          )}

        </div>

        {/* ページ下部戻るボタン */}
        <div className="mt-12 pt-6 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isJa ? 'トップページに戻る' : 'Back to Home'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
