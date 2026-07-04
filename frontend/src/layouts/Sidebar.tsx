import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Receipt, 
  Tags, 
  Wallet, 
  Target, 
  BarChart3, 
  Sparkles, 
  ScanLine, 
  FileText, 
  Bell, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import logo from '../assets/images/budget.png';

interface SidebarProps {
  isCollapsed: boolean;
  toggleSidebar: () => void;
}

const navSections = [
  {
    label: 'Workspace',
    links: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
      { icon: Receipt, label: 'Transactions', path: '/transactions' },
      { icon: Tags, label: 'Categories', path: '/categories' },
      { icon: Wallet, label: 'Budgets', path: '/budgets' },
      { icon: Target, label: 'Goals', path: '/goals' },
    ],
  },
  {
    label: 'Intelligence',
    links: [
      { icon: BarChart3, label: 'Analytics', path: '/analytics' },
      { icon: Sparkles, label: 'AI Insights', path: '/ai-insights' },
      { icon: ScanLine, label: 'Receipt Scanner', path: '/receipt-scanner' },
      { icon: FileText, label: 'Reports', path: '/reports' },
    ],
  },
  {
    label: 'Account',
    links: [
      { icon: Bell, label: 'Notifications', path: '/notifications' },
      { icon: Settings, label: 'Settings', path: '/settings' },
    ],
  },
];

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-screen z-40 bg-surface/90 backdrop-blur-2xl border-r border-border transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] shadow-2xl flex flex-col",
        isCollapsed ? "w-20" : "w-[280px]"
      )}
    >
      {/* Mesh Gradient Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-transparent pointer-events-none" />

      <div className="flex items-center h-20 px-6 border-b border-border relative z-10 flex-shrink-0">
        <div className={cn("w-10 h-10 premium-gradient rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20 overflow-hidden", isCollapsed ? "mx-auto" : "mr-3")}>
            <img src={logo} alt="SpendWise" className="w-full h-full object-cover" />
        </div>
        {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary flex-1"
            >
              SpendWise
            </motion.span>
        )}
        <button
          onClick={toggleSidebar}
          className="p-2 text-text-secondary hover:text-primary hover:bg-primary/10 rounded-xl transition-all duration-300 ml-auto"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      {/* Nav Links */}
      <nav className="custom-scrollbar flex-1 overflow-y-auto p-4 relative z-10">
        {navSections.map((section) => (
          <div key={section.label} className="mb-5">
            {!isCollapsed && (
              <p className="mb-2 px-3 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary/70">
                {section.label}
              </p>
            )}
            <div className="flex flex-col gap-1.5">
            {section.links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-3 rounded-2xl transition-all duration-300 group relative",
              isActive 
                ? "bg-primary/12 text-primary shadow-sm ring-1 ring-primary/15" 
                : "text-text-secondary hover:text-text-primary hover:bg-bg-secondary"
            )}
          >
            <link.icon size={22} className={cn("min-w-[22px]")} />
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-bold text-sm"
              >
                {link.label}
              </motion.span>
            )}
          </NavLink>
            ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="relative z-10 border-t border-border p-4">
        <div className={cn(
          'flex items-center rounded-2xl border border-border bg-bg-secondary/70 p-2',
          isCollapsed ? 'justify-center' : 'gap-3 px-4'
        )}>
          {!isCollapsed && (
            <>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-black text-text-primary">{user?.name || 'SpendWise User'}</p>
                <p className="truncate text-[10px] font-bold text-text-secondary">{user?.email || 'Premium account'}</p>
              </div>
              <button onClick={handleLogout} className="rounded-xl p-2 text-text-secondary hover:bg-danger/10 hover:text-danger" title="Sign out">
                <LogOut size={17} />
              </button>
            </>
          )}
          {isCollapsed && (
            <button onClick={handleLogout} className="rounded-xl p-2 text-text-secondary hover:bg-danger/10 hover:text-danger" title="Sign out">
                <LogOut size={17} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
