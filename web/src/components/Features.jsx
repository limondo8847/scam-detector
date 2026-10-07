import React from 'react';
import {
  FileImage,
  Cpu,
  ShieldAlert,
  BellRing,
  Globe2,
  RefreshCw,
  Link2,
  FileCode,
  MailWarning,
} from 'lucide-react';
import CountUp from './CountUp';
import ScrollReveal from './ScrollReveal';

const icons = [
  FileImage,
  Cpu,
  ShieldAlert,
  BellRing,
  Globe2,
  RefreshCw,
  Link2,
  FileCode,
  MailWarning,
];

export default function Features({ t }) {
  const stats = t.features.stats || {};

  return (
    <section
      id="features"
      className="py-16 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800 transition-colors overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* セクションタイトル（下からスライドアップ） */}
        <ScrollReveal yOffset={30} duration={600}>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
              {t.features.tag}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t.features.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
              {t.features.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 特徴ハイライト：カウントアップ統計バー（完全多言語対応） */}
        <ScrollReveal yOffset={35} delay={100} duration={700}>
          <div className="max-w-5xl mx-auto mb-12 grid grid-cols-2 md:grid-cols-4 gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            
            {/* 1. 詐欺画像検知率 */}
            <div className="text-center">
              <div className="text-2xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400">
                <CountUp start={0} end={95} suffix="%+" />
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">
                {stats.accuracyLabel || '詐欺画像検知率'}
              </div>
            </div>

            {/* 2. ネイティブ対応言語 */}
            <div className="text-center">
              <div className="text-2xl sm:text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">
                <CountUp start={0} end={12} suffix={stats.languagesSuffix || '+ 言語'} />
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">
                {stats.languagesLabel || 'ネイティブ対応言語'}
              </div>
            </div>

            {/* 3. 柔軟な処置アクション */}
            <div className="text-center">
              <div className="text-2xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
                <CountUp start={0} end={4} suffix={stats.actionsSuffix || ' 段階'} />
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">
                {stats.actionsLabel || '柔軟な処置アクション'}
              </div>
            </div>

            {/* 4. リアルタイム推論速度 */}
            <div className="text-center">
              <div className="text-2xl sm:text-4xl font-extrabold text-purple-600 dark:text-purple-400">
                <CountUp start={0} end={50} suffix={stats.speedSuffix || ' ms 未満'} />
              </div>
              <div className="mt-1 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">
                {stats.speedLabel || 'リアルタイム推論速度'}
              </div>
            </div>

          </div>
        </ScrollReveal>

        {/* 機能カード一覧（各カードが個別に下からスライドアップ） */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.features.items.map((item, index) => {
            const Icon = icons[index % icons.length];
            const delay = (index % 3) * 120;

            return (
              <ScrollReveal key={index} yOffset={40} delay={delay} duration={650}>
                <div className="h-full p-6 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                  <div className="inline-flex p-2.5 rounded-md bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
