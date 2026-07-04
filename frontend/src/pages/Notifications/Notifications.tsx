import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, Trash2, ShieldCheck, AlertCircle, Info, Bell, Settings, Clock, Target, Brain 
} from 'lucide-react';
import { AIGlassCard } from '../../components/ui/AIGlassCard';
import Button from '../../components/ui/Button';
import { useExpense } from '../../context/ExpenseContext';
import PageHeader from '../../components/ui/PageHeader';
import MetricCard from '../../components/ui/MetricCard';

type NotificationCategory = 'All' | 'Budget' | 'Savings' | 'Bill' | 'Transaction' | 'AI';

const Notifications: React.FC = () => {
  const { notifications, markNotificationRead, deleteNotification, clearNotifications } = useExpense();
  const [filter, setFilter] = useState<NotificationCategory>('All');
  const [showSettings, setShowSettings] = useState(false);

  const filteredNotifications = useMemo(() => {
    if (filter === 'All') return notifications;
    return notifications.filter(n => n.category === filter);
  }, [notifications, filter]);

  const summary = useMemo(() => {
    return {
        unread: notifications.filter(n => !n.read).length,
        budget: notifications.filter(n => n.category === 'Budget' && !n.read).length,
        savings: notifications.filter(n => n.category === 'Savings' && !n.read).length,
        bills: notifications.filter(n => n.category === 'Bill' && !n.read).length,
        ai: notifications.filter(n => n.category === 'AI' && !n.read).length,
    };
  }, [notifications]);

  const getIcon = (type: string) => {
    switch(type) {
        case 'danger': return <AlertCircle className="w-5 h-5 text-rose-500" />;
        case 'success': return <ShieldCheck className="w-5 h-5 text-emerald-500" />;
        case 'warning': return <Clock className="w-5 h-5 text-amber-500" />;
        default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto page-stack">
      <PageHeader
        eyebrow="Activity inbox"
        title="Notification Center"
        description="Stay informed about budgets, savings milestones, transactions, and AI recommendations."
        icon={<Bell className="h-6 w-6" />}
        actions={<>
            <Button variant="ghost" onClick={() => setShowSettings(!showSettings)} leftIcon={<Settings size={16}/>}>Settings</Button>
            <Button variant="ghost" onClick={clearNotifications} leftIcon={<Trash2 size={16}/>}>Clear All</Button>
        </>}
      />

      {/* Alert Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard label="Unread" value={summary.unread} icon={<Bell size={19} />} detail="Total inbox" />
        <MetricCard tone="danger" label="Budget" value={summary.budget} icon={<AlertCircle size={19} />} detail="Limit alerts" />
        <MetricCard tone="success" label="Savings" value={summary.savings} icon={<Target size={19} />} detail="Milestones" />
        <MetricCard tone="warning" label="Bills" value={summary.bills} icon={<Clock size={19} />} detail="Due soon" />
        <MetricCard tone="accent" label="AI" value={summary.ai} icon={<Brain size={19} />} detail="Insights" />
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto rounded-2xl border border-border bg-card/70 p-2 shadow-sm">
        {['All', 'Budget', 'Savings', 'Bill', 'Transaction', 'AI'].map(cat => (
            <button key={cat} onClick={() => setFilter(cat as NotificationCategory)} className={`px-4 py-2 rounded-xl text-sm font-bold transition-colors ${filter === cat ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-text-secondary hover:bg-bg-secondary hover:text-text-primary'}`}>
                {cat}
            </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredNotifications.map((n) => (
            <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }}>
              <AIGlassCard className={`flex items-center gap-4 p-5 ${n.read ? 'opacity-60' : ''}`}>
                <div className={`p-3 rounded-2xl bg-bg-secondary ${n.read ? 'opacity-50' : ''}`}>
                    {getIcon(n.type)}
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-text-primary">{n.title}</h4>
                  <p className="text-sm text-text-secondary">{n.message}</p>
                  <span className="text-xs font-bold text-text-secondary flex items-center gap-1 mt-2"><Clock size={10}/> {n.time}</span>
                </div>
                <div className="flex gap-2">
                  {!n.read && (
                    <button onClick={() => markNotificationRead(n.id)} className="p-2 hover:bg-success/10 rounded-lg transition-colors"><Check className="w-4 h-4 text-success" /></button>
                  )}
                  <button onClick={() => deleteNotification(n.id)} className="p-2 hover:bg-danger/10 rounded-lg transition-colors text-text-secondary hover:text-danger"><Trash2 className="w-4 h-4" /></button>
                </div>
              </AIGlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
        {filteredNotifications.length === 0 && <div className="section-card text-center py-20 text-text-secondary font-bold">No notifications found</div>}
      </div>
    </div>
  );
};

export default Notifications;
