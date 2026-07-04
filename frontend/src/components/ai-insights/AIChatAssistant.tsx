import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Bot, User as UserIcon, Trash2, Clock, Plus } from 'lucide-react';
import PremiumCard from '../ui/PremiumCard';
import { useExpense } from '../../context/ExpenseContext';
import { formatCurrency } from '../../lib/utils';
import { type SavingsGoal } from '../../types';

type Message = { id: number; text: string; sender: 'ai' | 'user'; timestamp: string };
type ChatSession = { id: number; title: string; messages: Message[] };

const createNewSession = (id: number): ChatSession => ({
  id,
  title: `New Chat ${id}`,
  messages: [{ 
    id: Date.now(), 
    text: "Hello! I'm SpendWise AI. How can I help you optimize your finances today?", 
    sender: 'ai',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }]
});

const AIChatAssistant: React.FC = () => {
  const { transactions, goals } = useExpense();
  
  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('aiChatSessions');
    return saved ? JSON.parse(saved) : [createNewSession(1)];
  });
  
  const [currentSessionId, setCurrentSessionId] = useState<number>(() => {
    const saved = localStorage.getItem('currentChatSessionId');
    return saved ? parseInt(saved) : 1;
  });

  useEffect(() => {
    localStorage.setItem('aiChatSessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('currentChatSessionId', currentSessionId.toString());
  }, [currentSessionId]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentSession = sessions.find(s => s.id === currentSessionId)!;
  const messages = currentSession.messages;

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg: Message = { 
      id: Date.now(), 
      text: input, 
      sender: 'user', 
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    updateCurrentSessionMessages([...messages, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const lowerInput = userMsg.text.toLowerCase();
      const income = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
      const expenses = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
      
      let response = "I'm a financial AI, but I can chat about general topics too! What else is on your mind?";
      
      if (lowerInput.includes('save') || lowerInput.includes('savings')) {
        const surplus = income - expenses;
        const tripGoal = goals.find((g: SavingsGoal) => g.name.toLowerCase().includes('vacation') || g.name.toLowerCase().includes('trip'));
        
        let advice = "";
        if (tripGoal) {
          const remaining = tripGoal.targetAmount - tripGoal.currentAmount;
          advice = ` For your '${tripGoal.name}' goal, you still need ${formatCurrency(remaining)}. If you allocate ₹${Math.round(remaining/6)} monthly, you'll hit it in 6 months!`;
        } else {
          advice = " Try setting a specific savings goal for your trip to track progress.";
        }
        
        response = surplus > 0 
          ? `You're currently in a surplus of ${formatCurrency(surplus)}.${advice}`
          : `Your expenses are currently high (${formatCurrency(expenses)}).${advice}`;
      } else if (lowerInput.includes('overspend') || lowerInput.includes('expense')) {
        response = `Your expenses are ${formatCurrency(expenses)}. Review non-essential transactions in your table.`;
      } else if (lowerInput.includes('budget')) {
        response = "Review your 'Budgets' page to reallocate limits and optimize spending.";
      } else if (lowerInput.includes('hi')) {
        response = "Hello! I'm your SpendWise AI assistant.";
      }

      const aiMsg: Message = { 
        id: Date.now(), 
        text: response, 
        sender: 'ai', 
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      updateCurrentSessionMessages([...messages, userMsg, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  const updateCurrentSessionMessages = (newMessages: Message[]) => {
    setSessions(prev => prev.map(s => s.id === currentSessionId ? { ...s, messages: newMessages } : s));
  };

  const deleteSession = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) {
      setCurrentSessionId(sessions[0]?.id || Date.now());
    }
  };

  const createNewChat = () => {
    const newId = Date.now();
    setSessions(prev => [createNewSession(newId), ...prev]);
    setCurrentSessionId(newId);
  };

  return (
    <div className="flex gap-6 w-full h-[500px]">
        {/* Sidebar */}
        <PremiumCard className="w-1/4 flex flex-col p-4 overflow-y-auto">
            <button onClick={createNewChat} className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-xl font-bold mb-4">
                <Plus className="w-4 h-4" /> New Chat
            </button>
            <div className='space-y-2'>
                {sessions.map(s => (
                    <div 
                        key={s.id} 
                        className={`group flex items-center justify-between p-3 rounded-xl cursor-pointer transition-colors ${s.id === currentSessionId ? 'bg-indigo-600/10 text-indigo-600 dark:text-indigo-400' : 'hover:bg-slate-100 dark:hover:bg-slate-800'}`} 
                        onClick={() => setCurrentSessionId(s.id)}
                    >
                        <span className='text-sm font-bold truncate'>{s.title}</span>
                        <button 
                            className='p-1.5 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-danger hover:bg-danger/10 rounded-lg'
                            onClick={(e) => deleteSession(s.id, e)}
                        >
                            <Trash2 className='w-4 h-4' />
                        </button>
                    </div>
                ))}
            </div>
        </PremiumCard>

        {/* Chat */}
        <PremiumCard className="flex-1 flex flex-col p-0 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-3">
            <MessageSquare className="w-6 h-6 text-indigo-500" />
            <h3 className="text-xl font-black">AI Financial Assistant</h3>
            </div>
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-6 p-6 scrollbar-thin" ref={scrollRef}>
            <AnimatePresence>
            {messages.map(m => (
                <motion.div 
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-start gap-3 ${m.sender === 'user' ? 'justify-end' : ''}`}
                >
                {m.sender === 'ai' && <Bot className="w-8 h-8 p-1.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-full flex-shrink-0" />}
                <div className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                    <p className={`p-4 rounded-2xl max-w-[85%] text-sm shadow-sm ${m.sender === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-100 dark:bg-slate-800 text-text-primary rounded-bl-none'}`}>
                    {m.text}
                    </p>
                    <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {m.timestamp}
                    </span>
                </div>
                {m.sender === 'user' && <UserIcon className="w-8 h-8 p-1.5 bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-full flex-shrink-0" />}
                </motion.div>
            ))}
            {isTyping && <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-text-secondary ml-11">AI is thinking...</motion.p>}
            </AnimatePresence>
        </div>

        <div className="p-4 border-t border-border bg-slate-50 dark:bg-slate-900/50">
            <div className="relative">
            <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask SpendWise AI..." 
                className="w-full bg-white dark:bg-slate-800 border border-border rounded-2xl p-4 pr-12 text-sm focus:ring-2 focus:ring-indigo-500 shadow-inner"
            />
            <button onClick={handleSend} className="absolute right-2 top-2 p-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors">
                <Send className="w-4 h-4" />
            </button>
            </div>
        </div>
        </PremiumCard>
    </div>
  );
};

export default AIChatAssistant;
