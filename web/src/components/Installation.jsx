import React from 'react';
import { UserPlus, ShieldCheck, Settings, ExternalLink } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const stepIcons = [UserPlus, ShieldCheck, Settings];

export default function Installation({ t }) {
  return (
    <section id="install" className="py-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 transition-colors overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 見出し */}
        <ScrollReveal yOffset={30} duration={600}>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
              {t.installation.tag}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t.installation.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
              {t.installation.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 3ステップ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-10">
          {t.installation.steps.map((step, index) => {
            const Icon = stepIcons[index];
            const delay = index * 150;
            return (
              <ScrollReveal key={index} yOffset={40} delay={delay} duration={700}>
                <div className="h-full p-6 rounded-lg bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/80 relative flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/40 px-2 py-0.5 rounded">
                        STEP {step.num}
                      </span>
                      <div className="p-2 rounded-md bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-2">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* 招待CTA */}
        <ScrollReveal yOffset={25} delay={250} duration={600}>
          <div className="text-center">
            <a
              href="https://discord.com/oauth2/authorize?client_id=1535213121843630160"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 shadow-sm transition"
            >
              <span>{t.installation.inviteBtn}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
