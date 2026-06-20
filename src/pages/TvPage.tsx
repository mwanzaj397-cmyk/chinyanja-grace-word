import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Tv, Play, PlayCircle, Radio } from 'lucide-react';

export const TvPage: React.FC = () => {
  const { t } = useLanguage();

  const videos = [
    { id: '1', title: "Bible Teaching - Faith", thumbnail: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=400&q=80", duration: "12:45" },
    { id: '2', title: "Morning Prayer Service", thumbnail: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=400&q=80", duration: "45:20" },
    { id: '3', title: "Christian Hymns Collection", thumbnail: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=400&q=80", duration: "1:20:00" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2">
        <Tv className="text-amber-600" /> GRACE FOR PURPOSE TV
      </h1>

      <div className="bg-zinc-900 rounded-3xl overflow-hidden aspect-video relative group cursor-pointer shadow-xl">
        <img 
          src="https://images.unsplash.com/photo-1515378960530-7c0da6231fb1?auto=format&fit=crop&w=800&q=80" 
          alt="Live Stream" 
          className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <div className="w-20 h-20 bg-amber-600 rounded-full flex items-center justify-center shadow-2xl group-hover:bg-amber-500 transition-colors">
            <Play size={40} className="ml-1" fill="currentColor" />
          </div>
          <div className="mt-4 flex items-center gap-2 bg-red-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest animate-pulse">
            <Radio size={14} /> Live Streaming
          </div>
          <h2 className="mt-2 text-xl font-bold">Uthenga wa Tsiku ndi Tsiku</h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {videos.map((vid) => (
          <div key={vid.id} className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow group">
            <div className="aspect-video relative overflow-hidden">
              <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">
                {vid.duration}
              </div>
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <PlayCircle className="text-white" size={48} />
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold line-clamp-1">{vid.title}</h3>
              <p className="text-xs text-zinc-500 mt-1">Grace for Purpose Ministries</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
