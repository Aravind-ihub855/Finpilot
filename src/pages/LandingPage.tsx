import React, { useState } from 'react';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import DemoPreview from '../components/DemoPreview';
import PricingSection from '../components/PricingSection';

/**
 * LandingPage Component
 * Composes all sections of the FinPilot landing experience.
 */
const LandingPage: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Navigation - Inline for simplicity in this structure */}
      <nav className="sticky top-0 z-50 bg-slate-950/70 backdrop-blur-lg border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="font-bold text-white">F</span>
            </div >
            <span className="font-bold text-xl tracking-tight text-white">FinPilot</span>
          </div >
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#demo" className="hover:text-white transition-colors">Demo</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#blog" className="hover:text-white transition-colors">Blog</a>
          </div >

          <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-indigo-500/20">
            Get Started
          </button>
        </div >
      </nav>

      <main>
        <HeroSection />
        <FeaturesSection />
        <DemoPreview />
        <PricingSection />
        
        {/* Testimonials Section */}
        <section className="py-16 md:py-24 bg-slate-950">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">Trusted by Financial Experts</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "Sarah J.", role: "Portfolio Manager", text: "FinPilot's predictive modeling is a game changer for my personal wealth strategy." },
                { name: "Marcus T.", role: "Tech Entrepreneur", text: "The automated budgeting features saved me hours of manual tracking every week." },
                { name: "Elena R.", role: "Venture Capitalist", text: "Finally, an AI tool that actually understands market volatility and spending patterns." }
              ].map((testimonial, i) => (
                <div key={i} className="bg-slate-900/20 border border-slate-800 p-6 rounded-xl italic text-slate-300">
                  <div className="flex items-center gap-3 mb-4 not-italic">
                    <div className="w-10 h-10 rounded-full bg-slate-700" />
                    <div >
                      <div className="text-sm font-bold text-white">{testimonial.name}</div>
                      <div className="text-xs text-slate-500">{testimonial.role}</div>
                    </div >
                  </div >
                  "{testimonial.text}"
                </div >
              ))}
            </div >
          </div >
        </section>

        {/* Newsletter Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-6">
            <div className="bg-indigo-600/10 border border-indigo-500/30 rounded-3xl p-10 text-center">
              <h2 className="text-3xl font-bold mb-4">Stay Ahead of the Market</h2>
              <p className="text-slate-400 mb-8 max-w-md mx-auto">Get weekly insights on AI-driven finance and wealth management directly in your inbox.</p>
              <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-slate-950 border border-slate-700 rounded-full px-6 py-3 w-full md:w-80 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
                <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-full font-semibold transition-all w-full md:w-auto">
                  Subscribe
                </button>
              </div >
            </div >
          </div >
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-12">
            <div >
              <h4 className="font-bold text-white mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li ><a href="#" className="hover:text-white">About</a></li>
                <li ><a href="#" className="hover:text-white">Careers</a></li>
                <li ><a href="#" className="hover:text-white">Press</a></li>
              </ul >
            </div >
            <div >
              <h4 className="font-bold text-white mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li ><a href="#" className="hover:text-white">Features</a></li>
                <li ><a href="#" className="hover:text-white">Pricing</a></li>
                <li ><a href="#" className="hover:text-white">API</a></li>
              </ul >
            </div >
            <div >
              <h4 className="font-bold text-white mb-6">Resources</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li ><a href="#" className="hover:text-white">Blog</a></li>
                <li ><a href="#" className="hover:text-white">Help Center</a></li>
                <li ><a href="#" className="hover:text-white">Community</a></li>
              </ul >
            </div >
            <div >
              <h4 className="font-bold text-white mb-6">Legal</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li ><a href="#" className="hover:text-white">Privacy</a></li>
                <li ><a href="#" className="hover:text-white">Terms</a></li>
                <li ><a href="#" className="hover:text-white">Security</a></li>
              </ul >
            </div >
          </div >
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-slate-900 gap-4">
            <p className="text-sm text-slate-500">© 2024 FinPilot Intelligence. All rights reserved.</p>
            <div className="flex gap-6 text-slate-500">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            </div >
          </div >
        </div >
      </footer >
    </div >
  );
};

export default LandingPage;