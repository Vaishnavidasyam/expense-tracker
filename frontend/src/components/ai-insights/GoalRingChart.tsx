import { AIGlassCard } from '../ui/AIGlassCard';

export const GoalRingChart = ({ goal }: { goal: any }) => {
  return (
    <AIGlassCard className="flex flex-col items-center justify-center">
      <h3 className="font-bold mb-2">Goal: {goal.name}</h3>
      <div className="w-32 h-32 rounded-full border-8 border-indigo-500 flex items-center justify-center">
        <span className="font-bold text-lg">{Math.round(goal.progress)}%</span>
      </div>
    </AIGlassCard>
  );
};
