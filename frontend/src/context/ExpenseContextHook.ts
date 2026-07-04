import { useContext } from 'react';
import { ExpenseContext } from './ExpenseContextDefinition';

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};
