import React from 'react';

const Heatmap: React.FC = () => {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  
  return (
    <div className="grid grid-cols-7 gap-2">
      {days.map((day) => {
        const intensity = Math.random();
        let bgClass = 'bg-slate-100';
        if (intensity > 0.7) bgClass = 'bg-indigo-600';
        else if (intensity > 0.4) bgClass = 'bg-indigo-400';
        else if (intensity > 0.1) bgClass = 'bg-indigo-200';
        
        return (
          <div
            key={day}
            className={`w-10 h-10 rounded-xl transition-all duration-300 hover:scale-110 hover:shadow-lg ${bgClass}`}
            title={`Day ${day}: Spending Level ${Math.round(intensity * 100)}%`}
          />
        );
      })}
    </div>
  );
};

export default Heatmap;
