import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export const MainShell: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 transition-colors">
      <Sidebar />
      <main className="flex-1 pb-20 md:pb-0 relative">
        <div className="max-w-5xl mx-auto min-h-screen p-4 md:p-8">
          <Outlet />
        </div>
        <BottomNav />
      </main>
    </div>
  );
};
