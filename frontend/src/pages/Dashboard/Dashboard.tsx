import React from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet, 
  PiggyBank, 
  CreditCard,
  TrendingUp,
  Filter,
  Calendar,
  Package
} from 'lucide-react';
import { useExpense } from '../../context/ExpenseContext';
import { useAuth } from '../../contexts/AuthContext';
import SummaryCard from '../../components/cards/SummaryCard';
import ExpenseChart from '../../components/charts/ExpenseChart';
import IncomeExpenseChart from '../../components/charts/IncomeExpenseChart';
import TransactionTable from '../../components/tables/TransactionTable';
import Button from '../../components/ui/Button';
import { formatCurrency, cn } from '../../lib/utils';

const Dashboard: React.FC = () => {
  const expenseContext = useExpense();
  const authContext = useAuth();
  
  // Safe extraction with defaults
  const transactions = expenseContext?.transactions || [];
  const categories = expenseContext?.categories || [];
  const bills = expenseContext?.bills || [];
  const user = authContext?.user;

  // Dynamic bill calculations
  const todayDate = new Date('2026-06-18');
  const dueSoonBills = bills.filter(bill => {
    const billDate = new Date(bill.date);
    const diffTime = billDate.getTime() - todayDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 7; // Overdue, Today, or within 7 days
  });

  const getBillStatus = (dateStr: string) => {
    const billDate = new Date(dateStr);
    const diffTime = billDate.getTime() - todayDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'overdue';
    if (diffDays === 0) return 'today';
    return 'upcoming';
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Calculate totals safely
  const totalIncome = transactions
    .filter(t => t?.type === 'income')
    .reduce((sum, t) => sum + (t?.amount || 0), 0);
    
  const totalExpenses = transactions
    .filter(t => t?.type === 'expense')
    .reduce((sum, t) => sum + (t?.amount || 0), 0);
    
  const balance = totalIncome - totalExpenses;
  const savings = totalIncome * 0.2; // Mock savings goal

  // Recent transactions (last 5)
  const recentTransactions = transactions.slice(0, 5);

  // Category Analytics
  const categoryStats = categories.map(cat => {
    const total = transactions
      .filter(t => t?.categoryId === cat?.id && t?.type === 'expense')
      .reduce((sum, t) => sum + (t?.amount || 0), 0);
    return { ...cat, total };
  }).filter(c => c.total > 0).sort((a, b) => b.total - a.total);

  const maxCategoryTotal = Math.max(...categoryStats.map(c => c.total), 1);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="page-stack"
    >
      {/* Welcome Hero */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 premium-gradient p-8 md:p-12 rounded-[2.5rem] text-white shadow-2xl shadow-primary/20 relative overflow-hidden border border-white/10">
        <div className="relative z-10 max-w-2xl">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-4xl md:text-5xl font-black mb-4 tracking-tight"
          >
            {getGreeting()}, {user?.name?.split(' ')[0] || 'Guest'}
          </motion.h1>
          <p className="text-white/80 text-lg font-medium opacity-90 leading-relaxed">
            Today is <span className="text-white font-bold">June 18, 2026</span>. 
            Your financial health score is <span className="text-white font-bold">85/100</span>. 
            You have <span className="text-white font-bold">{dueSoonBills.length} bills</span> due soon.
          </p>
          
          <div className="flex flex-wrap gap-4 mt-8">
            <Button size="lg" className="bg-white text-primary hover:bg-bg-secondary border-none shadow-xl shadow-primary/20 font-bold px-8 rounded-2xl" leftIcon={<Plus size={20} />}>
              Add Expense
            </Button>
            <Button size="lg" variant="secondary" className="bg-white/10 hover:bg-white/20 border-white/20 backdrop-blur-md text-white font-bold px-8 rounded-2xl" leftIcon={<Plus size={20} />}>
              Add Income
            </Button>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        
        {/* Mock Chart Visualization */}
        <div className="hidden lg:block relative z-10 w-48 h-48">
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl">
            <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="62.8" strokeLinecap="round" />
            <text x="50" y="55" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">85%</text>
          </svg>
        </div>
      </div>

      {/* Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-text-primary">
        <SummaryCard
          title="Total Balance"
          amount={formatCurrency(balance)}
          trend={{ value: "12", isPositive: true }}
          icon={<Wallet size={24} />}
          gradient="from-primary to-blue-500"
        />
        <SummaryCard
          title="Monthly Income"
          amount={formatCurrency(totalIncome)}
          trend={{ value: "8", isPositive: true }}
          icon={<ArrowUpRight size={24} />}
          gradient="from-success to-teal-500"
        />
        <SummaryCard
          title="Monthly Expenses"
          amount={formatCurrency(totalExpenses)}
          trend={{ value: "3", isPositive: false }}
          icon={<ArrowDownRight size={24} />}
          gradient="from-danger to-orange-500"
        />
        <SummaryCard
          title="Total Savings"
          amount={formatCurrency(savings)}
          trend={{ value: "5", isPositive: true }}
          icon={<PiggyBank size={24} />}
          gradient="from-amber-500 to-yellow-500"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-text-primary">
        <div className="lg:col-span-2 space-y-8">
          {/* Charts Row - Charts already have internal card styling */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ExpenseChart />
            <IncomeExpenseChart />
          </div>

          {/* Recent Transactions */}
          <div className="section-card overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black text-text-primary">Recent Transactions</h2>
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary-hover font-bold" rightIcon={<ArrowUpRight size={16} />}>
                View All
              </Button>
            </div>
            <TransactionTable 
              transactions={recentTransactions} 
              categories={categories}
            />
          </div>
        </div>

        {/* Sidebar Analytics */}
        <div className="space-y-8">
          {/* Quick Actions */}
          <div className="section-card text-text-primary">
            <h3 className="text-xl font-black text-text-primary mb-8">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Send', icon: ArrowUpRight, color: 'primary' },
                { label: 'Receive', icon: ArrowDownRight, color: 'success' },
                { label: 'Bill Pay', icon: CreditCard, color: 'danger' },
                { label: 'Budget', icon: TrendingUp, color: 'amber' },
              ].map((action) => (
                <button 
                  key={action.label}
                  className="flex flex-col items-center justify-center p-5 rounded-3xl bg-bg-secondary/50 hover:bg-primary/10 transition-all group border border-transparent hover:border-primary/20"
                >
                  <div className={`p-3 rounded-2xl bg-primary/10 text-primary mb-2 group-hover:scale-110 transition-transform`}>
                    <action.icon size={20} />
                  </div>
                  <span className="text-sm font-bold text-text-secondary group-hover:text-primary transition-colors">{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Category Analytics */}
          <div className="section-card">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black text-text-primary">Category Spends</h3>
              <Filter size={18} className="text-text-secondary" />
            </div>
            <div className="space-y-6">
              {categoryStats.length === 0 ? (
                <p className="text-sm text-text-secondary text-center py-4">No data available</p>
              ) : (
                categoryStats.map((cat) => (
                  <div key={cat.id} className="space-y-2 text-text-primary">
                    <div className="flex items-center justify-between text-sm font-bold">
                      <span className="text-text-secondary">{cat.name}</span>
                      <span className="text-text-primary">{formatCurrency(cat.total)}</span>
                    </div>
                    <div className="h-2 w-full bg-bg-secondary rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(cat.total / maxCategoryTotal) * 100}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full bg-primary"
                        style={{ backgroundColor: cat.color || '#6366F1' }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Upcoming Bills */}
          <div className="section-card bg-gradient-to-br from-primary/8 to-card relative overflow-hidden text-text-primary">
            <h3 className="text-xl font-black text-text-primary mb-8 flex items-center gap-2 relative z-10">
              <Calendar size={20} className="text-primary" />
              Upcoming Bills
            </h3>
            <div className="space-y-4 relative z-10">
              {dueSoonBills.length === 0 ? (
                <p className="text-sm text-text-secondary text-center py-4">No upcoming bills</p>
              ) : (
                dueSoonBills.map((bill) => {
                  const status = getBillStatus(bill.date);
                  return (
                    <div key={bill.id} className="flex items-center justify-between p-4 bg-surface rounded-2xl border border-border shadow-sm group hover:border-primary/30 transition-all">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                          status === 'overdue' ? "bg-danger text-white" : 
                          status === 'today' ? "bg-primary text-white" : "bg-bg-secondary text-text-secondary group-hover:bg-primary/10 group-hover:text-primary"
                        )}>
                          <Package size={18} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-text-primary">{bill.name}</p>
                            {status === 'overdue' && <span className="text-[10px] font-black uppercase tracking-widest text-danger bg-danger/10 px-1.5 py-0.5 rounded-md">Overdue</span>}
                            {status === 'today' && <span className="text-[10px] font-black uppercase tracking-widest text-primary bg-primary/10 px-1.5 py-0.5 rounded-md">Due Today</span>}
                          </div>
                          <p className="text-xs text-text-secondary">
                            {new Date(bill.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </p>
                        </div>
                      </div>
                      <span className="font-bold text-text-primary">{formatCurrency(bill.amount)}</span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
