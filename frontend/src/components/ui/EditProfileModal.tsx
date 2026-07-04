import React, { useState } from 'react';
import { AIGlassCard } from './AIGlassCard';
import { X, Save } from 'lucide-react';
import Button from './Button';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: { name: string; email: string; gender: 'male' | 'female' | 'other' }) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('Vaishnavi R');
  const [email, setEmail] = useState('vaishnavi@example.com');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('female');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <AIGlassCard className="w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 rounded-xl p-2 text-text-secondary hover:bg-bg-secondary hover:text-text-primary"><X size={20}/></button>
        <h2 className="text-xl font-black mb-6">Edit Profile</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-text-secondary uppercase mb-1">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-elevated p-3 rounded-xl border border-border text-text-primary outline-none focus:border-primary focus:ring-4 focus:ring-primary/10" />
          </div>
          <div>
            <label className="block text-xs font-bold text-text-secondary uppercase mb-1">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-elevated p-3 rounded-xl border border-border text-text-primary outline-none focus:border-primary focus:ring-4 focus:ring-primary/10" />
          </div>
          <div>
            <label className="block text-xs font-bold text-text-secondary uppercase mb-1">Gender</label>
            <select 
              value={gender} 
              onChange={(e) => setGender(e.target.value as 'male' | 'female' | 'other')}
              className="w-full bg-elevated p-3 rounded-xl border border-border text-text-primary outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 appearance-none"
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        <div className="mt-8 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={() => { onSave({ name, email, gender }); onClose(); }} leftIcon={<Save size={16}/>}>Save Changes</Button>
        </div>
      </AIGlassCard>
    </div>
  );
};
