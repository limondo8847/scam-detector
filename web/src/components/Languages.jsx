import React from 'react';
import { Globe, Check } from 'lucide-react';
import { languages } from '../i18n/translations';
import ScrollReveal from './ScrollReveal';

export default function Languages({ t, currentLang, onLangChange }) {
  return (
    <section id="languages" className="py-16 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-800 transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 見出し */}
        <ScrollReveal yOffset={30} duration={600}>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-wider uppercase">
              {t.languages.tag}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t.languages.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
              {t.languages.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 自動マッピングの案内カード */}
        <ScrollReveal yOffset={35} delay={100} duration={650}>
          <div className="max-w-3xl mx-auto mb-8 p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 flex items-start gap-3">
            <Globe className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-blue-900 dark:text-blue-200">
                {t.languages.autoDetectTitle}
              </h3>
              <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                {t.languages.autoDetectDesc}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* 言語一覧グリッド */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-w-5xl mx-auto">
          {languages.map((lang, index) => {
            const isCurrent = currentLang === lang.code;
            const delay = (index % 6) * 60;
            return (
              <ScrollReveal key={lang.code} yOffset={30} delay={delay} duration={600}>
                <button
                  onClick={() => onLangChange(lang.code)}
                  className={`w-full p-3 rounded-lg border text-left transition flex flex-col justify-between ${
                    isCurrent
                      ? 'bg-white dark:bg-gray-800 border-blue-600 dark:border-blue-500 ring-2 ring-blue-500/20 shadow-sm'
                      : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono uppercase text-gray-400 font-semibold">
                      {lang.code}
                    </span>
                    {isCurrent && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
                  </div>

                  <div>
                    <div className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white">
                      {lang.nativeName}
                    </div>
                    <div className="text-[11px] text-gray-500 dark:text-gray-400">
                      {lang.name}
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
