import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Settings, PlusCircle, Bell, Users, BarChart3, ShieldCheck, HelpCircle } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { t } = useLanguage();

  const actions = [
    { icon: <PlusCircle />, label: t('admin.add_devotional'), color: 'bg-purple-100 text-purple-600' },
    { icon: <PlusCircle />, label: t('admin.add_quiz'), color: 'bg-green-100 text-green-600' },
    { icon: <PlusCircle />, label: t('admin.add_hymn'), color: 'bg-blue-100 text-blue-600' },
    { icon: <PlusCircle />, label: t('admin.add_prayer'), color: 'bg-rose-100 text-rose-600' },
    { icon: <Bell />, label: 'Kutumiza Notifications', color: 'bg-amber-100 text-amber-600' },
    { icon: <Users />, label: 'User Accounts', color: 'bg-indigo-100 text-indigo-600' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <ShieldCheck className="text-amber-600" /> {t('admin.title')}
        </h1>
        <button className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full">
          <Settings size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/30 rounded-2xl flex items-center justify-center text-amber-600">
            <Users size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">1,240</div>
            <div className="text-xs text-zinc-500 font-medium">Total Users</div>
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center text-green-600">
            <BarChart3 size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">4.8k</div>
            <div className="text-xs text-zinc-500 font-medium">Daily Reads</div>
          </div>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center text-blue-600">
            <HelpCircle size={24} />
          </div>
          <div>
            <div className="text-2xl font-bold">850</div>
            <div className="text-xs text-zinc-500 font-medium">Quizzes Taken</div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-zinc-100 dark:border-zinc-800">
          <h2 className="font-bold">Quick Actions</h2>
        </div>
        <div className="p-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {actions.map((action) => (
            <button
              key={action.label}
              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors text-left"
            >
              <div className={`p-3 rounded-xl ${action.color}`}>
                {React.cloneElement(action.icon as any, { size: 20 })}
              </div>
              <span className="font-bold text-sm">{action.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
