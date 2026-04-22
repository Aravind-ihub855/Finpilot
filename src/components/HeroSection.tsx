import React from 'react';
import { motion } from 'framer-motion';

/**
 * HeroSection Component
 * Features high-impact typography and an animated gradient background.
 */
const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Animated Background Mesh */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-900/20 blur-[120px] animate-pulse" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-950" />
      </div >

      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">
            Master Your Wealth with <br className="hidden md:block" /> AI-Driven Precision.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            FinPilot analyzes your spending, predicts market shifts, and automates your savings—all in one intelligent dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-indigo-500/25">
              Start Free Trial
            </button>
            <button className="w-full sm:w-auto border border-slate-700 text-slate-300 hover:bg-slate-800/50 px-8 py-4 rounded-full font-bold text-lg transition-all">
              Watch Demo
            </button>
          </div >
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-20 relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-[2rem] blur opacity-20" />
          <div className="relative bg-slate-900/50 border border-slate-800 rounded-[2rem] p-2 backdrop-blur-sm">
            <img 
              src="https://images.unsplash.com/photo-1611974717484-3b321b57268b?w=1200&q=80" 
              alt="Dashboard Preview" 
              className="rounded-[1.5rem] w-full object-cover shadow-2xl"
            />
          </div >
        </motion.div>
      </div >
    </section>
  );
};

export default HeroSection;