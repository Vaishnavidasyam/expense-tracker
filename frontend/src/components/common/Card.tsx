import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const Card: React.FC<CardProps> = ({ children, className, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "bg-card/85 text-text-primary backdrop-blur-xl border border-border rounded-3xl p-6 shadow-premium",
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default Card;
