import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { PRAYERS_DATA } from '../data/prayers';
import { Heart, ChevronRight, Copy, Share2 } from 'lucide-react';
import { toast } from 'sonner';

export const PrayersPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: 'morning', label: t('prayers.morning'), icon: '🌅' },
    { id: 'afternoon', label: t('prayers.afternoon'), icon: '☀️' },
    { id: 'evening', label: t('prayers.evening'), icon: '🌇' },
    { id: 'night', label: t('prayers.night'), icon: '🌙' },
    { id: 'healing', label: t('prayers.healing'), icon: '🏥' },
    { id: 'protection', label: t('prayers.protection'), icon: '🛡️' },
  ];

  const filteredPrayers = selectedCategory 
    ? PRAYERS_DATA.filter(p => p.category === selectedCategory)
    : [];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Pemphero lakopedwa!');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t('prayers.title')}</h1>

      {!selectedCategory ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="flex items-center justify-between p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-all group"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{cat.icon}</span>
                <span className="font-bold">{cat.label}</span>
              </div>
              <ChevronRight className="text-zinc-400 group-hover:text-amber-500 transition-transform group-hover:translate-x-1" />
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <button 
            onClick={() => setSelectedCategory(null)}
            className="text-amber-600 font-bold flex items-center gap-1"
          >
            ← Bwererani
          </button>
          
          {filteredPrayers.length > 0 ? (
            <div className="space-y-6">
              {filteredPrayers.map((prayer) => (
                <div key={prayer.id} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-4">
                  <h3 className="text-xl font-bold text-amber-600">{prayer.title}</h3>
                  <p className="text-lg leading-relaxed text-zinc-800 dark:text-zinc-200 italic font-serif">
                    "{prayer.text}"
                  </p>
                  <div className="flex items-center gap-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <button 
                      onClick={() => handleCopy(prayer.text)}
                      className="flex items-center gap-2 text-sm text-zinc-500 hover:text-amber-600"
                    >
                      <Copy size={16} /> Koperani
                    </button>
                    <button className="flex items-center gap-2 text-sm text-zinc-500 hover:text-amber-600">
                      <Share2 size={16} /> Gawirani
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <span className="text-4xl block mb-4">🙏</span>
              <p className="text-zinc-500">Palibe mapemphero mgululi panopa.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
