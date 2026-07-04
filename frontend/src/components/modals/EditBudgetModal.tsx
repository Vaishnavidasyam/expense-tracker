import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useExpense } from '../../context/ExpenseContext';
import { type Budget } from '../../types';

interface EditBudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  budget: Budget | null;
}

const EditBudgetModal: React.FC<EditBudgetModalProps> = ({ isOpen, onClose, budget }) => {
  const { categories, updateBudget } = useExpense();
  const [categoryId, setCategoryId] = useState('');
  const [limit, setLimit] = useState('');

  useEffect(() => {
    if (budget) {
      setCategoryId(budget.categoryId);
      setLimit(budget.limit.toString());
    }
  }, [budget]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!budget || !categoryId || !limit) return;
    
    updateBudget({ ...budget, categoryId, limit: parseFloat(limit) });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Budget">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Category</label>
          <select
            className="w-full h-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            required
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <Input
          label="Budget Limit (₹)"
          type="number"
          placeholder="0.00"
          value={limit}
          onChange={(e) => setLimit(e.target.value)}
          required
        />
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">Update Budget</Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditBudgetModal;
