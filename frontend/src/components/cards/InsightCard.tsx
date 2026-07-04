import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, AlertCircle, TrendingUp, Zap, Sparkles, BrainCircuit } from 'lucide-react';

const iconMap = {
  AlertCircle,
  TrendingUp,
  Zap,
  Sparkles,
  BrainCircuit
};

interface InsightCardProps {
  title: string;
  description: string;
  impact: string;
  type: string;
  icon: string;
  color: string;
  delay?: number;
}

const InsightCard: React.FC<InsightCardProps> = ({
  title,
  description,
  impact,
  type,
  icon,
  color,
  delay = 0
}) => {
  const Icon = iconMap[icon as keyof typeof iconMap] || Sparkles;

  const colorClasses = {
    amber: 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-900/20 dark:text-amber-400 dark:border-amber-900/30',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-900/30',
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100 dark:bg-indigo-900/20 dark:text-indigo-400 dark:border-indigo-900/30',
    rose: 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-900/20 dark:text-rose-400 dark:border-rose-900/30',
    violet: 'bg-violet-50 text-violet-600 border-violet-100 dark:bg-violet-900/20 dark:text-violet-400 dark:border-violet-900/30',
  };

  const selectedColors = colorClasses[color as keyof typeof colorClasses] || colorClasses.indigo;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.02 }}
      className="relative group cursor-pointer"
    >
      {/* Glowing Effect Background */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r from-${color}-500 to-${color}-600 rounded-[32px] opacity-0 group-hover:opacity-20 blur-xl transition duration-500`} />
      
      <div className="relative bg-card rounded-[32px] p-8 border border-border shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all flex flex-col md:flex-row gap-8">
        <div className={`w-20 h-20 rounded-3xl ${selectedColors} border flex items-center justify-center flex-shrink-0 group-hover:rotate-6 transition-transform duration-500 shadow-inner`}>
          <Icon className="w-10 h-10" />
        </div>
        
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] ${selectedColors} border`}>
              {type}
            </span>
            <span className="px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-[0.2em] bg-bg-secondary text-text-secondary border border-border">
              {impact}
            </span>
          </div>
          
          <h3 className="text-2xl font-black text-text-primary mb-3 tracking-tight group-hover:text-primary transition-colors">
            {title}
          </h3>
          
          <p className="text-text-secondary leading-relaxed mb-6 font-medium text-lg">
            {description}
          </p>
          
          <div className="flex items-center gap-2 text-primary font-black text-sm group-hover:gap-4 transition-all tracking-widest uppercase">
            <span>Analyze further</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default InsightCard;
