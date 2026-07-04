import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center text-center"
    >
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative grid h-24 w-24 place-items-center rounded-[2rem] border border-primary/20 bg-primary/10 text-primary shadow-premium">
          <Compass size={42} />
        </div>
      </div>
      <p className="text-sm font-black uppercase tracking-[0.3em] text-primary">Error 404</p>
      <div className="mt-4 space-y-3">
        <h1 className="text-4xl font-black tracking-tight text-text-primary md:text-6xl">This page took a detour.</h1>
        <p className="text-lg text-text-secondary max-w-xl mx-auto">
          The destination may have moved, or the link is no longer available. Your financial data is still right where you left it.
        </p>
      </div>
      <Link 
        to="/dashboard" 
        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-primary px-7 py-3.5 font-bold text-white shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary-hover"
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </Link>
    </motion.div>
  );
};

export default NotFound;
