import { AIGlassCard } from '../ui/AIGlassCard';
import { formatCurrency } from '../../lib/utils';
import type { LucideIcon } from 'lucide-react';

interface KPI {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
}

export const KPIOverview = ({ kpis }: { kpis: KPI[] }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {kpis.map((kpi, i) => (
        <AIGlassCard key={i} className="p-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-xl bg-slate-100 text-${kpi.color}-500`}>
              <kpi.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500">{kpi.label}</p>
              <p className="text-lg font-bold">{formatCurrency(kpi.value)}</p>
            </div>
          </div>
        </AIGlassCard>
      ))}
    </div>
  );
};
