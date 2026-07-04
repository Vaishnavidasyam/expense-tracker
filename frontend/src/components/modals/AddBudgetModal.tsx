import React, { useState } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useExpense } from '../../context/ExpenseContext';

interface AddBudgetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddBudgetModal: React.FC<AddBudgetModalProps> = ({ isOpen, onClose }) => {
  const { categories, addBudget } = useExpense();
  const [categoryId, setCategoryId] = useState(categories[0]?.id || '');
  const [limit, setLimit] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categoryId || !limit) return;
    
    addBudget({
      categoryId,
      limit: parseFloat(limit),
      period: 'monthly'
    });
    
    setLimit('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Budget">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-bold text-text-secondary ml-1">Category</label>
          <select
            className="w-full h-12 bg-elevated border border-border rounded-xl px-4 text-text-primary focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary"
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
          <Button type="submit">Create Budget</Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddBudgetModal;
