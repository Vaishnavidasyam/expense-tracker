import React from 'react';
import { AIGlassCard } from '../ui/AIGlassCard';
import { motion } from 'framer-motion';

export const GoalAccelerator: React.FC<{ goal: { name: string; progress: number } }> = ({ goal }) => (
  <AIGlassCard className="flex flex-col gap-2">
    <h3 className="text-sm font-semibold text-slate-500">Goal Accelerator</h3>
    <div className="text-2xl font-bold">{goal.name}</div>
    <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${goal.progress}%` }}
        className="h-full bg-indigo-500"
      />
    </div>
    <div className="text-xs text-slate-500">{goal.progress}% reached</div>
  </AIGlassCard>
);
