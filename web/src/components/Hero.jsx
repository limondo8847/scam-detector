import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Sliders,
  Languages,
  ArrowRight,
  CheckCircle2,
  Scan,
  FileImage,
  Link2,
  ShieldAlert,
  MailWarning
} from 'lucide-react';
import CountUp from './CountUp';

export default function Hero({ t, onNavigate }) {
  // 切り替え単語リスト
  const rotatingWords = t.hero.rotatingWords || ['詐欺画像', '危険なURL', 'ウイルス', 'マルウェア'];
  const [wordIndex, setWordIndex] = useState(0);
  const [fadeState, setFadeState] = useState('in');

  useEffect(() => {
    const timer = setInterval(() => {
      setFadeState('out');
      setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % rotatingWords.length);
        setFadeState('in');
      }, 250);
    }, 2800);

    return () => clearInterval(timer);
  }, [rotatingWords]);

  // タイトル内の {highlight} と「詐欺画像」部分をアニメーション要素に置換
  const renderTitle = () => {
    let rawTitle = t.hero.title || '';
    const highlight = t.hero.titleHighlight || '';

    // プレースホルダー {target} がなければ既知の対象語を置換
    if (!rawTitle.includes('{target}')) {
      const knownTargets = [
        rotatingWords[0],
        '詐欺画像', 'Scam Images', 'imágenes de estafa', 'imágenes fraudulentas', '诈骗图片',
        '詐騙圖片', '스캠 이미지', 'images frauduleuses', 'Betrugsbildern',
        'imagens fraudulentas', 'мошеннических изображений',
        'धोखाधड़ी वाली छवियों', 'প্রতারণামূলক ছবি', 'الصور الاحتيالية'
      ];
      for (const kt of knownTargets) {
        if (kt && rawTitle.includes(kt)) {
          rawTitle = rawTitle.replace(kt, '{target}');
          break;
        }
      }
    }

    const tokens = rawTitle.split(/(\{highlight\}|\{target\})/g);
    return tokens.map((token, i) => {
      if (token === '{highlight}') {
        return (
          <span key={i} className="text-blue-600 dark:text-blue-400 font-extrabold">
            {highlight}
          </span>
        );
      }
      if (token === '{target}') {
        return (
          <span
            key={i}
            className={`inline-block transition-all duration-300 transform ${
              fadeState === 'in'
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 -translate-y-1'
            } text-red-600 dark:text-red-400 font-extrabold`}
          >
            {rotatingWords[wordIndex % rotatingWords.length]}
          </span>
        );
      }
      return token;
    });
  };

  const threatBadges = t.hero.threatBadges;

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

          {/* 保護機能バッジ */}
          {threatBadges && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <FileImage className="w-3.5 h-3.5 text-blue-500" />
                <span>{threatBadges.images}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <Link2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>{threatBadges.urls}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
                <span>{threatBadges.files}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                <MailWarning className="w-3.5 h-3.5 text-amber-500" />
                <span>{threatBadges.dm}</span>
              </span>
            </div>
          )}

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
