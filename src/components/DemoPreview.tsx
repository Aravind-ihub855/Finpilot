import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { CreditCard, BarChart3, TrendingUp } from 'lucide-react';

const spendingData = [
  { name: 'Housing', value: 1200, color: '#6366f1' },
  { name: 'Food', value: 600, color: '#22d3ee' },
  { name: 'Transport', value: 300, color: '#10b981' },
  { name: 'Fun', value: 200, color: '#f43f5e' },
];

const forecastData = [
  { month: 'Jan', value: 4000 },
  { month: 'Feb', value: 4200 },
  { month: 'Mar', value: 4100 },
  { month: 'Apr', value: 4500 },
  { month: 'May', value: 4800 },
  { month: 'Jun', value: 5200 },
];

const transactions = [
  { id: 1, name: 'Starbucks Coffee', amount: '-$6.50', date: 'Today, 8:45 AM', icon: '☕' },
  { id: 2, name: 'Apple Subscription', amount: '-$14.99', date: 'Yesterday', icon: '🍎' },
  { id: 3, name: 'Salary Deposit', amount: '+$4,200.00', date: 'Oct 25', icon: '💰' },
  { id: 4, name: 'Uber Ride', amount: '-$22.30', date: 'Oct 24', icon: '🚗' },
];

const DemoPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'spending' | 'forecasting'>('spending');

  return (
    <section id="demo" className="py-16 md:py-24 bg-slate-900/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Real-time Intelligence</h2>
          <p className="text-slate-400">Experience the dashboard that powers your financial freedom.</p>
        </div >

        <div className="bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden">
          {/* Dashboard Header */}
          <div className="border-b border-slate-800 px-6 py-4 flex items-center justify-between bg-slate-900/50">
            <div className="flex gap-4">
              <button 
                onClick={() => setActiveTab('spending')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'spending' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  Spending View
                </div >
              </button>
              <button 
                onClick={() => setActiveTab('forecasting')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'forecasting' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Forecasting View
                </div >
              </button>
            </div >
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Connection Active
            </div >
          </div >

          {/* Dashboard Body */}
          <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Chart Area */}
            <div className="lg:col-span-2 min-h-[300px] bg-slate-950/50 rounded-2xl border border-slate-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">
                  {activeTab === 'spending' ? 'Expense Breakdown' : 'Net Worth Forecast'}
                </h3>
                <BarChart3 className="w-5 h-5 text-slate-500" />
              </div >

              <div className="h-[250px] w-full">
                <AnimatePresence mode="wait">
                  {activeTab === 'spending' ? (
                    <motion.div
                      key="spending"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full w-full"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={spendingData}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {spendingData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                            itemStyle={{ color: '#f8fafc' }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="forecast"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-full w-full"
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={forecastData}>
                          <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <XAxis dataKey="month" stroke="#475569" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis hide />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px' }}
                            itemStyle={{ color: '#f8fafc' }}
                          />
                          <Area type="monotone" dataKey="value" stroke="#6366f1" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div >
            </div >

            {/* Sidebar / Activity List */}
            <div className="bg-slate-950/50 rounded-2xl border border-slate-800 p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
              <div className="space-y-6">
                {transactions.map((t) => (
                  <div key={t.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-lg">
                        {t.icon}
                      </div >
                      <div >
                        <div className="text-sm font-medium text-white">{t.name}</div>
                        <div className="text-xs text-slate-500">{t.date}</div>
                      </div >
                    </div >
                    <div className={`text-sm font-bold ${t.amount.startsWith('+') ? 'text-emerald-400' : 'text-white'}`}>
                      {t.amount}
                    </div >
                  </div >
                ))}
              </div >
              <button className="w-full mt-8 py-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors font-medium">
                View All Transactions
              </button>
            </div >

          </div >
        </div >
      </div >
    </section>
  );
};

export default DemoPreview;