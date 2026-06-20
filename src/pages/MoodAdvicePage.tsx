import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MOODS_DATA, MoodAdvice } from '../data/moods';
import { Heart, Book, Sparkles, ChevronLeft } from 'lucide-react';

export const MoodAdvicePage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedMood, setSelectedMood] = useState<MoodAdvice | null>(null);

  const moods = [
    { id: 'anxiety', label: t('mood.anxiety'), icon: '😟', color: 'bg-blue-100 text-blue-600' },
    { id: 'sadness', label: t('mood.sadness'), icon: '😢', color: 'bg-indigo-100 text-indigo-600' },
    { id: 'joy', label: t('mood.joy'), icon: '😊', color: 'bg-amber-100 text-amber-600' },
    { id: 'anger', label: t('mood.anger'), icon: '😠', color: 'bg-red-100 text-red-600' },
    { id: 'fear', label: t('mood.fear'), icon: '😨', color: 'bg-purple-100 text-purple-600' },
    { id: 'faith', label: t('mood.faith'), icon: '🛡️', color: 'bg-green-100 text-green-600' },
    { id: 'hope', label: t('mood.hope'), icon: '🌈', color: 'bg-rose-100 text-rose-600' },
    { id: 'love', label: t('mood.love'), icon: '❤️', color: 'bg-pink-100 text-pink-600' },
  ];

  const handleSelectMood = (moodId: string) => {
    const data = MOODS_DATA.find(m => m.mood === moodId);
    if (data) {
      setSelectedMood(data);
    } else {
      // Mock data if not found
      setSelectedMood({
        mood: moodId,
        verses: [{ reference: 'Salimo 23:1', text: 'Yehova ndiye mbusa wanga; sindidzasowa.' }],
        advice: "Khalani ndi chikhulupiriro kuti Mulungu ali nanu.",
        prayer: "Ambuye, ndidza kwa Inu chifukwa ndikudziwa kuti Inu muli nane. Amen."
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        {selectedMood && (
          <button onClick={() => setSelectedMood(null)} className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full">
            <ChevronLeft size={20} />
          </button>
        )}
        <h1 className="text-2xl font-bold">{t('mood.title')}</h1>
      </div>

      {!selectedMood ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {moods.map((mood) => (
            <button
              key={mood.id}
              onClick={() => handleSelectMood(mood.id)}
              className="flex flex-col items-center justify-center p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-all group"
            >
              <span className="text-4xl mb-3 group-hover:scale-110 transition-transform">{mood.icon}</span>
              <span className="font-bold text-center">{mood.label}</span>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Advice Card */}
          <div className="bg-gradient-to-br from-amber-500 to-amber-600 p-8 rounded-3xl text-white shadow-lg">
            <Sparkles className="mb-4 opacity-50" size={32} />
            <h2 className="text-3xl font-bold mb-4">Uphungu wathu</h2>
            <p className="text-lg opacity-90 leading-relaxed font-medium">
              {selectedMood.advice}
            </p>
          </div>

          {/* Bible Verses */}
          <div className="space-y-4">
            <h3 className="font-bold flex items-center gap-2 text-zinc-600 dark:text-zinc-400 uppercase tracking-widest text-xs">
              <Book size={16} /> Ma Verse a m'Baibulo
            </h3>
            {selectedMood.verses.map((verse, i) => (
              <div key={i} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <p className="text-lg font-serif italic mb-4 leading-relaxed">"{verse.text}"</p>
                <p className="text-amber-600 dark:text-amber-500 font-bold">— {verse.reference}</p>
              </div>
            ))}
          </div>

          {/* Prayer */}
          <div className="space-y-4">
            <h3 className="font-bold flex items-center gap-2 text-zinc-600 dark:text-zinc-400 uppercase tracking-widest text-xs">
              <Heart size={16} /> Pemphero
            </h3>
            <div className="bg-zinc-100 dark:bg-zinc-800/50 p-6 rounded-2xl border-l-4 border-amber-600">
              <p className="text-lg leading-relaxed italic font-serif">
                "{selectedMood.prayer}"
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
