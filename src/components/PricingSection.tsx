import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface TierProps {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

const Tier: React.FC<TierProps> = ({ name, price, description, features, highlighted }) => {
  return (
    <div className={`relative flex flex-col p-8 rounded-3xl transition-all duration-300 ${
      highlighted 
        ? 'bg-slate-900 border-2 border-indigo-500 ring-4 ring-indigo-500/10 scale-105 z-10 shadow-2xl shadow-indigo-500/20' 
        : 'bg-slate-900/40 border border-slate-800 hover:border-slate-700'
    }`}>
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
          Most Popular
        </div >
      )}
      
      <div className="mb-8">
        <h3 className="text-xl font-bold text-white mb-2">{name}</h3>
        <p className="text-slate-400 text-sm">{description}</p>
      </div >

      <div className="mb-8">
        <span className="text-4xl font-bold text-white">{price}</span>
        <span className="text-slate-500 text-sm ml-2">/month</span>
      </div >

      <ul className="space-y-4 mb-10 flex-1">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
            <Check className="w-5 h-5 text-indigo-500 shrink-0" />
            {feature}
          </li >
        ))}
      </ul >

      <button className={`w-full py-3 rounded-xl font-bold transition-all ${
        highlighted 
          ? 'bg-indigo-600 hover:bg-indigo-500 text-white' 
          : 'bg-slate-800 hover:bg-slate-700 text-white'
      }`}>
        Get Started
      </button>
    </div >
  );
};

const PricingSection: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-16 md:py-24 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
          <p className="text-slate-400 mb-8">Choose the plan that fits your financial journey.</p>
          
          {/* Toggle */}
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isYearly ? 'text-white' : 'text-slate-500'}`}>Monthly</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="w-14 h-7 bg-slate-800 rounded-full relative p-1 transition-colors"
            >
              <div className={`w-5 h-5 bg-indigo-500 rounded-full transition-all transform ${isYearly ? 'translate-x-7' : 'translate-x-0'}`} />
            </button>
            <span className={`text-sm ${isYearly ? 'text-white' : 'text-slate-500'}`}>
              Yearly <span className="text-emerald-400 text-xs ml-1">(Save 20%)</span>
            </span >
          </div >
        </div >

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Tier 
            name="Starter"
            price={isYearly ? "$0" : "$0"}
            description="Perfect for basic tracking and awareness."
            features={["Basic tracking", "Monthly reports", "1 linked account", "Community access"]}
          />
          <Tier 
            name="Pro"
            price={isYearly ? "$15" : "$19"}
            description="Advanced intelligence for growing wealth."
            highlighted={true}
            features={["AI Forecasting", "Unlimited accounts", "Real-time alerts", "Custom budgeting", "Priority support"]}
          />
          <Tier 
            name="Elite"
            price={isYearly ? "$39" : "$49"}
            description="Full concierge for high-net-worth individuals."
            features={["Tax optimization", "Multi-user support", "Priority AI concierge", "Wealth modeling", "Dedicated advisor"]}
          />
        </div >
      </div >
    </section>
  );
};

export default PricingSection;