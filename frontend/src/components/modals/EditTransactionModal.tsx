import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useExpense } from '../../context/ExpenseContext';
import { type TransactionType, type Category, type Transaction } from '../../types';
import { Plus, Minus, Tag, Type, Calendar, DollarSign, Save } from 'lucide-react';

interface EditTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  transaction: Transaction | null;
}

const EditTransactionModal: React.FC<EditTransactionModalProps> = ({ isOpen, onClose, transaction }) => {
  const { categories, updateTransaction } = useExpense();
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    if (transaction) {
      setDescription(transaction.description);
      setAmount(transaction.amount.toString());
      setType(transaction.type);
      setCategoryId(transaction.categoryId);
      setDate(new Date(transaction.date).toISOString().split('T')[0]);
    }
  }, [transaction]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transaction || !description || !amount || !categoryId || !date) return;

    updateTransaction({
      ...transaction,
      description,
      amount: parseFloat(amount),
      type,
      categoryId,
      date: new Date(date).toISOString(),
    });
    
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Transaction"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} disabled={!description || !amount || !categoryId || !date} leftIcon={<Save size={18} />}>
            Save Changes
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-2 p-1.5 bg-bg-secondary rounded-2xl border border-border">
          <button
            type="button"
            onClick={() => setType('expense')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${
              type === 'expense'
                ? 'bg-elevated text-danger shadow-sm ring-1 ring-border'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Minus className="w-4 h-4" />
            Expense
          </button>
          <button
            type="button"
            onClick={() => setType('income')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-bold transition-all ${
              type === 'income'
                ? 'bg-elevated text-success shadow-sm ring-1 ring-border'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Plus className="w-4 h-4" />
            Income
          </button>
        </div>

        <Input
          label="Description"
          placeholder="e.g. Weekly Groceries"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          leftIcon={<Type className="w-4 h-4" />}
          required
        />

        <Input
          label="Amount"
          type="number"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          leftIcon={<DollarSign className="w-4 h-4" />}
          required
        />

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-text-secondary ml-1">
            Category
          </label>
          <div className="relative group">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary group-focus-within:text-primary transition-colors">
              <Tag className="w-4 h-4" />
            </div>
            <select
              className="w-full h-12 bg-elevated backdrop-blur-sm border border-border rounded-xl pl-11 pr-4 text-text-primary appearance-none focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
            >
              <option value="" disabled>Select a category</option>
              {categories.map((cat: Category) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Input
          label="Date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          leftIcon={<Calendar className="w-4 h-4" />}
          required
        />
      </form>
    </Modal>
  );
};

export default EditTransactionModal;
