import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { MessageCircle, Share2, PlayCircle, Mail, Globe, Send } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { icon: <MessageCircle />, label: 'WhatsApp', color: 'bg-[#25D366]', path: '#' },
    { icon: <Share2 />, label: 'Facebook', color: 'bg-[#1877F2]', path: '#' },
    { icon: <PlayCircle />, label: 'YouTube', color: 'bg-[#FF0000]', path: '#' },
    { icon: <Globe />, label: 'Website', color: 'bg-zinc-800', path: '#' },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">{t('contact.title')}</h1>
        <p className="text-zinc-500">Titsatireni pama social media athu kapena titumizireni uthenga.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.path}
            className={`flex flex-col items-center justify-center p-6 rounded-3xl text-white ${link.color} shadow-lg hover:scale-105 transition-transform`}
          >
            {link.icon}
            <span className="mt-2 font-bold">{link.label}</span>
          </a>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Mail className="text-amber-600" /> Titumizireni Email
        </h2>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Dzina Lanun</label>
            <input type="text" className="w-full p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800 border-none outline-none focus:ring-2 ring-amber-500" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Email</label>
            <input type="email" className="w-full p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800 border-none outline-none focus:ring-2 ring-amber-500" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Uthenga</label>
            <textarea rows={4} className="w-full p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800 border-none outline-none focus:ring-2 ring-amber-500"></textarea>
          </div>
          <button className="w-full py-4 bg-amber-600 text-white rounded-xl font-bold hover:bg-amber-700 transition-colors shadow-lg flex items-center justify-center gap-2">
            <Send size={18} /> Tumizani
          </button>
        </form>
      </div>
    </div>
  );
};
