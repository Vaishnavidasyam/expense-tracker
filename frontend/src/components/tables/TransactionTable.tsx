import React from 'react';
import { 
  Edit2, 
  Trash2,
  Utensils, 
  Car, 
  Home, 
  Film, 
  ShoppingBag, 
  DollarSign, 
  Package,
  type LucideIcon 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { type Transaction, type Category } from '../../types';
import { formatCurrency } from '../../lib/utils';

const iconMap: Record<string, LucideIcon> = {
  Utensils,
  Car,
  Home,
  Film,
  ShoppingBag,
  DollarSign,
  Package
};

interface TransactionTableProps {
  transactions: Transaction[];
  categories: Category[];
  onEdit?: (transaction: Transaction) => void;
  onDelete?: (id: string) => void;
}

const TransactionTable: React.FC<TransactionTableProps> = ({ 
  transactions, 
  categories,
  onEdit, 
  onDelete 
}) => {
  const getCategory = (categoryId: string) => {
    return categories.find(c => c.id === categoryId) || {
      name: 'Uncategorized',
      icon: 'Package',
      color: '#94a3b8'
    };
  };

  return (
    <div className="w-full overflow-hidden bg-card/85 rounded-3xl border border-border shadow-premium">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-bg-secondary/45">
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-widest">Transaction</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-widest">Category</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-widest">Date</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-widest">Method</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-widest text-right">Amount</th>
              <th className="px-6 py-4 text-xs font-bold text-text-secondary uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {transactions.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-12 text-center text-text-secondary">
                  No transactions found.
                </td>
              </tr>
            ) : (
              transactions.map((t, index) => {
                const category = getCategory(t.categoryId);
                const Icon = iconMap[category.icon] || Package;
                
                return (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={t.id} 
                    className="group hover:bg-bg-secondary/50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                          style={{ backgroundColor: `${category.color}20`, color: category.color }}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-text-primary">{t.description}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span 
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold"
                        style={{ backgroundColor: `${category.color}15`, color: category.color }}
                      >
                        {category.name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-text-secondary">
                      {new Date(t.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-text-secondary">
                      Bank Transfer
                    </td>
                    <td className={cn(
                      "px-6 py-4 text-right font-black",
                      t.type === 'income' ? "text-success" : "text-text-primary"
                    )}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button 
                          onClick={() => onEdit?.(t)}
                          className="p-2 text-text-secondary hover:text-primary transition-colors rounded-lg hover:bg-primary/10 border border-transparent hover:border-primary/20 dark:hover:border-primary/30"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => onDelete?.(t.id)}
                          className="p-2 text-text-secondary hover:text-danger transition-colors rounded-lg hover:bg-danger/10 border border-transparent hover:border-danger/20 dark:hover:border-danger/30"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
