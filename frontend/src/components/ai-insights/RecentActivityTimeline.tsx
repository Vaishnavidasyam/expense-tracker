import React from 'react';
import { AIGlassCard } from '../ui/AIGlassCard';

export const RecentActivityTimeline: React.FC<{ activities: { title: string; date: string }[] }> = ({ activities }) => (
  <AIGlassCard className="flex flex-col gap-2">
    <h3 className="text-sm font-semibold text-slate-500">Recent Activity</h3>
    {activities.map((act, i) => (
      <div key={i} className="text-xs border-b pb-1">
        <span className="font-medium">{act.title}</span> - {act.date}
      </div>
    ))}
  </AIGlassCard>
);
