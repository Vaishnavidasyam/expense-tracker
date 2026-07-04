import React, { useState } from 'react';
import Modal from '../ui/Modal'; // Assuming you have a Modal component
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useExpense } from '../../context/ExpenseContext';

interface AddCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddCategoryModal: React.FC<AddCategoryModalProps> = ({ isOpen, onClose }) => {
  const { addCategory } = useExpense();
  const [name, setName] = useState('');
  const [color, setColor] = useState('#6366f1'); // Default color

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCategory({ name, icon: 'Package', color }); // Defaulting icon to 'Package'
    setName('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Category">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <div className="space-y-2">
          <label className="text-sm font-bold text-text-secondary">Accent Color</label>
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-elevated p-3">
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="h-10 w-14 cursor-pointer rounded-xl border-0 bg-transparent"
            />
            <div>
              <p className="text-sm font-bold text-text-primary">{color.toUpperCase()}</p>
              <p className="text-xs text-text-secondary">Used for category icons and charts</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit">Create Category</Button>
        </div>
      </form>
    </Modal>
  );
};

export default AddCategoryModal;
