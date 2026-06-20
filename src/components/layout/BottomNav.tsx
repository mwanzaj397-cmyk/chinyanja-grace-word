import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Book, HelpCircle, Heart, Menu } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export const BottomNav: React.FC = () => {
  const { t } = useLanguage();

  const items = [
    { icon: <Home size={24} />, label: t('nav.home'), path: '/' },
    { icon: <Book size={24} />, label: t('nav.bible'), path: '/bible' },
    { icon: <HelpCircle size={24} />, label: t('nav.quiz'), path: '/quiz' },
    { icon: <Heart size={24} />, label: t('nav.prayers'), path: '/prayers' },
    { icon: <Menu size={24} />, label: t('nav.more'), path: '/more' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 flex justify-around items-center h-16 md:hidden z-50">
      {items.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center w-full h-full transition-colors ${
              isActive ? 'text-amber-600 dark:text-amber-500' : 'text-zinc-500 dark:text-zinc-400'
            }`
          }
        >
          {item.icon}
          <span className="text-[10px] mt-1 font-medium">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
};
