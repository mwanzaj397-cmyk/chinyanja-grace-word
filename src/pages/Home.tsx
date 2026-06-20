import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Book, HelpCircle, Heart, Music, Tv, FileText, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HomePage: React.FC = () => {
  const { t } = useLanguage();

  const heroImage = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/8be36fa6-950c-418c-8492-facf8b2a7071/hero-image-46b605b9-1781940307725.webp";

  const quickLinks = [
    { icon: <Book className="text-amber-600" />, label: t('home.daily_reading'), path: '/bible', color: 'bg-amber-100 dark:bg-amber-900/30' },
    { icon: <FileText className="text-purple-600" />, label: t('home.devotional'), path: '/devotionals', color: 'bg-purple-100 dark:bg-purple-900/30' },
    { icon: <Music className="text-blue-600" />, label: t('home.hymns'), path: '/hymns', color: 'bg-blue-100 dark:bg-blue-900/30' },
    { icon: <HelpCircle className="text-green-600" />, label: t('nav.quiz'), path: '/quiz', color: 'bg-green-100 dark:bg-green-900/30' },
  ];

  return (
    <div className="space-y-8 pb-8">
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl">
        <img 
          src={heroImage} 
          alt="Bible" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 md:p-8">
          <h1 className="text-2xl md:text-4xl font-bold text-white mb-2">{t('home.title')}</h1>
          <p className="text-amber-200 text-sm md:text-lg italic font-medium max-w-2xl">
            "{t('home.motto')}"
          </p>
        </div>
      </div>

      {/* Verse of the Day */}
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center gap-2 mb-4">
          <Heart className="text-red-500 fill-red-500" size={20} />
          <h2 className="font-bold text-zinc-900 dark:text-white uppercase tracking-wider text-sm">
            {t('home.verse_of_day')}
          </h2>
        </div>
        <div className="space-y-4">
          <p className="text-lg md:text-xl font-serif text-zinc-800 dark:text-zinc-200 leading-relaxed italic">
            "Pakuti Mulungu anakonda dziko lapansi kotero, kuti anapatsa Mwana wake wobadwa yekha, kuti yense wokhulupirira Iye asatayike, koma akhale nawo moyo wosatha."
          </p>
          <p className="text-amber-600 dark:text-amber-500 font-bold">— Yohane 3:16</p>
        </div>
      </div>

      {/* Quick Links Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {quickLinks.map((link, i) => (
          <Link 
            key={i} 
            to={link.path}
            className="flex flex-col items-center justify-center p-6 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm border border-zinc-200 dark:border-zinc-800 hover:border-amber-500 transition-all group"
          >
            <div className={`p-3 rounded-xl ${link.color} mb-3 group-hover:scale-110 transition-transform`}>
              {link.icon}
            </div>
            <span className="font-bold text-center text-sm">{link.label}</span>
          </Link>
        ))}
      </div>

      {/* Special Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mood Advice */}
        <Link 
          to="/mood"
          className="relative overflow-hidden rounded-2xl h-40 group"
        >
          <div className="absolute inset-0 bg-indigo-600 group-hover:bg-indigo-700 transition-colors" />
          <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
            <Heart className="opacity-50" size={32} />
            <div>
              <h3 className="text-xl font-bold">{t('home.mood_advice')}</h3>
              <p className="text-indigo-100 text-sm">Pezani mtendere m'mawu a Mulungu</p>
            </div>
          </div>
        </Link>

        {/* Prayers */}
        <Link 
          to="/prayers"
          className="relative overflow-hidden rounded-2xl h-40 group"
        >
          <div className="absolute inset-0 bg-rose-600 group-hover:bg-rose-700 transition-colors" />
          <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
            <div className="flex justify-between items-start">
              <span className="text-4xl">🙏</span>
              <ChevronRight className="group-hover:translate-x-1 transition-transform" />
            </div>
            <div>
              <h3 className="text-xl font-bold">{t('prayers.title')}</h3>
              <p className="text-rose-100 text-sm">Kulankhula ndi Atate wathu wa Kumwamba</p>
            </div>
          </div>
        </Link>
      </div>

      {/* TV & Media */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-500 rounded-2xl p-6 text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Tv size={24} />
            <h3 className="text-2xl font-bold text-white">GRACE FOR PURPOSE TV</h3>
          </div>
          <p className="text-amber-50 opacity-90">Onerani mavidiyo, maphunziro a m'Baibulo, ndi ena zambiri.</p>
        </div>
        <Link 
          to="/tv"
          className="bg-white text-amber-600 px-6 py-3 rounded-full font-bold hover:bg-amber-50 transition-colors"
        >
          Onerani Tsopano
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
