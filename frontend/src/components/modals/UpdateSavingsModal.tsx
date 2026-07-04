import React, { useState } from 'react';import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useExpense } from '../../context/ExpenseContext';
import { type SavingsGoal } from '../../types';

interface UpdateSavingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  goal: SavingsGoal | null;
}

const UpdateSavingsModal: React.FC<UpdateSavingsModalProps> = ({ isOpen, onClose, goal }) => {
  const { updateGoal } = useExpense();
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal || !amount) return;
    
    // Add the new amount to the current total
    const newTotal = goal.currentAmount + parseFloat(amount);
    
    updateGoal({ 
        ...goal, 
        currentAmount: newTotal
    });
    
    setAmount('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Add Savings to ${goal?.name || 'Goal'}`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Amount to Add (₹)"
          type="number"
          placeholder="0.00"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">Update Savings</Button>
        </div>
      </form>
    </Modal>
  );
};

export default UpdateSavingsModal;
