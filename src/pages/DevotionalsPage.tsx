import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Calendar, BookOpen, Quote, Sparkles } from 'lucide-react';

export const DevotionalsPage: React.FC = () => {
  const { t } = useLanguage();

  const devotionalImage = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8be36fa6-950c-418c-8492-facf8b2a7071/devotional-icon-8b4e88ef-1781940307311.webp";

  return (
    <div className="space-y-8">
      <div className="relative h-48 md:h-64 rounded-3xl overflow-hidden shadow-lg">
        <img src={devotionalImage} alt="Devotional" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight uppercase">Daily Devotional</h1>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-8">
        <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
          <div className="flex items-center gap-2 text-amber-600 font-bold">
            <Calendar size={20} />
            <span>Leulo, {new Date().toLocaleDateString('ny-MW', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
          <div className="bg-amber-100 dark:bg-amber-900/30 text-amber-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest">
            Today
          </div>
        </div>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <BookOpen className="text-amber-600" /> Verse ya Tsiku
          </h2>
          <div className="bg-zinc-50 dark:bg-zinc-800/50 p-6 rounded-2xl italic font-serif text-lg leading-relaxed border-l-4 border-amber-600">
            "Yehova ndiye mbusa wanga; sindidzasowa. Anandigoneka m'malo a msipu wawisi: Ananditsogolera m'mbali mwa madzi odikirira."
            <div className="mt-4 font-bold text-amber-600 not-italic text-base">— Salimo 23:1-2</div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Sparkles className="text-amber-600" /> Chiphunzitso
          </h2>
          <div className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 space-y-4">
            <p>
              Ambuye ndiye mbusa wathu wamkulu. Iye amadziwa zosowa zathu zonse ndipo amatitsogolera munjira zoyenera. Ngakhale tili pakati pa mayesero, Iye amatipatsa mtendere umene dziko lino silingathe kupereka.
            </p>
            <p>
              Lero, khulupirirani kuti Mulungu akukuyang'anirani. Musachite mantha chifukwa Mbusa wabwino ali nanu nthawi zonse.
            </p>
          </div>
        </section>

        <section className="space-y-4 pt-6 border-t border-zinc-100 dark:border-zinc-800 text-center">
          <div className="flex justify-center mb-4">
            <Quote className="text-amber-600 opacity-20" size={48} />
          </div>
          <h2 className="text-xl font-bold">Pemphero lomaliza</h2>
          <p className="italic text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto leading-relaxed">
            "Ambuye, zikomo chifukwa chondisamalira ngati mbusa. Ndidzipereka m'manja mwanu lero. Nditsogolereni ndipo mundipatse mtendere wanu. Amen."
          </p>
        </section>
      </div>
    </div>
  );
};
