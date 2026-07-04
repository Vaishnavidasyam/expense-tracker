import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoreVertical, AlertCircle, Trash2, Edit2, type LucideIcon, Utensils, Car, Home, Film, ShoppingBag, DollarSign, Package } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

const iconMap: Record<string, LucideIcon> = {
  Utensils,
  Car,
  Home,
  Film,
  ShoppingBag,
  DollarSign,
  Package
};

interface BudgetCardProps {
  name: string;
  allocated: number;
  used: number;
  color: string;
  icon?: string;
  delay?: number;
  onDelete?: () => void;
  onEdit?: () => void;
}

const BudgetCard: React.FC<BudgetCardProps> = ({ 
  name, 
  allocated, 
  used, 
  color,
  icon = 'Package',
  delay = 0,
  onDelete,
  onEdit
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const percentage = Math.min((used / allocated) * 100, 100);
  const Icon = iconMap[icon] || Package;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getStatus = (): 'healthy' | 'warning' | 'danger' => {
    if (percentage >= 90) return 'danger';
    if (percentage >= 60) return 'warning';
    return 'healthy';
  };

  const status = getStatus();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20';
      case 'warning': return 'text-amber-500 bg-amber-50 dark:bg-amber-900/20';
      case 'danger': return 'text-rose-500 bg-rose-50 dark:bg-rose-900/20';
      default: return 'text-slate-500 bg-slate-50';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-emerald-500';
      case 'warning': return 'bg-amber-500';
      case 'danger': return 'bg-rose-500';
      default: return 'bg-indigo-500';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ y: -4 }}
      className="bg-card/85 backdrop-blur-xl rounded-3xl p-6 border border-border shadow-premium hover:shadow-premium-hover transition-all group"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${color}15`, color: color }}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-text-primary">{name}</h3>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${getStatusColor(status)}`}>
              {status}
            </span>
          </div>
        </div>
        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 text-text-secondary hover:text-text-primary transition-colors"
          >
            <MoreVertical className="w-5 h-5" />
          </button>
          <AnimatePresence>
            {showMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="absolute right-0 top-full mt-2 w-32 bg-card border border-border rounded-xl shadow-xl z-20 overflow-hidden"
              >
                <button
                  onClick={() => { onEdit?.(); setShowMenu(false); }}
                  className="w-full text-left px-4 py-2 text-sm text-text-primary hover:bg-bg-secondary transition-colors flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" /> Edit
                </button>
                <button
                  onClick={() => { onDelete?.(); setShowMenu(false); }}
                  className="w-full text-left px-4 py-2 text-sm text-danger hover:bg-danger/10 transition-colors flex items-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <p className="text-2xl font-black text-text-primary">{formatCurrency(used)}</p>
            <p className="text-xs text-text-secondary">spent of {formatCurrency(allocated)}</p>
          </div>
          <p className={`text-sm font-bold ${percentage > 90 ? 'text-danger' : 'text-text-secondary'}`}>
            {Math.round(percentage)}%
          </p>
        </div>

        <div className="h-3 w-full bg-bg-secondary rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, delay: delay + 0.2 }}
            className={`h-full rounded-full ${getProgressColor(status)}`}
          />
        </div>

        <div className="flex items-center justify-between text-xs font-medium pt-2">
          <span className="text-text-secondary">Remaining</span>
          <span className={`font-bold ${allocated - used < 0 ? 'text-danger' : 'text-text-primary'}`}>
            {formatCurrency(Math.max(0, allocated - used))}
          </span>
        </div>
      </div>

      {status === 'danger' && (
        <div className="mt-6 p-3 bg-danger/10 border border-danger/20 rounded-2xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-danger" />
          <p className="text-xs text-danger font-medium">
            Exceeded by <span className="font-bold">{formatCurrency(Math.abs(allocated - used))}</span>
          </p>
        </div>
      )}
    </motion.div>
  );
};

export default BudgetCard;
