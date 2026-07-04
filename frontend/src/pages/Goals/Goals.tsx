import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useExpense } from '../../context/ExpenseContext';
import GoalCard from '../../components/cards/GoalCard';
import { Plus, Target, TrendingUp, ShieldCheck } from 'lucide-react';
import Button from '../../components/ui/Button';
import AddGoalModal from '../../components/modals/AddGoalModal';
import EditGoalModal from '../../components/modals/EditGoalModal';
import UpdateSavingsModal from '../../components/modals/UpdateSavingsModal';
import { type SavingsGoal } from '../../types';
import { formatCurrency } from '../../lib/utils';
import PageHeader from '../../components/ui/PageHeader';
import MetricCard from '../../components/ui/MetricCard';

const Goals: React.FC = () => {
  const { goals, deleteGoal } = useExpense();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isUpdateSavingsModalOpen, setIsUpdateSavingsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<SavingsGoal | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const totalTarget = goals.reduce((acc, goal) => acc + goal.targetAmount, 0);
  const totalSaved = goals.reduce((acc, goal) => acc + goal.currentAmount, 0);
  const totalPercentage = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Future planning"
        title={<>Savings <span className="text-primary">Goals</span></>}
        description={`You are ${totalPercentage}% of the way to your combined savings target. Keep the momentum going.`}
        icon={<Target className="h-6 w-6" />}
        actions={<Button 
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setIsAddModalOpen(true)}
        >
          Create New Goal
        </Button>}
      />

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard label="Total Target" value={formatCurrency(totalTarget)} icon={<Target size={20} />} detail="Combined goal value" />
        <MetricCard tone="success" label="Total Saved" value={formatCurrency(totalSaved)} icon={<TrendingUp size={20} />} detail={`${totalPercentage}% funded`} />
        <MetricCard tone="accent" label="Protection" value="Active" icon={<ShieldCheck size={20} />} detail="Savings tracking enabled" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        {goals.map((goal, index) => (
          <GoalCard
            key={goal.id}
            id={parseInt(goal.id) || index}
            name={goal.name}
            target={goal.targetAmount}
            saved={goal.currentAmount}
            deadline={goal.deadline}
            image={goal.image || 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800'}
            color="indigo"
            delay={index * 0.1}
            onDelete={() => deleteGoal(goal.id)}
            onEdit={() => {
              setEditingGoal(goal);
              setIsEditModalOpen(true);
            }}
            onUpdateSavings={() => {
              setEditingGoal(goal);
              setIsUpdateSavingsModalOpen(true);
            }}
          />
        ))}
      </motion.div>

      {/* Decorative Illustration Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="relative overflow-hidden rounded-[40px] premium-gradient p-8 md:p-12 text-white shadow-premium"
      >
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Master Your Future</h2>
          <p className="text-indigo-100 text-lg mb-8 leading-relaxed">
            Consistent saving is the key to financial freedom. Set your goals, track your progress, 
            and watch your dreams become reality with our smart AI-powered saving suggestions.
          </p>
          <Button variant="secondary" className="bg-white text-indigo-600 hover:bg-indigo-50 border-none px-8 py-4 text-base" onClick={() => setIsAddModalOpen(true)}>
            Start Saving Smarter
          </Button>
        </div>
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-20 hidden md:block">
          <img 
            src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=800" 
            alt="Finance"
            className="w-full h-full object-cover grayscale"
          />
        </div>
      </motion.div>

      <AddGoalModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
      <EditGoalModal 
        isOpen={isEditModalOpen}
        onClose={() => { setIsEditModalOpen(false); setEditingGoal(null); }}
        goal={editingGoal}
      />
      <UpdateSavingsModal 
        isOpen={isUpdateSavingsModalOpen}
        onClose={() => { setIsUpdateSavingsModalOpen(false); setEditingGoal(null); }}
        goal={editingGoal}
      />
    </div>
  );
};

export default Goals;
