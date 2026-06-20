import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { HYMNS_DATA, Hymn } from '../data/hymns';
import { Search, Music, Play, Pause, ChevronLeft, ChevronRight, Share2, Download } from 'lucide-react';

export const HymnsPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedHymn, setSelectedHymn] = useState<Hymn | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);

  const filteredHymns = HYMNS_DATA.filter(h => 
    h.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    h.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        {selectedHymn && (
          <button onClick={() => setSelectedHymn(null)} className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full">
            <ChevronLeft size={20} />
          </button>
        )}
        <h1 className="text-2xl font-bold">{t('hymns.title')}</h1>
      </div>

      {!selectedHymn ? (
        <div className="space-y-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input
              type="text"
              placeholder="Fufuzani nyimbo..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 outline-none focus:border-amber-500 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 gap-3">
            {filteredHymns.map((hymn) => (
              <button
                key={hymn.id}
                onClick={() => setSelectedHymn(hymn)}
                className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center gap-4 hover:border-amber-500 transition-all group shadow-sm"
              >
                <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center text-amber-600">
                  <Music size={24} />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="font-bold">{hymn.title}</h3>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider">{hymn.category}</p>
                </div>
                <ChevronRight className="text-zinc-400 group-hover:translate-x-1 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-amber-100 dark:bg-amber-900/30 rounded-3xl flex items-center justify-center text-amber-600 mx-auto">
              <Music size={40} />
            </div>
            <div>
              <h2 className="text-3xl font-bold">{selectedHymn.title}</h2>
              <p className="text-amber-600 font-medium uppercase tracking-widest text-sm mt-1">{selectedHymn.category}</p>
            </div>
          </div>

          {/* Audio Player UI */}
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-md">
            <div className="flex items-center justify-center gap-8">
              <button className="text-zinc-400 hover:text-amber-600 transition-colors">
                <Download size={24} />
              </button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-16 h-16 bg-amber-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-amber-700 transition-all transform active:scale-90"
              >
                {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
              </button>
              <button className="text-zinc-400 hover:text-amber-600 transition-colors">
                <Share2 size={24} />
              </button>
            </div>
            <div className="mt-6 space-y-2">
              <div className="h-1 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div className={`h-full bg-amber-600 transition-all duration-1000 ${isPlaying ? 'w-1/2' : 'w-0'}`}></div>
              </div>
              <div className="flex justify-between text-[10px] text-zinc-500 font-bold">
                <span>0:00</span>
                <span>3:45</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Lyrics / Mau a Nyimbo</h3>
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <p className="text-lg leading-loose font-medium text-center whitespace-pre-line">
                {selectedHymn.lyrics}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
