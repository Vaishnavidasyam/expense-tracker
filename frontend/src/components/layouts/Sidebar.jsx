import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ReceiptText, 
  Target, 
  BarChart3, 
  Sparkles,
  Users,
  Settings,
  LogOut,
  FileText,
  ScanLine,
  Calendar as CalendarIcon
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { cn } from '../../lib/utils';
import logo from '../../assets/images/budget.png';

const Sidebar = () => {
  const { logout, user } = useAuth();

  const menuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Transactions', icon: ReceiptText, path: '/transactions' },
    { label: 'Budgets', icon: BarChart3, path: '/budgets' },
    { label: 'Savings Goals', icon: Target, path: '/savings' },
    { label: 'AI Advisor', icon: Sparkles, path: '/ai-advisor' },
    { label: 'Financial Calendar', icon: CalendarIcon, path: '/calendar' },
    { label: 'Family Hub', icon: Users, path: '/family' },
    { label: 'Reports', icon: FileText, path: '/reports' },
    { label: 'Receipt Vault', icon: ScanLine, path: '/receipts' },
  ];

  return (
    <aside className="fixed left-0 top-0 w-64 h-screen bg-white dark:bg-premium-dark border-r border-slate-200 dark:border-premium-border p-6 flex flex-col z-40">
      <div className="flex items-center gap-3 font-bold text-2xl tracking-tighter mb-12 dark:text-white">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20 overflow-hidden">
          <img src={logo} alt="SpendWise" className="w-full h-full object-cover" />
        </div>
        SpendWise
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto pr-2 custom-scrollbar">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all",
              isActive 
                ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/20" 
                : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5"
            )}
          >
            <item.icon size={20} />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="pt-6 border-t border-slate-200 dark:border-premium-border space-y-1">
        <NavLink
          to="/settings"
          className={({ isActive }) => cn(
            "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all",
            isActive 
              ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900" 
              : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5"
          )}
        >
          <Settings size={20} />
          Settings
        </NavLink>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>

      <div className="mt-8 p-4 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center font-bold text-indigo-600">
               {user?.name?.[0] || 'U'}
            </div>
            <div className="overflow-hidden">
               <p className="text-sm font-black dark:text-white truncate">{user?.name || 'User'}</p>
               <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Enterprise Plan</p>
            </div>
         </div>
      </div>
    </aside>
  );
};

export default Sidebar;
