import React from "react";
import {
  DailySpendingChart,
  MonthlyGrowthChart,
  CategoryBreakdownChart,
} from "../../components/charts/AdvancedCharts";
import { Zap } from "lucide-react";
import { useExpense } from "../../context/ExpenseContext";
import { formatCurrency } from "../../lib/utils";
import PremiumCard from "../../components/ui/PremiumCard";
import Counter from "../../components/ui/Counter";
import PageHeader from "../../components/ui/PageHeader";
import { BarChart3 } from "lucide-react";

const Analytics: React.FC = () => {
  const { transactions } = useExpense();

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalSavings = totalIncome - totalExpenses;

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Performance overview"
        title="Financial Intelligence"
        description="Understand spending habits, monitor savings growth, and discover actionable financial signals."
        icon={<BarChart3 className="h-6 w-6" />}
      />

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <PremiumCard>
          <p className="text-sm text-text-secondary font-bold mb-2">Total Income</p>
          <Counter
            value={totalIncome}
            prefix="₹"
            className="text-2xl font-black"
          />
          <p className="text-xs text-emerald-500 font-bold mt-2">↑ +12%</p>
        </PremiumCard>
        <PremiumCard>
          <p className="text-sm text-text-secondary font-bold mb-2">
            Total Expenses
          </p>
          <Counter
            value={totalExpenses}
            prefix="₹"
            className="text-2xl font-black"
          />
          <p className="text-xs text-rose-500 font-bold mt-2">↓ -8%</p>
        </PremiumCard>
        <PremiumCard>
          <p className="text-sm text-text-secondary font-bold mb-2">Total Savings</p>
          <Counter
            value={totalSavings}
            prefix="₹"
            className="text-2xl font-black"
          />
          <p className="text-xs text-emerald-500 font-bold mt-2">↑ +18%</p>
        </PremiumCard>
        <PremiumCard className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
          <p className="text-sm text-white/80 font-bold mb-2">Monthly Surplus</p>
          <p className="text-4xl font-black text-white">{formatCurrency(totalIncome - totalExpenses)}</p>
          <div className="h-1.5 w-full bg-white/20 rounded-full mt-3 overflow-hidden">
            <div 
              className="h-full bg-white rounded-full" 
              style={{ width: `${totalIncome > 0 ? Math.min(Math.max(((totalIncome - totalExpenses) / totalIncome) * 100, 0), 100) : 0}%` }}
            />
          </div>
        </PremiumCard>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <PremiumCard>
          <h2 className="text-xl font-black mb-6">Spending Trend</h2>
          <DailySpendingChart />
        </PremiumCard>
        <PremiumCard className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="text-amber-300" />
            <h2 className="text-xl font-black">AI Financial Insights</h2>
          </div>
          <div className="space-y-3">
            <div className="p-3 bg-white/10 rounded-xl text-sm font-medium">
              ⚡ You spent 15% less on food.
            </div>
            <div className="p-3 bg-white/10 rounded-xl text-sm font-medium">
              ⚡ Shopping expenses reduced by 9%.
            </div>
            <div className="p-3 bg-white/10 rounded-xl text-sm font-medium">
              ⚡ Potential monthly savings: ₹4,500
            </div>
          </div>
        </PremiumCard>
      </div>

      {/* Category Breakdown & Budget */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <PremiumCard>
          <h2 className="text-xl font-black mb-6">Category Breakdown</h2>
          <CategoryBreakdownChart />
        </PremiumCard>
        <PremiumCard>
          <h2 className="text-xl font-black mb-6">Savings Growth</h2>
          <MonthlyGrowthChart />
        </PremiumCard>
      </div>
    </div>
  );
};

export default Analytics;
