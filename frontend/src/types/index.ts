export type TransactionType = 'income' | 'expense';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  gender?: 'male' | 'female' | 'other';
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  date: string;
}

export interface Budget {
  id: string;
  categoryId: string;
  limit: number;
  period: 'monthly' | 'yearly';
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category?: string;
  image?: string;
}

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  impact: string;
  type: 'saving' | 'spending' | 'budget' | 'prediction';
  score?: number;
  color: string;
  icon: string;
}

export interface Bill {
  id: string;
  name: string;
  amount: number;
  date: string;
  status: 'upcoming' | 'today' | 'overdue';
  category: string;
}

export interface ExpenseState {
  transactions: Transaction[];
  categories: Category[];
  budgets: Budget[];
  goals: SavingsGoal[];
  insights: AIInsight[];
  bills: Bill[];
}
