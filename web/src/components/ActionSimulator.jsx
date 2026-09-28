import React, { useState } from 'react';
import { Trash2, Clock, UserMinus, Ban, AlertOctagon } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function ActionSimulator({ t }) {
  const [selectedAction, setSelectedAction] = useState('timeout');

  const actionOptions = [
    { key: 'delete', label: t.simulator.actions.delete, icon: Trash2 },
    { key: 'timeout', label: t.simulator.actions.timeout, icon: Clock },
    { key: 'kick', label: t.simulator.actions.kick, icon: UserMinus },
    { key: 'ban', label: t.simulator.actions.ban, icon: Ban },
  ];

  return (
    <section id="simulator" className="py-16 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800 transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 見出し */}
        <ScrollReveal yOffset={30} duration={600}>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
              {t.simulator.tag}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t.simulator.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
              {t.simulator.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* アクション選択コントロール */}
        <ScrollReveal yOffset={35} delay={100} duration={650}>
          <div className="max-w-xl mx-auto mb-8">
            <div className="text-xs font-semibold text-gray-600 dark:text-gray-300 text-center mb-3">
              {t.simulator.selectLabel}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {actionOptions.map((opt) => {
                const Icon = opt.icon;
                const isSelected = selectedAction === opt.key;
                return (
                  <button
                    key={opt.key}
                    onClick={() => setSelectedAction(opt.key)}
                    className={`flex flex-col items-center justify-center p-3 rounded-md text-xs font-semibold border transition ${
                      isSelected
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-750'
                    }`}
                  >
                    <Icon className={`w-4 h-4 mb-1.5 ${isSelected ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`} />
                    <span className="text-center">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Discordプレビューエリア */}
        <ScrollReveal yOffset={40} delay={200} duration={700}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
            
            {/* 左：Discord一般チャットの挙動 */}
            <div className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#313338] shadow-sm overflow-hidden flex flex-col">
              <div className="px-4 py-2.5 bg-gray-100 dark:bg-[#2b2d31] border-b border-gray-200 dark:border-gray-800 flex items-center justify-between text-xs font-semibold text-gray-700 dark:text-gray-300">
                <span className="flex items-center gap-1.5">
                  <span className="text-gray-400">#</span> general
                </span>
                <span className="text-gray-400 text-[11px]">{t.simulator.discordPreviewTitle}</span>
              </div>

              <div className="p-4 space-y-4 flex-1 font-sans text-sm">
                
                {/* スパマーの投稿（削除されたことを示す） */}
                <div className="p-2.5 rounded bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40 text-xs">
                  <div className="flex items-center justify-between text-red-600 dark:text-red-400 font-semibold mb-1">
                    <span>@{t.simulator.simUser}</span>
                    <span className="text-[10px] text-gray-400">12:34</span>
                  </div>
                  <div className="text-gray-500 dark:text-gray-400 line-through">
                    {t.simulator.originalMsg}
                  </div>
                  <div className="mt-1.5 flex items-center gap-1 text-[11px] text-red-600 dark:text-red-400">
                    <Trash2 className="w-3 h-3" />
                    <span>{t.simulator.deletedNotice}</span>
                  </div>
                </div>

                {/* ボットの警告メッセージ */}
                <div className="flex items-start gap-3 pt-2">
                  <img
                    src="/logo.png"
                    alt="Bot Avatar"
                    className="w-8 h-8 rounded-full shadow-sm object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900 dark:text-gray-100 text-xs sm:text-sm">
                        {t.simulator.botName}
                      </span>
                      <span className="bg-blue-600 text-white text-[10px] px-1 py-0.2 rounded font-bold uppercase">
                        {t.simulator.botTag}
                      </span>
                      <span className="text-gray-400 text-[10px]">12:34</span>
                    </div>

                    <div className="text-xs sm:text-sm text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-[#2b2d31] p-3 rounded border border-gray-200 dark:border-gray-700 space-y-1">
                      <p className="font-medium text-amber-700 dark:text-amber-400">
                        @{t.simulator.simUser} {t.simulator.warnPrefix}
                      </p>
                      <p className="font-semibold text-blue-600 dark:text-blue-400">
                        {t.simulator.actionResults[selectedAction]}
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* 右：管理者ログチャンネル（Embed通知） */}
            <div className="rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#313338] shadow-sm overflow-hidden flex flex-col">
              <div className="px-4 py-2.5 bg-gray-100 dark:bg-[#2b2d31] border-b border-gray-200 dark:border-gray-800 flex items-center justify-between text-xs font-semibold text-gray-700 dark:text-gray-300">
                <span className="flex items-center gap-1.5">
                  <span className="text-gray-400">#</span> mod-logs
                </span>
                <span className="text-gray-400 text-[11px]">{t.simulator.logPreviewTitle}</span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-center">
                
                {/* Discord Embed 風スタイル */}
                <div className="rounded bg-gray-50 dark:bg-[#2b2d31] border-l-4 border-red-500 p-4 text-xs space-y-3">
                  <div className="flex items-center gap-1.5 font-bold text-red-600 dark:text-red-400 text-sm">
                    <AlertOctagon className="w-4 h-4" />
                    <span>{t.simulator.logEmbed.title}</span>
                  </div>

                  <div className="space-y-1 text-gray-700 dark:text-gray-300 font-mono text-[11px]">
                    <div>{t.simulator.logEmbed.sender}</div>
                    <div>{t.simulator.logEmbed.channel}</div>
                    <div className="text-red-600 dark:text-red-400 font-bold">
                      {t.simulator.logEmbed.confidence}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                    <span className="font-semibold text-gray-500 dark:text-gray-400">
                      {t.simulator.logEmbed.actionHeader}
                    </span>
                    <span className="ml-1 font-bold text-gray-900 dark:text-white">
                      {t.simulator.actions[selectedAction]}
                    </span>
                  </div>

                  <div className="text-[10px] text-gray-400 font-mono">
                    Message ID: 120593847291048572
                  </div>
                </div>

              </div>
            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
