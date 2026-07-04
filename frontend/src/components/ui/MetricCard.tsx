import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface MetricCardProps {
  label: string;
  value: React.ReactNode;
  icon: React.ReactNode;
  detail?: React.ReactNode;
  tone?: 'primary' | 'success' | 'danger' | 'warning' | 'accent';
  featured?: boolean;
}

const toneClasses = {
  primary: 'bg-primary/10 text-primary border-primary/15',
  success: 'bg-success/10 text-success border-success/15',
  danger: 'bg-danger/10 text-danger border-danger/15',
  warning: 'bg-warning/10 text-warning border-warning/15',
  accent: 'bg-accent/10 text-accent border-accent/15',
};

const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  icon,
  detail,
  tone = 'primary',
  featured = false,
}) => (
  <motion.div
    whileHover={{ y: -4 }}
    className={cn(
      'relative overflow-hidden rounded-[1.75rem] border p-6 shadow-premium transition-all duration-300',
      featured
        ? 'premium-gradient border-transparent text-white shadow-primary/25'
        : 'border-border bg-card/85 text-text-primary backdrop-blur-xl'
    )}
  >
    <div className={cn(
      'mb-6 flex h-11 w-11 items-center justify-center rounded-2xl border',
      featured ? 'border-white/15 bg-white/12 text-white' : toneClasses[tone]
    )}>
      {icon}
    </div>
    <p className={cn(
      'text-xs font-black uppercase tracking-[0.16em]',
      featured ? 'text-white/70' : 'text-text-secondary'
    )}>
      {label}
    </p>
    <div className={cn('mt-2 text-3xl font-black tracking-[-0.04em]', featured && 'text-white')}>
      {value}
    </div>
    {detail && (
      <div className={cn('mt-3 text-xs font-bold', featured ? 'text-white/75' : 'text-text-secondary')}>
        {detail}
      </div>
    )}
    <div className={cn(
      'absolute -bottom-14 -right-12 h-32 w-32 rounded-full blur-2xl',
      featured ? 'bg-white/15' : 'bg-primary/8'
    )} />
  </motion.div>
);

export default MetricCard;
