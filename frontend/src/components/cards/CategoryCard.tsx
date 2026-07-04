import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Utensils, 
  Car, 
  Home, 
  Film, 
  ShoppingBag, 
  DollarSign, 
  Package,
  type LucideIcon,
  MoreVertical,
  ArrowUpRight,
  Trash2,
  Edit2
} from 'lucide-react';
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

interface CategoryCardProps {
  name: string;
  icon: string;
  color: string;
  totalSpending: number;
  transactionCount: number;
  delay?: number;
  onDelete?: () => void;
  onEdit?: () => void;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ 
  name, 
  icon, 
  color,
  totalSpending,
  transactionCount,
  delay = 0,
  onDelete,
  onEdit
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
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

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ y: -4 }}
      className="bg-card/85 backdrop-blur-xl rounded-3xl p-6 border border-border shadow-premium hover:shadow-premium-hover transition-all group"
    >
      <div className="flex justify-between items-start mb-6">
        <div 
          className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3"
          style={{ backgroundColor: `${color}15`, color: color }}
        >
          <Icon className="w-6 h-6" />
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

      <div className="space-y-1">
        <h3 className="text-lg font-bold text-text-primary">{name}</h3>
        <p className="text-sm font-medium text-text-secondary">{transactionCount} Transactions</p>
      </div>

      <div className="mt-6 flex items-end justify-between">
        <div>
          <p className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-1">Total Spent</p>
          <p className="text-2xl font-black text-text-primary">
            {formatCurrency(totalSpending)}
          </p>
        </div>
        <div 
          className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-secondary group-hover:text-primary group-hover:border-primary/30 transition-all"
        >
          <ArrowUpRight className="w-5 h-5" />
        </div>
      </div>
    </motion.div>
  );
};

export default CategoryCard;
