import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { formatCurrency } from '../../lib/utils';

const dailyData = [
  { day: '01', amount: 450 },
  { day: '05', amount: 520 },
  { day: '10', amount: 380 },
  { day: '15', amount: 650 },
  { day: '20', amount: 480 },
  { day: '25', amount: 720 },
  { day: '30', amount: 550 },
];

const growthData = [
  { month: 'Jan', savings: 1200 },
  { month: 'Feb', savings: 1500 },
  { month: 'Mar', savings: 1100 },
  { month: 'Apr', savings: 1800 },
  { month: 'May', savings: 2200 },
  { month: 'Jun', savings: 2500 },
];

const categoryData = [
  { name: 'Food', value: 750, color: '#f43f5e' },
  { name: 'Shopping', value: 450, color: '#f59e0b' },
  { name: 'Bills', value: 350, color: '#10b981' },
  { name: 'Transport', value: 280, color: '#3b82f6' },
  { name: 'Entertainment', value: 180, color: '#8b5cf6' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-elevated/95 text-text-primary backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-border">
        <p className="text-xs font-bold text-text-secondary uppercase tracking-widest mb-1">{label || payload[0].name}</p>
        <p className="text-lg font-black text-text-primary">{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

export const DailySpendingChart: React.FC = () => (
  <div className="h-[300px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={dailyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" strokeOpacity={0.7} />
        <XAxis 
          dataKey="day" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: 'var(--text-secondary)', fontSize: 12, fontWeight: 600 }}
          dy={10}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: 'var(--text-secondary)', fontSize: 12, fontWeight: 600 }}
          tickFormatter={(value) => `₹${value}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="amount"
          stroke="#6366f1"
          strokeWidth={3}
          fillOpacity={1}
          fill="url(#colorValue)"
        />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export const MonthlyGrowthChart: React.FC = () => (
  <div className="h-[300px] w-full">
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={growthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" strokeOpacity={0.7} />
        <XAxis 
          dataKey="month" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: 'var(--text-secondary)', fontSize: 12, fontWeight: 600 }}
          dy={10}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: 'var(--text-secondary)', fontSize: 12, fontWeight: 600 }}
          tickFormatter={(value) => `₹${value}`}
        />
        <Tooltip cursor={{ fill: 'var(--muted)', opacity: 0.5 }} content={<CustomTooltip />} />
        <Bar dataKey="savings" radius={[10, 10, 10, 10]} barSize={40}>
          {growthData.map((_, index) => (
            <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#6366f1' : '#8b5cf6'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export const CategoryBreakdownChart: React.FC = () => {
  const total = categoryData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="h-[350px] w-full flex flex-col md:flex-row items-center">
      <div className="h-[250px] w-full md:w-1/2">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="w-full md:w-1/2 space-y-3 px-4">
        {categoryData.map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-sm font-bold text-text-secondary">{item.name}</span>
            </div>
            <div className="text-right">
                <span className="text-sm font-black text-text-primary">{formatCurrency(item.value)}</span>
                <span className="text-xs text-text-secondary ml-2">({Math.round((item.value / total) * 100)}%)</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
