import type { Transaction, Category, Budget, SavingsGoal, AIInsight, Bill } from '../types';

export const defaultCategories: Category[] = [
  { id: '1', name: 'Food', icon: 'Utensils', color: '#ef4444' },
  { id: '2', name: 'Transport', icon: 'Car', color: '#3b82f6' },
  { id: '3', name: 'Housing', icon: 'Home', color: '#10b981' },
  { id: '4', name: 'Entertainment', icon: 'Film', color: '#f59e0b' },
  { id: '5', name: 'Shopping', icon: 'ShoppingBag', color: '#8b5cf6' },
  { id: '6', name: 'Salary', icon: 'DollarSign', color: '#10b981' },
];

export const defaultBudgets: Budget[] = [
  { id: '1', categoryId: '1', limit: 500, period: 'monthly' },
  { id: '2', categoryId: '2', limit: 200, period: 'monthly' },
  { id: '3', categoryId: '4', limit: 150, period: 'monthly' },
];

export const defaultGoals: SavingsGoal[] = [
  {
    id: '1',
    name: 'Dream Vacation',
    targetAmount: 5000,
    currentAmount: 1200,
    deadline: 'Dec 2024',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    name: 'Emergency Fund',
    targetAmount: 10000,
    currentAmount: 4500,
    deadline: 'June 2024',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    name: 'New Tesla',
    targetAmount: 45000,
    currentAmount: 15000,
    deadline: 'Dec 2025',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800',
  },
];

export const defaultInsights: AIInsight[] = [
  {
    id: '1',
    title: 'Subscription Audit',
    description: 'You have 3 entertainment subscriptions you haven\'t used in 30 days. Canceling them could save you $45/month.',
    impact: 'Save $540/year',
    type: 'spending',
    color: 'amber',
    icon: 'AlertCircle',
  },
  {
    id: '2',
    title: 'Savings Opportunity',
    description: 'Based on your income growth, you can increase your "Dream Vacation" goal by $200 monthly without affecting your budget.',
    impact: 'Goal reached 3 months earlier',
    type: 'saving',
    color: 'emerald',
    icon: 'TrendingUp',
  },
  {
    id: '3',
    title: 'Spending Prediction',
    description: 'Based on last year\'s data, your utility bills are expected to rise by 20% next month. Consider adjusting your budget.',
    impact: 'Avoid budget overruns',
    type: 'prediction',
    color: 'indigo',
    icon: 'Zap',
  },
];

export const defaultTransactions: Transaction[] = [
  { id: '1', description: 'Fresh Groceries', amount: 850, type: 'expense', categoryId: '1', date: '2026-06-18T10:30:00.000Z' },
  { id: '2', description: 'Monthly Salary', amount: 85000, type: 'income', categoryId: '6', date: '2026-06-01T09:00:00.000Z' },
  { id: '3', description: 'Fuel Refill', amount: 4500, type: 'expense', categoryId: '2', date: '2026-06-17T18:45:00.000Z' },
  { id: '4', description: 'Dinner at Bistro', amount: 2400, type: 'expense', categoryId: '1', date: '2026-06-16T21:00:00.000Z' },
  { id: '5', description: 'Amazon Shopping', amount: 3200, type: 'expense', categoryId: '5', date: '2026-06-15T14:20:00.000Z' },
];

export const defaultBills: Bill[] = [
  { id: '1', name: 'Netflix Subscription', amount: 1199, date: '2026-06-15', status: 'overdue', category: 'Entertainment' },
  { id: '2', name: 'Spotify Premium', amount: 799, date: '2026-06-18', status: 'today', category: 'Entertainment' },
  { id: '3', name: 'Electricity Bill', amount: 4500, date: '2026-06-22', status: 'upcoming', category: 'Housing' },
  { id: '4', name: 'Internet Bill', amount: 1500, date: '2026-06-25', status: 'upcoming', category: 'Housing' },
];
