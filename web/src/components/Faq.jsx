import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Faq({ t, onNavigate }) {
  // アコーディオンの開閉状態（デフォルトで最初の2つを開いた状態）
  const [openIndices, setOpenIndices] = useState([0, 1]);

  const toggleItem = (index) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const faqData = t.faq || {
    tag: 'FAQ',
    title: 'よくある質問',
    subtitle: 'Scam Detector に関するよくあるご質問にお答えします。',
    items: [],
  };

  return (
    <section id="faq" className="py-16 bg-gray-50 dark:bg-gray-900/60 border-b border-gray-200 dark:border-gray-800 transition-colors overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* セクション見出し */}
        <ScrollReveal yOffset={30} duration={600}>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase">
              {faqData.tag}
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {faqData.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-400">
              {faqData.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Q&Aリスト */}
        <div className="space-y-4">
          {faqData.items.map((item, index) => {
            const isOpen = openIndices.includes(index);
            return (
              <ScrollReveal key={index} yOffset={25} delay={index * 60} duration={600}>
                <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 transition-colors shadow-sm overflow-hidden">
                  <button
                    onClick={() => toggleItem(index)}
                    className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-gray-50/80 dark:hover:bg-gray-700/40"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-3.5 pr-4">
                      <HelpCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                        {item.q}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-400 dark:text-gray-500 flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-700/60 bg-gray-50/40 dark:bg-gray-800/40">
                      <div className="pl-8 sm:pl-8.5">
                        <p>{item.a}</p>
                        {item.hasDemoLink && onNavigate && (
                          <div className="mt-3">
                            <button
                              onClick={() => onNavigate('demo')}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                            >
                              <span>{faqData.tryDemoBtn || 'デモページで画像を判定する'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
