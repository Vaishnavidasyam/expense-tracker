import React, { useMemo } from 'react';
import { AIGlassCard } from '../../components/ui/AIGlassCard';
import { useExpense } from '../../context/ExpenseContext';
import { formatCurrency } from '../../lib/utils';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip
} from 'recharts';
import { Target, Brain, Download, Wallet, ArrowUpRight, ArrowDownRight, FileText } from 'lucide-react';
import Button from '../../components/ui/Button';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import PageHeader from '../../components/ui/PageHeader';
import MetricCard from '../../components/ui/MetricCard';

const Reports: React.FC = () => {
  const { transactions, categories, insights } = useExpense();

  const kpis = useMemo(() => {
    const totalInflow = transactions.filter((t) => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
    const totalOutflow = transactions.filter((t) => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
    return {
      netCashFlow: totalInflow - totalOutflow,
      totalInflow,
      totalOutflow,
      savingsRate: totalInflow > 0 ? ((totalInflow - totalOutflow) / totalInflow) * 100 : 0
    };
  }, [transactions]);

  const handleExportCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const csvContent = [
      headers.join(','),
      ...transactions.map(t => {
        const category = categories.find(c => c.id === t.categoryId)?.name || 'Uncategorized';
        return `${new Date(t.date).toLocaleDateString()},${t.description},${category},${t.type},${t.amount}`;
      })
    ].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'financial-report.csv';
    link.click();
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.text('Financial Report', 14, 15);
    const tableData = transactions.map(t => [
      new Date(t.date).toLocaleDateString(),
      t.description,
      categories.find(c => c.id === t.categoryId)?.name || 'Uncategorized',
      t.type,
      formatCurrency(t.amount)
    ]);
    autoTable(doc, {
      head: [['Date', 'Description', 'Category', 'Type', 'Amount']],
      body: tableData,
      startY: 20,
    });
    doc.save('financial-report.pdf');
  };

  return (
    <div className="page-stack">
      <PageHeader
        eyebrow="Financial intelligence"
        title="Reports Center"
        description="Review your cash flow, savings performance, category distribution, and exportable financial history."
        icon={<FileText className="h-6 w-6" />}
        actions={<>
            <Button 
                onClick={handleExportCSV} 
                variant="outline"
                leftIcon={<FileText size={16}/>}
            >
                CSV
            </Button>
            <Button 
                onClick={handleExportPDF} 
                leftIcon={<Download size={16}/>}
            >
                PDF
            </Button>
        </>}
      />

      {/* KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard featured label="Net Balance" value={formatCurrency(kpis.netCashFlow)} icon={<Wallet size={20}/>} detail="Income minus expenses" />
        <MetricCard tone="success" label="Total Income" value={formatCurrency(kpis.totalInflow)} icon={<ArrowUpRight size={20}/>} detail="All recorded inflow" />
        <MetricCard tone="danger" label="Total Expenses" value={formatCurrency(kpis.totalOutflow)} icon={<ArrowDownRight size={20}/>} detail="All recorded outflow" />
        <MetricCard tone="warning" label="Savings Rate" value={`${kpis.savingsRate.toFixed(1)}%`} icon={<Target size={20}/>} detail="Current retention rate" />
      </div>

      {/* Charts Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <AIGlassCard className="lg:col-span-1 p-6">
            <h2 className="text-lg font-black mb-2">Spending Breakdown</h2>
            <p className="mb-6 text-sm text-text-secondary">Distribution across leading categories</p>
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie data={categories.slice(0, 4)} dataKey="id" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5}>
                        {categories.map((_entry, index) => <Cell key={index} fill={['#6366f1', '#a855f7', '#ec4899', '#f43f5e'][index % 4]} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: 'var(--elevated)', border: '1px solid var(--border)', borderRadius: 14, color: 'var(--text-primary)' }}/>
                </PieChart>
            </ResponsiveContainer>
        </AIGlassCard>

        <AIGlassCard className="lg:col-span-2 p-6">
            <h2 className="text-lg font-black mb-2">Spending Trend</h2>
            <p className="mb-6 text-sm text-text-secondary">Recent transaction movement</p>
            <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={transactions.slice(0, 10)}>
                    <XAxis dataKey="date" hide/>
                    <YAxis hide/>
                    <Tooltip contentStyle={{ background: 'var(--elevated)', border: '1px solid var(--border)', borderRadius: 14, color: 'var(--text-primary)' }}/>
                    <Area type="monotone" dataKey="amount" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
                </AreaChart>
            </ResponsiveContainer>
        </AIGlassCard>
      </div>

      {/* AI Insights & Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <AIGlassCard className="lg:col-span-2 p-6">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-6"><Brain/> AI Insights</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {insights.slice(0, 2).map((insight, i) => (
                    <div key={i} className="p-4 bg-bg-secondary/70 border border-border rounded-2xl">
                        <p className="text-sm font-medium">{insight.title}</p>
                        <p className="text-xs text-text-secondary mt-1">{insight.description}</p>
                    </div>
                ))}
            </div>
        </AIGlassCard>
        
        <AIGlassCard className="p-6 flex flex-col items-center justify-center">
            <h2 className="text-lg font-semibold mb-4 w-full">Financial Health</h2>
            <div className="relative grid w-36 h-36 place-items-center rounded-full bg-[conic-gradient(var(--success)_0_85%,var(--muted)_85%_100%)]">
              <div className="grid h-28 w-28 place-items-center rounded-full bg-card">
                <span className="text-3xl font-black">85</span>
              </div>
            </div>
            <p className="mt-4 text-sm font-bold text-success">Excellent</p>
        </AIGlassCard>
      </div>
    </div>
  );
};

export default Reports;
