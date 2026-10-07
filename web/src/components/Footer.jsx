import React from 'react';
import { FileText, Lock } from 'lucide-react';

export default function Footer({ t, onNavigate }) {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 text-xs py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">

        {/* 左側：ロゴと説明 */}
        <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
          <div className="flex items-center gap-2.5 font-bold text-gray-900 dark:text-white text-sm">
            <img src="/logo.png" alt="Logo" className="w-6 h-6 rounded-md shadow-sm object-cover" />
            <span>Scam Detector</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 max-w-sm">
            {t.footer.description}
          </p>
        </div>

        {/* 中央：デモ / 利用規約 / プライバシーポリシーリンク */}
        <div className="flex items-center gap-4 sm:gap-6 text-xs font-medium">
          <button
            onClick={() => onNavigate('demo')}
            className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            <span>{t.nav.demo || 'デモ'}</span>
          </button>

          <span className="text-gray-300 dark:text-gray-700">|</span>

          <button
            onClick={() => onNavigate('terms')}
            className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{t.footer.terms || '利用規約'}</span>
          </button>

          <span className="text-gray-300 dark:text-gray-700">|</span>

          <button
            onClick={() => onNavigate('privacy')}
            className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{t.footer.privacy || 'プライバシーポリシー'}</span>
          </button>
        </div>

        {/* 右側：日本製 & コピーライト */}
        <div className="flex flex-col items-center md:items-end gap-1.5 text-center md:text-right">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-gray-500 dark:text-gray-400">
            <svg width="14" height="9" viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_5_2)"><path d="M14 0H0V9H14V0Z" fill="white" /><path d="M6.99995 7.20005C8.54635 7.20005 9.79995 5.99122 9.79995 4.50005C9.79995 3.00888 8.54635 1.80005 6.99995 1.80005C5.45355 1.80005 4.19995 3.00888 4.19995 4.50005C4.19995 5.99122 5.45355 7.20005 6.99995 7.20005Z" fill="#BC002D" /></g>
              <rect x="0.05" y="0.05" width="13.9" height="8.9" rx="1.95" stroke="#8E8E8E" stroke-width="0.1" /><defs><clipPath id="clip0_5_2"><rect width="14" height="9" rx="2" fill="white" /></clipPath></defs></svg>
            <span>{t.footer.madein}</span>
          </div>
          <p className="text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()} Scam Detector. {t.footer.rights}
          </p>
        </div>

      </div>
    </footer>
  );
}
