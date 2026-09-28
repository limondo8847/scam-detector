import React, { useState } from 'react';
import { Globe, Moon, Sun, Menu, X, ExternalLink } from 'lucide-react';
import { languages } from '../i18n/translations';

export default function Header({
  currentLang,
  onLangChange,
  theme,
  onToggleTheme,
  t,
  onNavigate,
  currentPage = 'home',
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const navLinks = [
    { href: '#features', label: t.nav.features },
    { href: '#showcase', label: t.nav.showcase },
    { href: '#simulator', label: t.nav.simulator },
    { href: '#commands', label: t.nav.commands },
    { href: '#languages', label: t.nav.languages },
    { href: '#install', label: t.nav.install },
    { href: '#faq', label: t.nav.faq || 'FAQ' },
    { href: '#demo', label: t.nav.demo || 'Demo', isPage: true },
  ];

  const currentLangObj = languages.find(l => l.code === currentLang) || languages[0];

  const handleNavClick = (e, link) => {
    if (link.isPage || link.href === '#demo') {
      e.preventDefault();
      onNavigate('demo');
      return;
    }
    if (currentPage !== 'home') {
      e.preventDefault();
      onNavigate('home');
      setTimeout(() => {
        const target = document.querySelector(link.href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    onNavigate('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-200 dark:border-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">

        {/* ロゴ（クリックでホームへ戻る） */}
        <button
          onClick={handleLogoClick}
          className="flex items-center gap-2.5 font-bold text-lg tracking-tight text-left"
        >
          <img
            src="/logo.png"
            alt="Scam Detector Logo"
            className="w-8 h-8 rounded-lg shadow-sm object-cover"
          />
          <span className="text-gray-900 dark:text-white">Scam Detector</span>
        </button>

        {/* デスクトップナビゲーション */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link)}
              className={`transition-colors ${
                (currentPage === 'demo' && link.href === '#demo')
                  ? 'text-blue-600 dark:text-blue-400 font-semibold'
                  : 'hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* 右側操作エリア（言語切替、テーマ切替、CTAボタン） */}
        <div className="hidden sm:flex items-center gap-3">

          {/* 言語セレクター */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              aria-label="Change Language"
            >
              <Globe className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              <span>{currentLangObj.nativeName}</span>
            </button>

            {langDropdownOpen && (
              <div
                className="absolute right-0 mt-2 w-44 max-h-72 overflow-y-auto rounded-md shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 py-1 text-xs z-50"
                onClick={() => setLangDropdownOpen(false)}
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => onLangChange(lang.code)}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-blue-50 dark:hover:bg-gray-700 ${currentLang === lang.code
                        ? 'font-bold text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300'
                      }`}
                  >
                    <span>{lang.nativeName}</span>
                    <span className="text-gray-400 uppercase text-[10px]">{lang.code}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ダーク・ライトモード切替 */}
          <button
            onClick={onToggleTheme}
            className="p-1.5 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-gray-600" />}
          </button>

          {/* Discord追加ボタン */}
          <a
            href="https://discord.com/oauth2/authorize?client_id=1535213121843630160"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            <span>{t.nav.addToDiscord}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* モバイルハンバーガーメニューボタン */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={onToggleTheme}
            className="p-1.5 rounded-md border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* モバイルメニュー展開時 */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-gray-200 dark:border-gray-800 px-4 pt-2 pb-4 space-y-2 bg-white dark:bg-gray-900">
          <div className="flex flex-col space-y-2 pt-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  handleNavClick(e, link);
                  setMobileMenuOpen(false);
                }}
                className={`px-2 py-1 text-sm font-medium transition-colors ${
                  (currentPage === 'demo' && link.href === '#demo')
                    ? 'text-blue-600 dark:text-blue-400 font-semibold'
                    : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-gray-200 dark:border-gray-800">
            <div className="text-xs font-semibold text-gray-500 mb-2">言語選択 / Language:</div>
            <div className="grid grid-cols-2 gap-1 max-h-40 overflow-y-auto text-xs">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    onLangChange(lang.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`p-1.5 text-left rounded ${currentLang === lang.code
                      ? 'bg-blue-50 text-blue-600 dark:bg-gray-800 dark:text-blue-400 font-bold'
                      : 'text-gray-700 dark:text-gray-300'
                    }`}
                >
                  {lang.nativeName}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3">
            <a
              href="https://discord.com"
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded bg-blue-600 text-white"
            >
              <span>{t.nav.addToDiscord}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
