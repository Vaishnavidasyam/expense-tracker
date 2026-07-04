import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ChevronRight, ArrowUpRight, MoreVertical, Trash2, Edit2 } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

interface GoalCardProps {
  id: number;
  name: string;
  target: number;
  saved: number;
  deadline: string;
  image: string;
  color: string;
  delay?: number;
  onDelete?: () => void;
  onEdit?: () => void;
  onUpdateSavings?: () => void;
}

const GoalCard: React.FC<GoalCardProps> = ({
  name,
  target,
  saved,
  deadline,
  image,
  delay = 0,
  onDelete,
  onEdit,
  onUpdateSavings
}) => {
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const percentage = Math.min(Math.round((saved / target) * 100), 100);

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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ y: -5 }}
      className="bg-card/90 backdrop-blur-xl rounded-[32px] overflow-hidden border border-border shadow-premium hover:shadow-premium-hover transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row h-full">
        {/* Image Section */}
        <div className="sm:w-2/5 h-48 sm:h-auto relative overflow-hidden">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent sm:hidden" />
          <div className="absolute bottom-4 left-4 sm:hidden">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white border border-white/20">
              {percentage}%
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-black text-text-primary">
                {name}
              </h3>
              <div className="flex items-center gap-2 text-sm text-text-secondary mt-1 font-medium">
                <Calendar className="w-4 h-4" />
                <span>Target: {deadline}</span>
              </div>
            </div>
            <div className="relative" ref={menuRef}>
              <button 
                onClick={() => setShowMenu(!showMenu)}
                className="p-1 text-text-secondary hover:text-text-primary transition-colors"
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
                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-1">Saved</p>
                <p className="text-2xl font-black text-primary">{formatCurrency(saved)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-1">Target</p>
                <p className="text-sm font-bold text-text-secondary">{formatCurrency(target)}</p>
              </div>
            </div>

            <div className="h-3 w-full bg-bg-secondary rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-text-primary px-3 py-1 bg-bg-secondary rounded-full">
                {percentage}% Progress
              </span>
              <ArrowUpRight className="w-5 h-5 text-primary" />
            </div>
          </div>

          <button 
            onClick={onUpdateSavings}
            className="mt-6 w-full py-3.5 bg-primary hover:bg-primary-hover text-white rounded-2xl text-sm font-bold transition-all flex items-center justify-center gap-2 group/btn shadow-lg shadow-primary/20 active:scale-95"
          >
            <span>Update Savings</span>
            <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default GoalCard;
