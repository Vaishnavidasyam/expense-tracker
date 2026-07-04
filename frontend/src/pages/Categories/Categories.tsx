import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, LayoutGrid, Search } from 'lucide-react';
import { useExpense } from '../../context/ExpenseContext';
import CategoryCard from '../../components/cards/CategoryCard';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import AddCategoryModal from '../../components/modals/AddCategoryModal';
import EditCategoryModal from '../../components/modals/EditCategoryModal';
import { type Category } from '../../types';
import PageHeader from '../../components/ui/PageHeader';

const Categories: React.FC = () => {
  const { categories, transactions, deleteCategory } = useExpense();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCategories = useMemo(() => {
    return categories.filter(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [categories, searchQuery]);

  const getCategoryStats = (categoryId: string) => {
    const categoryTransactions = transactions.filter(t => t.categoryId === categoryId);
    const totalSpending = categoryTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    return {
      totalSpending,
      transactionCount: categoryTransactions.length
    };
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="page-stack"
    >
      <PageHeader
        eyebrow="Money organization"
        title="Spending Categories"
        description="Build a clear structure for every expense and understand where your money goes."
        icon={<LayoutGrid className="h-6 w-6" />}
        actions={<Button 
          leftIcon={<Plus className="w-5 h-5" />}
          onClick={() => setIsAddModalOpen(true)}
        >
          Add Category
        </Button>}
      />

      {/* Search & Stats Header */}
      <div className="section-card flex flex-col gap-4 p-4 lg:flex-row">
        <div className="flex-1">
          <Input 
            placeholder="Search categories..."
            leftIcon={<Search className="w-4 h-4" />}
            className="bg-elevated"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 rounded-2xl border border-border bg-elevated px-4 py-2">
          <LayoutGrid className="w-4 h-4 text-primary" />
          <span className="text-sm font-bold text-text-secondary">
            {categories.length} Categories Total
          </span>
        </div>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredCategories.map((category, index) => {
          const stats = getCategoryStats(category.id);
          return (
            <CategoryCard
              key={category.id}
              name={category.name}
              icon={category.icon}
              color={category.color}
              totalSpending={stats.totalSpending}
              transactionCount={stats.transactionCount}
              delay={index * 0.05}
              onDelete={() => deleteCategory(category.id)}
              onEdit={() => {
                setEditingCategory(category);
                setIsEditModalOpen(true);
              }}
            />
          );
        })}
        
        {/* Add New Category Placeholder Card */}
        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: categories.length * 0.05 }}
          onClick={() => setIsAddModalOpen(true)}
          className="group h-full min-h-[220px] border-2 border-dashed border-border rounded-3xl flex flex-col items-center justify-center gap-3 hover:border-primary/50 hover:bg-primary/5 transition-all"
        >
          <div className="w-12 h-12 rounded-2xl bg-bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
            <Plus className="w-6 h-6 text-text-secondary group-hover:text-primary" />
          </div>
          <span className="text-sm font-bold text-text-secondary group-hover:text-primary">Create New Category</span>
        </motion.button>
      </div>

      <AddCategoryModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
      <EditCategoryModal 
        isOpen={isEditModalOpen} 
        onClose={() => { setIsEditModalOpen(false); setEditingCategory(null); }}
        category={editingCategory}
      />
    </motion.div>
  );
};

export default Categories;
