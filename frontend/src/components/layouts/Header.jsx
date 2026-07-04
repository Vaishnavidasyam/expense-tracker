import React, { useState } from 'react';
import { Bell, Search, Moon, Sun } from 'lucide-react';
import NotificationCenter from '../notifications/NotificationCenter';

const Header = () => {
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  return (
    <header className="flex items-center justify-between mb-12 relative z-30">
      <div className="relative w-full max-w-md hidden md:block">
         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
         <input 
            type="text" 
            placeholder="Search transactions, goals, or reports..." 
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-premium-card border border-slate-200 dark:border-premium-border font-bold text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
         />
      </div>

      <div className="flex items-center gap-4 ml-auto">
         <button 
            onClick={() => setIsDark(!isDark)}
            className="p-4 rounded-2xl bg-white dark:bg-premium-card border border-slate-200 dark:border-premium-border text-slate-600 dark:text-slate-400 hover:scale-105 transition-transform"
         >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
         </button>
         
         <button 
            onClick={() => setIsAlertOpen(true)}
            className="p-4 rounded-2xl bg-white dark:bg-premium-card border border-slate-200 dark:border-premium-border text-slate-600 dark:text-slate-400 hover:scale-105 transition-transform relative"
         >
            <Bell size={20} />
            <div className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 border-2 border-white dark:border-premium-dark rounded-full" />
         </button>
      </div>

      <NotificationCenter isOpen={isAlertOpen} onClose={() => setIsAlertOpen(false)} />
    </header>
  );
};

export default Header;
