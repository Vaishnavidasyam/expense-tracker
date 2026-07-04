import React from 'react';
import { AIGlassCard } from '../ui/AIGlassCard';

export const ExpenseForecast: React.FC = () => (
  <AIGlassCard className="flex flex-col gap-2">
    <h3 className="text-sm font-semibold text-slate-500">Expense Forecast</h3>
    <div className="h-16 flex items-end gap-1">
      {[40, 60, 50, 80].map((h, i) => (
        <div key={i} className="flex-1 bg-indigo-200" style={{ height: `${h}%` }} />
      ))}
    </div>
    <p className="text-xs text-slate-500">Projecting +10% spending next month.</p>
  </AIGlassCard>
);
