import React from 'react';
import { cn } from '../../lib/utils';

interface PremiumCardProps {
  children: React.ReactNode;
  className?: string;
}

const PremiumCard: React.FC<PremiumCardProps> = ({ children, className }) => {
  return (
    <div className={cn(
      "bg-card/85 text-text-primary backdrop-blur-xl border border-border rounded-[24px] p-6 shadow-premium hover:shadow-premium-hover transition-all duration-300",
      className
    )}>
      {children}
    </div>
  );
};

export default PremiumCard;
