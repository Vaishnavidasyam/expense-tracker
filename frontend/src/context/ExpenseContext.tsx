import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Transaction, Category, Budget, ExpenseState, SavingsGoal, Bill } from '../types';
import { 
  defaultCategories, 
  defaultBudgets, 
  defaultGoals, 
  defaultInsights, 
  defaultTransactions,
  defaultBills
} from './ExpenseConstants';

interface ExtendedExpenseState extends ExpenseState {
  receipts: any[];
  notifications: any[];
}

interface ExpenseContextType extends ExtendedExpenseState {
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  deleteTransaction: (id: string) => void;
  updateTransaction: (transaction: Transaction) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  addBudget: (budget: Omit<Budget, 'id'>) => void;
  updateBudget: (budget: Budget) => void;
  deleteBudget: (id: string) => void;
  addGoal: (goal: Omit<SavingsGoal, 'id'>) => void;
  updateGoal: (goal: SavingsGoal) => void;
  deleteGoal: (id: string) => void;
  addReceipt: (receipt: any) => void;
  markNotificationRead: (id: number) => void;
  deleteNotification: (id: number) => void;
  clearNotifications: () => void;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const ExpenseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ExtendedExpenseState>(() => {
    const saved = localStorage.getItem('expenseData');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          transactions: parsed.transactions || defaultTransactions,
          categories: parsed.categories || defaultCategories,
          budgets: parsed.budgets || defaultBudgets,
          goals: parsed.goals || defaultGoals,
          insights: parsed.insights || defaultInsights,
          bills: parsed.bills || defaultBills,
          receipts: parsed.receipts || [],
          notifications: parsed.notifications || []
        };
      } catch (e) {
        return {
          transactions: defaultTransactions,
          categories: defaultCategories,
          budgets: defaultBudgets,
          goals: defaultGoals,
          insights: defaultInsights,
          bills: defaultBills,
          receipts: [],
          notifications: []
        };
      }
    }
    return {
      transactions: defaultTransactions,
      categories: defaultCategories,
      budgets: defaultBudgets,
      goals: defaultGoals,
      insights: defaultInsights,
      bills: defaultBills,
      receipts: [],
      notifications: []
    };
  });

  useEffect(() => {
    localStorage.setItem('expenseData', JSON.stringify(state));
  }, [state]);

  // Logic to trigger automatic alerts
  useEffect(() => {
    const newAlerts = [...state.notifications];
    let changed = false;
    const today = new Date('2026-06-18');

    // Budget Alerts
    state.budgets.forEach(budget => {
        const spent = state.transactions.filter(t => t.categoryId === budget.categoryId && t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
        const usage = (spent / budget.limit) * 100;
        if (usage >= 90 && !newAlerts.some(n => n.title.includes('Budget Warning') && n.message.includes(budget.categoryId))) {
            newAlerts.push({ id: Date.now() + Math.random(), title: 'Budget Warning', message: `Budget limit for category ${budget.categoryId} is nearly reached (${usage.toFixed(0)}%).`, type: 'danger', category: 'Budget', read: false, time: 'Just now' });
            changed = true;
        }
    });

    // Goal Achievements
    state.goals.forEach(goal => {
        const progress = (goal.currentAmount / goal.targetAmount) * 100;
        if (progress >= 50 && progress < 75 && !newAlerts.some(n => n.title.includes('Goal Milestone') && n.message.includes(goal.name))) {
            newAlerts.push({ id: Date.now() + Math.random(), title: 'Goal Milestone', message: `You've reached 50% of your ${goal.name} goal!`, type: 'success', category: 'Savings', read: false, time: 'Just now' });
            changed = true;
        }
    });

    // Bill Reminders
    state.bills.forEach(bill => {
        const billDate = new Date(bill.date);
        const diffTime = billDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0 && !newAlerts.some(n => n.title.includes('Bill Reminder') && n.message.includes(bill.name))) {
            newAlerts.push({ id: Date.now() + Math.random(), title: 'Bill Reminder', message: `Your ${bill.name} is due today!`, type: 'warning', category: 'Bill', read: false, time: 'Just now' });
            changed = true;
        } else if (diffDays < 0 && !newAlerts.some(n => n.title.includes('Overdue Alert') && n.message.includes(bill.name))) {
            newAlerts.push({ id: Date.now() + Math.random(), title: 'Overdue Alert', message: `Your ${bill.name} was due on ${bill.date}.`, type: 'danger', category: 'Bill', read: false, time: 'Just now' });
            changed = true;
        }
    });

    // Large Transaction Alerts
    state.transactions.filter(t => t.amount > 5000 && t.type === 'expense').forEach(t => {
        if (!newAlerts.some(n => n.title.includes('Large Transaction') && n.message.includes(t.description))) {
            newAlerts.push({ id: Date.now() + Math.random(), title: 'Large Transaction', message: `Unusual spending: ${t.description} for ₹${t.amount}.`, type: 'danger', category: 'Transaction', read: false, time: 'Just now' });
            changed = true;
        }
    });

    if (changed) {
        setState(prev => ({ ...prev, notifications: newAlerts }));
    }
  }, [state.transactions, state.budgets, state.goals, state.bills]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction = { ...transaction, id: Math.random().toString(36).substr(2, 9) };
    setState(prev => ({ ...prev, transactions: [...prev.transactions, newTransaction as Transaction] }));
  };

  const deleteTransaction = (id: string) => {
    setState(prev => ({ ...prev, transactions: prev.transactions.filter(t => t.id !== id) }));
  };

  const updateTransaction = (transaction: Transaction) => {
    setState(prev => ({ ...prev, transactions: prev.transactions.map(t => t.id === transaction.id ? transaction : t) }));
  };

  const addCategory = (category: Omit<Category, 'id'>) => {
    const newCategory = { ...category, id: Math.random().toString(36).substr(2, 9) };
    setState(prev => ({ ...prev, categories: [...prev.categories, newCategory as Category] }));
  };

  const updateCategory = (category: Category) => {
    setState(prev => ({ ...prev, categories: prev.categories.map(c => c.id === category.id ? category : c) }));
  };

  const deleteCategory = (id: string) => {
    setState(prev => ({ ...prev, categories: prev.categories.filter(c => c.id !== id) }));
  };

  const addBudget = (budget: Omit<Budget, 'id'>) => {
    const newBudget = { ...budget, id: Math.random().toString(36).substr(2, 9) };
    setState(prev => ({ ...prev, budgets: [...prev.budgets, newBudget as Budget] }));
  };

  const updateBudget = (budget: Budget) => {
    setState(prev => ({ ...prev, budgets: prev.budgets.map(b => b.id === budget.id ? budget : b) }));
  };

  const deleteBudget = (id: string) => {
    setState(prev => ({ ...prev, budgets: prev.budgets.filter(b => b.id !== id) }));
  };

  const addGoal = (goal: Omit<SavingsGoal, 'id'>) => {
    const newGoal = { ...goal, id: Math.random().toString(36).substr(2, 9) };
    setState(prev => ({ ...prev, goals: [...prev.goals, newGoal as SavingsGoal] }));
  };

  const updateGoal = (goal: SavingsGoal) => {
    setState(prev => ({ ...prev, goals: prev.goals.map(g => g.id === goal.id ? goal : g) }));
  };

  const deleteGoal = (id: string) => {
    setState(prev => ({ ...prev, goals: prev.goals.filter(g => g.id !== id) }));
  };

  const addReceipt = (receipt: any) => {
    const newReceipt = { ...receipt, id: Math.random().toString(36).substr(2, 9) };
    setState(prev => ({ ...prev, receipts: [...prev.receipts, newReceipt] }));
  };

  const markNotificationRead = (id: number) => {
    setState(prev => ({ ...prev, notifications: prev.notifications.map(n => n.id === id ? { ...n, read: true } : n) }));
  };

  const deleteNotification = (id: number) => {
    setState(prev => ({ ...prev, notifications: prev.notifications.filter(n => n.id !== id) }));
  };

  const clearNotifications = () => {
    setState(prev => ({ ...prev, notifications: [] }));
  };

  return (
    <ExpenseContext.Provider
      value={{
        ...state,
        addTransaction,
        deleteTransaction,
        updateTransaction,
        addCategory,
        updateCategory,
        deleteCategory,
        addBudget,
        updateBudget,
        deleteBudget,
        addGoal,
        updateGoal,
        deleteGoal,
        addReceipt,
        markNotificationRead,
        deleteNotification,
        clearNotifications
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};
