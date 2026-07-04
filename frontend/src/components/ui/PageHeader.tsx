import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

interface PageHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description: string;
  actions?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  actions,
  icon,
  className,
}) => (
  <motion.header
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className={cn(
      'relative overflow-hidden rounded-[2rem] border border-border bg-card/75 px-6 py-7 shadow-premium backdrop-blur-2xl md:px-8',
      className
    )}
  >
    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
    <div className="absolute -right-20 -top-24 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
    <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 items-start gap-4">
        {icon && (
          <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-inner sm:flex">
            {icon}
          </div>
        )}
        <div>
          {eyebrow && (
            <p className="mb-2 text-[11px] font-black uppercase tracking-[0.22em] text-primary">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl font-black tracking-[-0.04em] text-text-primary md:text-4xl">
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-medium leading-6 text-text-secondary md:text-base">
            {description}
          </p>
        </div>
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>}
    </div>
  </motion.header>
);

export default PageHeader;
