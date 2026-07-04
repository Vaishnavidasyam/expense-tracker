import React from 'react';
import { motion } from 'framer-motion';

interface PremiumGlassCardProps {
  children: React.ReactNode;
  className?: string;
}

const PremiumGlassCard: React.FC<PremiumGlassCardProps> = ({ children, className = '' }) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`bg-card/85 text-text-primary backdrop-blur-2xl border border-border rounded-[28px] p-8 shadow-premium hover:shadow-premium-hover transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default PremiumGlassCard;
