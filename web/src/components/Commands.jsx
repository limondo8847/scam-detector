import React from 'react';
import { Terminal, Shield } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Commands({ t }) {
  return (
    <section id="commands" className="py-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 見出し */}
        <ScrollReveal yOffset={30} duration={600}>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-wider uppercase">
              {t.commands.tag}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t.commands.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
              {t.commands.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* コマンド一覧グリッド */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {t.commands.list.map((cmd, index) => {
            const delay = (index % 3) * 100;
            return (
              <ScrollReveal key={index} yOffset={35} delay={delay} duration={650}>
                <div className="h-full p-4 rounded-lg bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/80 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-2 py-1 rounded border border-blue-200 dark:border-blue-900">
                        <Terminal className="w-3.5 h-3.5 text-blue-500" />
                        <span>{cmd.name}</span>
                      </div>
                      <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <Shield className="w-3 h-3" />
                        {cmd.perm}
                      </span>
                    </div>

                    <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mt-2">
                      {cmd.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
