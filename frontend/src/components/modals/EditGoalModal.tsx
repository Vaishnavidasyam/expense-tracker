import React, { useState, useEffect } from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useExpense } from '../../context/ExpenseContext';
import { type SavingsGoal } from '../../types';

interface EditGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  goal: SavingsGoal | null;
}

const EditGoalModal: React.FC<EditGoalModalProps> = ({ isOpen, onClose, goal }) => {
  const { updateGoal } = useExpense();
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');
  const [deadline, setDeadline] = useState('');

  useEffect(() => {
    if (goal) {
      setName(goal.name);
      setTargetAmount(goal.targetAmount.toString());
      setCurrentAmount(goal.currentAmount.toString());
      setDeadline(goal.deadline);
    }
  }, [goal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal || !name || !targetAmount || !deadline) return;
    
    updateGoal({ 
        ...goal, 
        name, 
        targetAmount: parseFloat(targetAmount), 
        currentAmount: parseFloat(currentAmount) || 0,
        deadline 
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit Savings Goal">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Goal Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          label="Target Amount (₹)"
          type="number"
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
          required
        />
        <Input
          label="Already Saved (₹)"
          type="number"
          value={currentAmount}
          onChange={(e) => setCurrentAmount(e.target.value)}
        />
        <Input
          label="Deadline"
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          required
        />
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">Update Goal</Button>
        </div>
      </form>
    </Modal>
  );
};

export default EditGoalModal;
