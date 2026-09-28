import React from 'react';
import { Cpu, Sliders, Languages, ArrowRight, CheckCircle2, Scan } from 'lucide-react';
import CountUp from './CountUp';

export default function Hero({ t, onNavigate }) {
  // タイトル内の {highlight} を青色テキストに置換
  const renderTitle = () => {
    const rawTitle = t.hero.title || '';
    const highlight = t.hero.titleHighlight || '';
    if (highlight && rawTitle.includes('{highlight}')) {
      const parts = rawTitle.split('{highlight}');
      return (
        <>
          {parts[0]}
          <span className="text-blue-600 dark:text-blue-400 font-extrabold">{highlight}</span>
          {parts[1]}
        </>
      );
    }
    return rawTitle;
  };

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* メインヘッドライン */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800 mb-6">
            <Cpu className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight">
            {renderTitle()}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            {t.hero.subtitle}
          </p>

          {/* CTAボタン群 */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://discord.com/oauth2/authorize?client_id=1535213121843630160"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 shadow-sm transition"
            >
              <img src="/logo_no_bg.png" alt="Logo" className="w-4 h-4 rounded-sm object-cover" />
              <span>{t.hero.addBot}</span>
            </a>

            <button
              onClick={() => onNavigate && onNavigate('demo')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/60 border border-blue-200 dark:border-blue-800 transition"
            >
              <Scan className="w-4 h-4" />
              <span>{t.hero.tryDemo || 'ブラウザで判定を試す'}</span>
            </button>

            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-semibold bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 transition"
            >
              <span>{t.hero.viewDocs}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 主要メトリクス（カウントアップアニメーション付き・多言語対応） */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">

          <div className="p-5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 text-center">
            <div className="inline-flex p-2 rounded-md bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 mb-3">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              <CountUp start={0} end={95} suffix="%+" />
            </div>
            <div className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
              {t.hero.stats.accuracyLabel}
            </div>
          </div>

          <div className="p-5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 text-center">
            <div className="inline-flex p-2 rounded-md bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 mb-3">
              <Cpu className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              {t.hero.stats.network}
            </div>
            <div className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
              {t.hero.stats.networkLabel}
            </div>
          </div>

          <div className="p-5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 text-center">
            <div className="inline-flex p-2 rounded-md bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 mb-3">
              <Sliders className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              <CountUp start={0} end={4} suffix={t.hero.stats.actionsSuffix || ' 種類'} />
            </div>
            <div className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
              {t.hero.stats.actionsLabel}
            </div>
          </div>

          <div className="p-5 rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-800/60 text-center">
            <div className="inline-flex p-2 rounded-md bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 mb-3">
              <Languages className="w-5 h-5" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
              <CountUp start={0} end={12} suffix={t.hero.stats.languagesSuffix || '+ 言語'} />
            </div>
            <div className="mt-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
              {t.hero.stats.languagesLabel}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
