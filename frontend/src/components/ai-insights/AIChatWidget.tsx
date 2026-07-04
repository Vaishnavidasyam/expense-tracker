import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send } from 'lucide-react';
import { AIGlassCard } from '../ui/AIGlassCard';

export const AIChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4"
          >
            <AIGlassCard className="w-80 h-96 p-4 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold">AI Assistant</h3>
                <button onClick={() => setIsOpen(false)}><X className="w-4 h-4" /></button>
              </div>
              <div className="flex-grow bg-white/50 dark:bg-slate-900/50 rounded-2xl p-2 mb-2 overflow-y-auto">
                <p className="text-sm">Hello! How can I help with your finances today?</p>
              </div>
              <div className="flex gap-2">
                <input className="flex-grow rounded-full px-4 py-2 bg-white dark:bg-slate-800 border" placeholder="Ask anything..." />
                <button className="bg-indigo-600 text-white rounded-full p-2"><Send className="w-4 h-4" /></button>
              </div>
            </AIGlassCard>
          </motion.div>
        )}
      </AnimatePresence>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-indigo-600 text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
    </div>
  );
};
