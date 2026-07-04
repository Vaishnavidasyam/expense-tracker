import React from 'react';
import { AIGlassCard } from '../ui/AIGlassCard';

export const BudgetOptimizer: React.FC = () => (
  <AIGlassCard className="flex flex-col gap-2">
    <h3 className="text-sm font-semibold text-slate-500">Budget Optimizer</h3>
    <p className="text-xs text-slate-600">AI suggests reducing dining expenses by 10%.</p>
    <div className="flex justify-between text-xs mt-2">
      <span>Dining</span>
      <span>₹5,000 / ₹10,000</span>
    </div>
  </AIGlassCard>
);
