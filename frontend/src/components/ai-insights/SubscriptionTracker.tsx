import { AIGlassCard } from '../ui/AIGlassCard';

export const SubscriptionTracker = ({ subscriptions }: { subscriptions: any[] }) => {
  return (
    <AIGlassCard>
      <h3 className="font-bold mb-4">Subscription Intelligence</h3>
      <div className="space-y-3">
        {subscriptions.map(sub => (
          <div key={sub.id} className="flex justify-between items-center text-sm">
            <span>{sub.name}</span>
            <span className="font-bold">{sub.price}</span>
          </div>
        ))}
      </div>
    </AIGlassCard>
  );
};
