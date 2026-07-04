import { AIGlassCard } from '../ui/AIGlassCard';

export const SpendingPatternCards = ({ patterns }: { patterns: any[] }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {patterns.map((pattern, i) => (
        <AIGlassCard key={i} className="p-4">
          <p className="text-xs text-slate-500">{pattern.label}</p>
          <p className="text-xl font-bold">{pattern.value}</p>
        </AIGlassCard>
      ))}
    </div>
  );
};
