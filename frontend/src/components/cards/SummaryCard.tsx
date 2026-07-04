import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SummaryCardProps {
  title: string;
  amount: string;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  icon: React.ReactNode;
  gradient?: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, amount, trend, icon, gradient }) => {
  return (
    <motion.div
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="p-6 bg-card/85 backdrop-blur-xl rounded-[2rem] border border-border shadow-premium hover:shadow-premium-hover transition-all duration-300 relative overflow-hidden group"
    >
      {/* Decorative background shape */}
      <div className={cn(
        "absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-[0.08] group-hover:opacity-15 transition-opacity duration-500 bg-gradient-to-br",
        gradient || "from-primary to-secondary"
      )} />

      <div className="flex items-start justify-between mb-6 relative z-10">
        <div className={cn(
          "p-4 rounded-2xl text-white shadow-lg bg-gradient-to-br",
          gradient || "from-primary to-secondary"
        )}>
          {icon}
        </div>
        
        {trend && (
          <div className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border transition-colors",
            trend.isPositive 
              ? "bg-success/10 text-success border-success/20" 
              : "bg-danger/10 text-danger border-danger/20"
          )}>
            {trend.isPositive ? <TrendingUp size={14} /> : <TrendingDown size={16} />}
            {trend.value}%
          </div>
        )}
      </div>

      <div className="space-y-1 relative z-10">
        <p className="text-sm font-bold text-text-secondary uppercase tracking-widest">{title}</p>
        <h3 className="text-3xl font-black text-text-primary tracking-tighter">
          {amount}
        </h3>
      </div>

      <div className="mt-6 h-1 w-full bg-bg-secondary rounded-full overflow-hidden relative z-10">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: '70%' }}
          transition={{ duration: 1, delay: 0.5 }}
          className={cn("h-full", trend?.isPositive ? "bg-success" : "bg-danger")}
        />
      </div>
    </motion.div>
  );
};

export default SummaryCard;
