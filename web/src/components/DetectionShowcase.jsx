import React from 'react';
import { AlertTriangle, ShieldAlert } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function DetectionShowcase({ t }) {
  return (
    <section id="showcase" className="py-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* セクション見出し */}
        <ScrollReveal yOffset={30} duration={600}>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-red-600 dark:text-red-400 tracking-wider uppercase">
              {t.showcase.tag}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t.showcase.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
              {t.showcase.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 2枚の実際の詐欺画像事例 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* 事例 1: MrBeast偽装ツイート */}
          <ScrollReveal yOffset={40} delay={100} duration={700}>
            <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/80 overflow-hidden shadow-sm flex flex-col h-full">
              <div className="relative aspect-[3/4] bg-black overflow-hidden group">
                <img
                  src="/examples/scam1.jpg"
                  alt={t.showcase.card1.title}
                  className="w-full h-full object-cover object-top opacity-90 group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-3 left-3 bg-red-600/90 text-white text-xs font-bold px-2.5 py-1 rounded flex items-center gap-1.5 shadow">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{t.showcase.card1.verdict}</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-gray-900/80 backdrop-blur text-white text-xs px-2.5 py-1 rounded font-mono">
                  確信度: <span className="text-red-400 font-bold">{t.showcase.card1.confidence}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">
                    {t.showcase.card1.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {t.showcase.card1.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span className="font-mono">MobileNetV3 判定結果</span>
                  <span className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    SCAM_IMAGE (Label 1)
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* 事例 2: 出金成功画面の偽造スクショ */}
          <ScrollReveal yOffset={40} delay={220} duration={700}>
            <div className="rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/80 overflow-hidden shadow-sm flex flex-col h-full">
              <div className="relative aspect-[3/4] bg-black overflow-hidden group">
                <img
                  src="/examples/scam2.jpg"
                  alt={t.showcase.card2.title}
                  className="w-full h-full object-cover object-top opacity-90 group-hover:scale-105 transition duration-300"
                />
                <div className="absolute top-3 left-3 bg-red-600/90 text-white text-xs font-bold px-2.5 py-1 rounded flex items-center gap-1.5 shadow">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{t.showcase.card2.verdict}</span>
                </div>
                <div className="absolute bottom-3 right-3 bg-gray-900/80 backdrop-blur text-white text-xs px-2.5 py-1 rounded font-mono">
                  確信度: <span className="text-red-400 font-bold">{t.showcase.card2.confidence}</span>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">
                    {t.showcase.card2.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {t.showcase.card2.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                  <span className="font-mono">MobileNetV3 判定結果</span>
                  <span className="font-semibold text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    SCAM_IMAGE (Label 1)
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>

        </div>

        <ScrollReveal yOffset={20} delay={300} duration={600}>
          <p className="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">
            {t.showcase.note}
          </p>
        </ScrollReveal>

      </div>
    </section>
  );
}
