import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Book, HelpCircle, Heart, Music, Tv, MessageCircle, Settings, User, FileText } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Moon, Sun } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { isDarkMode, toggleDarkMode } = useTheme();

  const items = [
    { icon: <Home size={20} />, label: t('nav.home'), path: '/' },
    { icon: <Book size={20} />, label: t('nav.bible'), path: '/bible' },
    { icon: <FileText size={20} />, label: t('home.devotional'), path: '/devotionals' },
    { icon: <HelpCircle size={20} />, label: t('nav.quiz'), path: '/quiz' },
    { icon: <Heart size={20} />, label: t('nav.prayers'), path: '/prayers' },
    { icon: <Music size={20} />, label: t('home.hymns'), path: '/hymns' },
    { icon: <Heart size={20} />, label: t('home.mood_advice'), path: '/mood' },
    { icon: <Tv size={20} />, label: 'Grace for Purpose TV', path: '/tv' },
    { icon: <MessageCircle size={20} />, label: t('contact.title'), path: '/contact' },
    { icon: <User size={20} />, label: t('admin.title'), path: '/admin' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 p-4 transition-colors">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
          G
        </div>
        <h1 className="font-bold text-zinc-900 dark:text-white leading-tight">
          GRACE FOR PURPOSE
        </h1>
      </div>

      <nav className="flex-1 space-y-1">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                isActive
                  ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-500'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800'
              }`
            }
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-4">
        <div className="flex items-center justify-between px-3">
          <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Language</span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="text-xs bg-zinc-100 dark:bg-zinc-800 border-none rounded p-1 outline-none text-zinc-900 dark:text-white"
          >
            <option value="ny">Chinyanja</option>
            <option value="en">English</option>
            <option value="bem">Chibemba</option>
          </select>
        </div>

        <button
          onClick={toggleDarkMode}
          className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
        >
          <span className="text-sm font-medium">Dark Mode</span>
          {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </aside>
  );
};
