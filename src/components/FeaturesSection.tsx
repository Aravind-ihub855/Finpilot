import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wallet, TrendingUp, Bell } from 'lucide-react';

const features = [
  {
    title: "AI Insights",
    description: "Real-time pattern recognition in your transaction history to uncover hidden spending leaks.",
    icon: Sparkles,
    color: "text-indigo-400"
  },
  {
    title: "Smart Budgeting",
    description: "Dynamic limits that adjust based on your income volatility and seasonal lifestyle changes.",
    icon: Wallet,
    color: "text-cyan-400"
  },
  {
    title: "Predictive Forecasting",
    description: "Model your net worth 12 months into the future with 95% accuracy using proprietary models.",
    icon: TrendingUp,
    color: "text-emerald-400"
  },
  {
    title: "Instant Alerts",
    description: "Anomalous spending detection and market movement alerts sent straight to your device.",
    icon: Bell,
    color: "text-rose-400"
  }
];

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-16 md:py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Intelligent Financial Control</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Everything you need to manage, predict, and grow your wealth with surgical precision.</p>
        </div >

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl hover:border-indigo-500/50 transition-all group cursor-default"
            >
              <div className={`w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 ${feature.color}`} />
              </div >
              <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div >
      </div >
    </section>
  );
};

export default FeaturesSection;