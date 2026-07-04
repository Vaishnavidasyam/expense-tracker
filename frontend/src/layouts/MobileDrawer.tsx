import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, LogOut } from 'lucide-react';
import logo from '../assets/images/budget.png';
import { 
  LayoutDashboard, 
  Receipt, 
  Tags, 
  Wallet,
  Target, 
  BarChart3 as AnalyticsIcon, 
  Sparkles, 
  ScanLine, 
  FileText, 
  Bell, 
  Settings 
} from 'lucide-react';
import { cn } from '../lib/utils';
import Button from '../components/ui/Button';
import { useAuth } from '../contexts/AuthContext';

interface MobileDrawerProps {
  isOpen: boolean;
  toggleMenu: () => void;
}

const navLinks = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Receipt, label: 'Transactions', path: '/transactions' },
  { icon: Tags, label: 'Categories', path: '/categories' },
  { icon: Wallet, label: 'Budgets', path: '/budgets' },
  { icon: Target, label: 'Goals', path: '/goals' },
  { icon: AnalyticsIcon, label: 'Analytics', path: '/analytics' },
  { icon: Sparkles, label: 'AI Insights', path: '/ai-insights' },
  { icon: ScanLine, label: 'Receipt Scanner', path: '/receipt-scanner' },
  { icon: FileText, label: 'Reports', path: '/reports' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, toggleMenu }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toggleMenu();
    navigate('/login');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleMenu}
            className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm lg:hidden"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 left-0 z-50 w-[280px] bg-surface text-text-primary border-r border-border shadow-2xl lg:hidden flex flex-col"
          >
            <div className="flex items-center justify-between h-20 px-6 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center text-white overflow-hidden">
                  <img src={logo} alt="SpendWise" className="w-full h-full object-cover" />
                </div>
                <span className="text-xl font-bold text-text-primary">SpendWise</span>
              </div>
              <Button variant="ghost" size="sm" onClick={toggleMenu} className="p-2 h-10 w-10">
                <X size={20} />
              </Button>
            </div>

            {/* Links */}
            <nav className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={toggleMenu}
                  className={({ isActive }) => cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                    isActive 
                      ? "text-primary bg-primary/10 font-semibold ring-1 ring-primary/15" 
                      : "text-text-secondary hover:text-text-primary hover:bg-bg-secondary"
                  )}
                >
                  <link.icon size={22} />
                  <span>{link.label}</span>
                </NavLink>
              ))}
            </nav>

            {/* Footer */}
            <div className="p-6 border-t border-border">
              <div className="flex items-center gap-3 mb-6 px-2">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-text-primary truncate">{user?.name || 'Guest'}</p>
                  <p className="text-xs text-text-secondary truncate">{user?.email || 'guest@example.com'}</p>
                </div>
              </div>
              <Button 
                onClick={handleLogout}
                variant="outline" 
                className="w-full justify-start gap-3 border-red-500/20 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10"
              >
                <LogOut size={18} />
                Sign Out
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileDrawer;
