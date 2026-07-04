import { AIGlassCard } from '../ui/AIGlassCard';

export const Timeline = ({ activities }: { activities: any[] }) => {
  return (
    <AIGlassCard>
      <h3 className="font-bold mb-4">Financial Timeline</h3>
      <div className="space-y-4">
        {activities.map(act => (
          <div key={act.id} className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2" />
            <div>
              <p className="text-sm font-bold">{act.title}</p>
              <p className="text-xs text-slate-500">{act.date}</p>
            </div>
          </div>
        ))}
      </div>
    </AIGlassCard>
  );
};
