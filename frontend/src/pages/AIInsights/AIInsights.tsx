import React from 'react';
import { motion } from 'framer-motion';
import { useExpense } from '../../context/ExpenseContext';
import { useAuth } from '../../contexts/AuthContext';
import PremiumCard from '../../components/ui/PremiumCard';
import Counter from '../../components/ui/Counter';
import AIChatAssistant from '../../components/ai-insights/AIChatAssistant';
import { BrainCircuit, CircleDollarSign, Tv, Target, TriangleAlert } from 'lucide-react';

const AIInsights: React.FC = () => {
  const { transactions, goals, budgets } = useExpense();
  const { user } = useAuth();

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalSavings = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const totalBudget = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalBudgetUsed = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0); // Simplified for this view
  const budgetUsage = totalBudget > 0 ? Math.round((totalBudgetUsed / totalBudget) * 100) : 0;
  
  const healthStatus = budgetUsage < 70 ? 'Excellent' : budgetUsage < 90 ? 'Good' : 'Needs Attention';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* AI Hero */}
      <div className="relative overflow-hidden rounded-[48px] bg-[#111536] p-8 md:p-12 text-white shadow-2xl border border-white/10">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-500/20 to-transparent pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600/30 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 shadow-lg">
              <BrainCircuit className="w-7 h-7 text-indigo-300" />
            </div>
            <span className="font-black tracking-[0.2em] uppercase text-xs text-indigo-300">SpendWise AI</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight leading-none">
            Your financial copilot
          </h1>
          <p className="text-indigo-100 text-xl font-medium leading-relaxed max-w-2xl">
            {user?.name ? `${user.name}, your` : 'Your'} finances look healthier this month. AI has analyzed your transactions, budgets, subscriptions, and savings.
          </p>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <PremiumCard>
          <p className="text-sm text-text-secondary font-bold mb-2">Total Income</p>
          <Counter value={totalIncome} prefix="₹" className="text-2xl font-black" />
          <p className="text-xs text-success font-bold mt-2">Up 12% this month</p>
        </PremiumCard>
        <PremiumCard>
          <p className="text-sm text-text-secondary font-bold mb-2">Total Expenses</p>
          <Counter value={totalExpenses} prefix="₹" className="text-2xl font-black" />
          <p className="text-xs text-danger font-bold mt-2">Down 8% this month</p>
        </PremiumCard>
        <PremiumCard>
          <p className="text-sm text-text-secondary font-bold mb-2">Total Savings</p>
          <Counter value={totalSavings} prefix="₹" className="text-2xl font-black" />
          <p className="text-xs text-success font-bold mt-2">Up 18% this month</p>
        </PremiumCard>
        <PremiumCard className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
          <p className="text-sm text-white/80 font-bold mb-2">Budget Health</p>
          <p className="text-2xl font-black text-white">{healthStatus}</p>
          <div className="h-1.5 w-full bg-white/20 rounded-full mt-3 overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: `${budgetUsage}%` }} />
          </div>
        </PremiumCard>
      </div>

      {/* Insights Bento Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <PremiumCard className="lg:col-span-2">
            <div className="icon-tile mb-5"><CircleDollarSign size={21} /></div>
            <h3 className="text-xl font-black mb-3">Savings Opportunity</h3>
            <p className="text-text-secondary text-sm font-medium">You can save ₹2,340 monthly by reducing food delivery expenses.</p>
            <p className="text-primary font-bold text-sm mt-4">Potential Annual Savings: ₹28,000</p>
        </PremiumCard>

        <PremiumCard>
            <div className="icon-tile mb-5"><Tv size={21} /></div>
            <h3 className="text-xl font-black mb-3">Subscription Alert</h3>
            <p className="text-text-secondary text-sm font-medium">3 overlapping subscriptions detected. Save ₹499/month.</p>
        </PremiumCard>

        <PremiumCard>
            <div className="icon-tile mb-5"><Target size={21} /></div>
            <h3 className="text-xl font-black mb-3">Goal Booster</h3>
            <p className="text-text-secondary text-sm font-medium">Reach your Vacation goal 2 months earlier.</p>
        </PremiumCard>

        <PremiumCard>
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-danger/15 bg-danger/10 text-danger"><TriangleAlert size={21} /></div>
            <h3 className="text-xl font-black mb-3">Budget Risk</h3>
            <p className="text-text-secondary text-sm font-medium">Entertainment budget exceeded by 22%.</p>
        </PremiumCard>
      </motion.div>

      {/* AI Chat Assistant */}
      <AIChatAssistant />
    </div>
  );
};

export default AIInsights;
