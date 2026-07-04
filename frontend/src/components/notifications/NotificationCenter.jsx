import React from 'react';
import Card from '../common/Card';
import { Bell, AlertCircle, TrendingUp, Calendar, X, Info, ShieldAlert } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useExpense } from '../../context/ExpenseContext';

const NotificationCenter = ({ isOpen, onClose }) => {
  const { notifications, markNotificationRead, clearNotifications } = useExpense();

  const getIcon = (type) => {
    switch (type) {
      case 'danger': return { icon: ShieldAlert, color: 'text-rose-500', bg: 'bg-rose-500/10' };
      case 'warning': return { icon: AlertCircle, color: 'text-amber-500', bg: 'bg-amber-500/10' };
      case 'success': return { icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10' };
      default: return { icon: Info, color: 'text-blue-500', bg: 'bg-blue-500/10' };
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50" onClick={onClose} />
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="fixed right-0 top-0 h-screen w-full max-w-sm bg-bg-primary border-l border-border z-50 shadow-2xl p-8"
          >
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-2xl font-black text-text-primary flex items-center gap-2">
                  <Bell size={24} className="text-primary" />
                  Alert Center
               </h3>
               <button onClick={onClose} className="p-2 hover:bg-bg-secondary rounded-xl transition-colors">
                  <X size={20} className="text-text-secondary" />
               </button>
            </div>

            <div className="space-y-4 overflow-y-auto max-h-[calc(100vh-180px)] pr-2 custom-scrollbar">
               {notifications.map((n) => {
                  const style = getIcon(n.type);
                  return (
                    <div 
                      key={n.id} 
                      onClick={() => markNotificationRead(n.id)}
                      className={cn(
                        "p-5 rounded-[1.5rem] border group transition-all cursor-pointer relative",
                        n.read ? "bg-bg-secondary/30 border-border" : "bg-bg-secondary border-primary/20 hover:border-primary/40"
                      )}
                    >
                       {!n.read && <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full" />}
                       <div className="flex gap-4">
                          <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0", style.bg, style.color)}>
                             <style.icon size={20} />
                          </div>
                          <div>
                             <h4 className="font-bold text-sm text-text-primary mb-1">{n.title}</h4>
                             <p className="text-xs text-text-secondary font-medium leading-relaxed">{n.message}</p>
                             <p className="text-[10px] font-black text-text-secondary/60 uppercase mt-2">{n.time}</p>
                          </div>
                       </div>
                    </div>
                  );
               })}
               
               {notifications.length === 0 && (
                  <div className="text-center py-20 opacity-20 text-text-secondary">
                     <Bell size={64} className="mx-auto mb-4" />
                     <p className="font-bold">No new alerts</p>
                  </div>
               )}
            </div>

            <button 
              onClick={clearNotifications}
              className="absolute bottom-8 left-8 right-8 bg-primary text-white py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:scale-105 transition-transform shadow-lg shadow-primary/20"
            >
               Clear All
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default NotificationCenter;
