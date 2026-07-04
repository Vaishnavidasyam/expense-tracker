import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface AIGlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export const AIGlassCard = ({ children, className, onClick }: AIGlassCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={twMerge(
        'bg-card/85 text-text-primary backdrop-blur-2xl border border-border rounded-[32px] p-8 shadow-premium transition-all duration-300 hover:shadow-premium-hover',
        className
      )}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};
