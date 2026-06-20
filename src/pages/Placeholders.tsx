import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const Placeholder: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <div className="w-20 h-20 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center text-4xl">
        ⏳
      </div>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-zinc-500 dark:text-zinc-400">Coming soon / Izi zikubwera posachedwa...</p>
    </div>
  );
};

export const MorePage = () => {
  const { t, setLanguage, language } = useLanguage();
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t('nav.more')}</h1>
      <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800">
          <h2 className="font-bold">Kusintha Chilankhulo (Language)</h2>
        </div>
        <div className="p-4 space-y-2">
          {['ny', 'en', 'bem'].map((l) => (
            <button
              key={l}
              onClick={() => setLanguage(l as any)}
              className={`w-full flex items-center justify-between p-3 rounded-lg ${
                language === l ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-600' : 'hover:bg-zinc-50 dark:hover:bg-zinc-800'
              }`}
            >
              <span className="font-medium">
                {l === 'ny' ? 'Chinyanja' : l === 'en' ? 'English' : 'Chibemba'}
              </span>
              {language === l && <span>✅</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
