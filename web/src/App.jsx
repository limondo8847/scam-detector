import React, { useState, useEffect } from 'react';
import { translations, languages } from './i18n/translations';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import DetectionShowcase from './components/DetectionShowcase';
import ActionSimulator from './components/ActionSimulator';
import Commands from './components/Commands';
import LanguagesSection from './components/Languages';
import Installation from './components/Installation';
import Footer from './components/Footer';
import TermsOfService from './components/TermsOfService';
import PrivacyPolicy from './components/PrivacyPolicy';
import Demo from './components/Demo';
import Faq from './components/Faq';

export default function App() {
  // ページルーティング状態（'home' | 'terms' | 'privacy' | 'demo'）
  const [currentPage, setCurrentPage] = useState(() => {
    const hash = window.location.hash.toLowerCase();
    if (hash === '#terms') return 'terms';
    if (hash === '#privacy') return 'privacy';
    if (hash === '#demo') return 'demo';
    return 'home';
  });

  // 言語状態の初期化（保存設定またはブラウザ言語から判定）
  const [currentLang, setCurrentLang] = useState(() => {
    const saved = localStorage.getItem('scam_detector_lang');
    if (saved && translations[saved]) return saved;

    const browserLangs = (navigator.languages && navigator.languages.length > 0)
      ? navigator.languages
      : [navigator.language || 'ja'];

    for (const rawLang of browserLangs) {
      if (!rawLang) continue;
      const lang = rawLang.toLowerCase();

      if (lang === 'zh-tw' || lang === 'zh-hk' || lang === 'zh-mo' || lang.includes('hant')) {
        if (translations['zh-TW']) return 'zh-TW';
      }
      if (lang.startsWith('zh')) {
        if (translations['zh-CN']) return 'zh-CN';
      }
      if (lang.startsWith('pt')) {
        if (translations['pt-BR']) return 'pt-BR';
      }

      const shortCode = lang.slice(0, 2);
      if (translations[shortCode]) {
        return shortCode;
      }
    }

    return translations['en'] ? 'en' : 'ja';
  });

  // テーマ状態（ダーク/ライト）の初期化
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('scam_detector_theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // ハッシュ変更リスナー（ブラウザの「戻る」「進む」対応）
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#terms') {
        setCurrentPage('terms');
      } else if (hash === '#privacy') {
        setCurrentPage('privacy');
      } else if (hash === '#demo') {
        setCurrentPage('demo');
      } else {
        setCurrentPage('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // テーマ反映
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('scam_detector_theme', theme);
  }, [theme]);

  // 言語および書字方向 (RTL) の反映
  useEffect(() => {
    localStorage.setItem('scam_detector_lang', currentLang);
    const langObj = languages.find(l => l.code === currentLang);
    document.documentElement.lang = currentLang;
    document.documentElement.dir = langObj?.dir || 'ltr';
  }, [currentLang]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLangChange = (langCode) => {
    if (translations[langCode]) {
      setCurrentLang(langCode);
    }
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    if (page === 'terms') {
      window.location.hash = '#terms';
    } else if (page === 'privacy') {
      window.location.hash = '#privacy';
    } else if (page === 'demo') {
      window.location.hash = '#demo';
    } else {
      // ホームの場合
      if (window.location.hash === '#terms' || window.location.hash === '#privacy' || window.location.hash === '#demo') {
        history.pushState(null, '', window.location.pathname);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = translations[currentLang] || translations.ja;

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 transition-colors">
      <Header
        currentLang={currentLang}
        onLangChange={handleLangChange}
        theme={theme}
        onToggleTheme={toggleTheme}
        t={t}
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />

      <main className="flex-1">
        {currentPage === 'terms' && (
          <TermsOfService
            onBack={() => handleNavigate('home')}
            t={t}
            currentLang={currentLang}
          />
        )}

        {currentPage === 'privacy' && (
          <PrivacyPolicy
            onBack={() => handleNavigate('home')}
            t={t}
            currentLang={currentLang}
          />
        )}

        {currentPage === 'demo' && (
          <Demo
            onBack={() => handleNavigate('home')}
            t={t}
          />
        )}

        {currentPage === 'home' && (
          <>
            <Hero t={t} onNavigate={handleNavigate} />
            <Features t={t} />
            <DetectionShowcase t={t} />
            <ActionSimulator t={t} />
            <Commands t={t} />
            <LanguagesSection
              t={t}
              currentLang={currentLang}
              onLangChange={handleLangChange}
            />
            <Installation t={t} />
            <Faq t={t} onNavigate={handleNavigate} />
          </>
        )}
      </main>

      <Footer t={t} onNavigate={handleNavigate} />
    </div>
  );
}
