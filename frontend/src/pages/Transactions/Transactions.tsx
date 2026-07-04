import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Download, 
  Plus, 
  Calendar as CalendarIcon,
  ChevronDown,
  FileText
} from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useExpense } from '../../context/ExpenseContext';
import TransactionTable from '../../components/tables/TransactionTable';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import AddTransactionModal from '../../components/modals/AddTransactionModal';
import EditTransactionModal from '../../components/modals/EditTransactionModal';
import PageHeader from '../../components/ui/PageHeader';
import { type Transaction } from '../../types';

const Transactions: React.FC = () => {
  const { transactions, categories, deleteTransaction } = useExpense();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const matchesSearch = t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           t.amount.toString().includes(searchQuery);
      const matchesCategory = selectedCategory === 'all' || t.categoryId === selectedCategory;
      const matchesDate = (!dateRange.start || new Date(t.date) >= new Date(dateRange.start)) &&
                         (!dateRange.end || new Date(t.date) <= new Date(dateRange.end));
      
      return matchesSearch && matchesCategory && matchesDate;
    });
  }, [transactions, searchQuery, selectedCategory, dateRange]);

  const handleExportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const csvContent = [
      headers.join(','),
      ...filteredTransactions.map(t => {
        const category = categories.find(c => c.id === t.categoryId)?.name || 'Uncategorized';
        const formattedDate = new Date(t.date).toLocaleDateString('en-IN');
        return `${formattedDate},${t.description},${category},${t.type},${t.amount}`;
      })
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'transactions.csv';
    link.click();
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.text('Transactions Report', 14, 15);
    
    const tableData = filteredTransactions.map(t => {
      const category = categories.find(c => c.id === t.categoryId)?.name || 'Uncategorized';
      return [
        new Date(t.date).toLocaleDateString(),
        t.description,
        category,
        t.type,
        t.amount.toString()
      ];
    });

    autoTable(doc, {
      head: [['Date', 'Description', 'Category', 'Type', 'Amount']],
      body: tableData,
      startY: 20,
    });
    
    doc.save('transactions.pdf');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="page-stack"
    >
      <PageHeader
        eyebrow="Financial activity"
        title="Transactions"
        description="Search, filter, export, and manage every income and expense entry in one place."
        icon={<FileText className="h-6 w-6" />}
        actions={<>
          <div className="flex bg-card rounded-2xl p-1 border border-border shadow-sm">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleExportCSV}
              leftIcon={<FileText className="w-4 h-4" />}
            >
              CSV
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleExportPDF}
              className="text-text-secondary"
              leftIcon={<Download className="w-4 h-4" />}
            >
              PDF
            </Button>
          </div>
          <Button 
            onClick={() => setIsAddModalOpen(true)}
            leftIcon={<Plus className="w-5 h-5" />}
            className="shadow-indigo-500/20"
          >
            Add Transaction
          </Button>
        </>}
      />

      {/* Filters Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 bg-card/70 backdrop-blur-xl p-4 rounded-3xl border border-border shadow-premium">
        <div className="lg:col-span-2">
          <Input
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-4 h-4" />}
            className="bg-elevated border border-border shadow-none"
          />
        </div>
        
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
            <Filter className="w-4 h-4" />
          </div>
          <select
            className="w-full h-12 bg-elevated border border-border rounded-xl pl-11 pr-4 text-text-primary appearance-none focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-medium"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none">
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">
            <CalendarIcon className="w-4 h-4" />
          </div>
          <input
            type="date"
            className="w-full h-12 bg-elevated border border-border rounded-xl pl-11 pr-4 text-text-primary focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all text-sm font-medium"
            value={dateRange.start}
            onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
          />
        </div>
      </div>

      {/* Table Section */}
      <TransactionTable 
        transactions={filteredTransactions} 
        categories={categories}
        onEdit={(t) => {
          setEditingTransaction(t);
          setIsEditModalOpen(true);
        }}
        onDelete={deleteTransaction}
      />

      <AddTransactionModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />

      <EditTransactionModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingTransaction(null);
        }}
        transaction={editingTransaction}
      />
    </motion.div>
  );
};

export default Transactions;
