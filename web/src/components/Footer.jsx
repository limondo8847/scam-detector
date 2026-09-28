import React from 'react';
import { Cpu, FileText, Lock } from 'lucide-react';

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

        {/* 右側：アーキテクチャ & コピーライト */}
        <div className="flex flex-col items-center md:items-end gap-1.5 text-center md:text-right">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-gray-500 dark:text-gray-400">
            <Cpu className="w-3.5 h-3.5" />
            <span>{t.footer.architecture}</span>
          </div>
          <p className="text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()} Scam Detector. {t.footer.rights}
          </p>
        </div>

      </div>
    </footer>
  );
}
