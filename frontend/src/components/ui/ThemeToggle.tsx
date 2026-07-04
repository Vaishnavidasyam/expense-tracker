import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useTheme } from '../../contexts/ThemeContext';

interface ThemeToggleProps {
  className?: string;
}

const ThemeToggle: React.FC<ThemeToggleProps> = ({ className }) => {
  const { theme, toggleTheme } = useTheme();
  const isDarkMode = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        "relative w-14 h-8 bg-bg-secondary rounded-full p-1 transition-all duration-500 border border-border shadow-inner group overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        className
      )}
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDarkMode ? 'light' : 'dark'} theme`}
    >
      {/* Background Glow Effect */}
      <div className={cn(
        "absolute inset-0 transition-opacity duration-500",
        isDarkMode ? "opacity-100 bg-indigo-500/10" : "opacity-0"
      )} />

      <motion.div
        animate={{ x: isDarkMode ? 24 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cn(
          "relative z-10 w-6 h-6 rounded-full flex items-center justify-center shadow-premium transform-gpu transition-colors duration-500",
          isDarkMode ? "bg-primary text-white" : "bg-elevated text-amber-500"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDarkMode ? (
            <motion.div
              key="moon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Moon className="w-3 h-3 fill-current" />
            </motion.div>
          ) : (
            <motion.div
              key="sun"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Sun className="w-3 h-3 fill-current" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
      
      <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
        <Sun className={cn("w-3 h-3 transition-all duration-500", isDarkMode ? "opacity-20 scale-75" : "opacity-0")} />
        <Moon className={cn("w-3 h-3 transition-all duration-500", isDarkMode ? "opacity-0" : "opacity-20 scale-75")} />
      </div>

      {/* Subtle hover ring */}
      <div className="absolute inset-0 rounded-full border border-primary/0 group-hover:border-primary/20 transition-colors duration-300" />
    </button>
  );
};

export default ThemeToggle;
