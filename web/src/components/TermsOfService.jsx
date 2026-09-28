import React, { useEffect } from 'react';
import { FileText, ArrowLeft, Shield, AlertCircle } from 'lucide-react';

export default function TermsOfService({ onBack, t, currentLang }) {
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
            <FileText className="w-6 h-6" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
            {isJa ? '利用規約（Terms of Service）' : 'Terms of Service'}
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
                  第1条（総則・適用範囲）
                </h2>
                <p>
                  本利用規約（以下「本規約」といいます）は、「Scam Detector」（以下「当ボット」といいます）の提供者（以下「当方」といいます）が提供するすべてのサービスおよび機能（以下「本サービス」といいます）の利用条件を定めるものです。
                </p>
                <p>
                  当ボットをDiscordサーバーに導入、または本サービスを利用するすべてのユーザー（サーバー管理者および一般ユーザーを含み、以下「ユーザー」といいます）は、本規約に同意したものとみなされます。
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  第2条（本サービスの内容）
                </h2>
                <p>
                  当ボットは、Discordサーバー内に投稿される画像添付ファイルを自動的に解析し、詐欺やフィッシングの疑いがある画像を検出して、サーバー管理者の設定に応じた自動処置（メッセージ削除、タイムアウト、キック、BAN）およびログ通知を行うセキュリティボットです。
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  第3条（利用者の責任および権限）
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>ユーザーは、Discordの利用規約（Discord Terms of Service）およびコミュニティガイドラインを遵守して当ボットを利用するものとします。</li>
                  <li>当ボットをサーバーに導入する管理者は、当ボットに付与する権限（メッセージ管理、メンバーのモデレーション等）および検知時の処置設定（削除/タイムアウト/Kick/Ban）について、自身の責任において適切に管理・設定するものとします。</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  第4条（禁止事項）
                </h2>
                <p>ユーザーは、当ボットの利用にあたり以下の行為を行ってはなりません。</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>当ボットに対するリバースエンジニアリング、不正な改変、または過度な負荷をかける妨害行為（DoS攻撃など）</li>
                  <li>意図的に誤検知を多発させたり、ボットの正常な運用を阻害する目的での不正な大量画像の投稿</li>
                  <li>法令、公序良俗に反する目的での利用</li>
                  <li>その他、当方が不適切と判断する行為</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  第5条（免責事項）
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>当ボットは高精度（95%以上）のニューラルネットワークモデルを用いて判定を行いますが、あらゆる詐欺画像を100%確実に検知すること、または誤検知が一切発生しないことを保証するものではありません。</li>
                  <li>当ボットの検知結果や自動処置（Kick/Ban/タイムアウト等）に起因してユーザーまたは第三者に生じた損害、トラブルについて、当方は重大な過失がある場合を除き、一切の責任を負いません。</li>
                  <li>Discord自体のシステム障害、ネットワーク障害、またはメンテナンスによるサービス停止に関して、当方は責任を負いません。</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  第6条（規約の変更）
                </h2>
                <p>
                  当方は、必要に応じて本規約を変更できるものとします。変更後の規約は本ウェブサイトに掲載された時点で効力を生じます。
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  1. Acceptance of Terms
                </h2>
                <p>
                  By inviting, accessing, or using the "Scam Detector" bot (the "Bot") on Discord, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use or invite the Bot.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  2. Description of Service
                </h2>
                <p>
                  Scam Detector is an automated moderation tool designed to detect fraudulent image attachments using deep learning neural networks. Based on server-configured settings, it performs automated mitigation actions including message deletion, timeouts, kicks, or bans.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  3. User Responsibilities
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Users must adhere to the official Discord Terms of Service and Community Guidelines.</li>
                  <li>Server administrators are solely responsible for configuring moderation thresholds and granting appropriate permissions to the Bot.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  4. Prohibited Conduct
                </h2>
                <p>You agree not to:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Attempt to disrupt, exploit, reverse engineer, or overload the Bot services.</li>
                  <li>Spam or manipulate the image detection pipeline with malicious intent.</li>
                  <li>Use the Bot for any unlawful or unauthorized purpose.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  5. Disclaimer of Warranties & Limitation of Liability
                </h2>
                <ul className="list-disc pl-5 space-y-2">
                  <li>While Scam Detector achieves high accuracy (95%+), we do not guarantee 100% detection rate or zero false positives.</li>
                  <li>The service is provided "as is". The developers shall not be liable for any direct or indirect damages resulting from moderation decisions, automated kicks/bans, or service downtime.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white border-l-4 border-blue-600 pl-3">
                  6. Changes to Terms
                </h2>
                <p>
                  We reserve the right to modify these terms at any time. Continued use of the Bot after changes constitutes acceptance of the modified terms.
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
