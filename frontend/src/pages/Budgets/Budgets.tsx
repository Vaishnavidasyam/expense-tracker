import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Target, PieChart, TrendingUp } from 'lucide-react';
import { useExpense } from '../../context/ExpenseContext';
import BudgetCard from '../../components/cards/BudgetCard';
import Button from '../../components/ui/Button';
import AddBudgetModal from '../../components/modals/AddBudgetModal';
import EditBudgetModal from '../../components/modals/EditBudgetModal';
import { type Budget } from '../../types';
import { formatCurrency } from '../../lib/utils';
import PageHeader from '../../components/ui/PageHeader';
import MetricCard from '../../components/ui/MetricCard';

const Budgets: React.FC = () => {
  const { budgets, categories, transactions, deleteBudget } = useExpense();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);

  const getBudgetStats = (categoryId: string) => {
    const categoryTransactions = transactions.filter(
      t => t.categoryId === categoryId && t.type === 'expense'
    );
    return categoryTransactions.reduce((sum, t) => sum + t.amount, 0);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="page-stack"
    >
      <PageHeader
        eyebrow="Monthly planning"
        title="Budget Control"
        description="Set intentional limits, monitor usage, and keep every category aligned with your plan."
        icon={<PieChart className="h-6 w-6" />}
        actions={<Button 
          leftIcon={<Plus className="w-5 h-5" />}
          onClick={() => setIsAddModalOpen(true)}
        >
          Create Budget
        </Button>}
      />

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard featured label="Total Budgeted" value={formatCurrency(budgets.reduce((sum, b) => sum + b.limit, 0))} icon={<PieChart size={20} />} detail="Across all active categories" />
        <MetricCard tone="success" label="Currently Spent" value={formatCurrency(budgets.reduce((sum, b) => sum + getBudgetStats(b.categoryId), 0))} icon={<TrendingUp size={20} />} detail="Live monthly usage" />
        <MetricCard label="Active Budgets" value={budgets.length} icon={<Target size={20} />} detail="Categories under control" />
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.length > 0 ? (
          budgets.map((budget, index) => {
            const category = categories.find(c => c.id === budget.categoryId);
            const spent = getBudgetStats(budget.categoryId);
            
            return (
              <BudgetCard
                key={budget.id}
                name={category?.name || 'Uncategorized'}
                allocated={budget.limit}
                used={spent}
                color={category?.color || '#6366f1'}
                icon={category?.icon}
                delay={index * 0.05}
                onDelete={() => deleteBudget(budget.id)}
                onEdit={() => {
                  setEditingBudget(budget);
                  setIsEditModalOpen(true);
                }}
              />
            );
          })
        ) : (
          <div className="col-span-full py-20 bg-card/70 rounded-[40px] border-2 border-dashed border-border flex flex-col items-center justify-center text-center px-6 shadow-premium">
            <div className="w-20 h-20 bg-card rounded-3xl shadow-sm flex items-center justify-center mb-6">
              <PieChart className="w-10 h-10 text-text-secondary/30" />
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-2">No Budgets Found</h3>
            <p className="text-text-secondary max-w-xs mb-8">
              Start by creating a budget to track your spending limits across categories.
            </p>
            <Button 
              leftIcon={<Plus className="w-5 h-5" />}
              onClick={() => setIsAddModalOpen(true)}
            >
              Create Your First Budget
            </Button>
          </div>
        )}
      </div>

      <AddBudgetModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
      <EditBudgetModal 
        isOpen={isEditModalOpen} 
        onClose={() => { setIsEditModalOpen(false); setEditingBudget(null); }}
        budget={editingBudget}
      />
    </motion.div>
  );
};

export default Budgets;
