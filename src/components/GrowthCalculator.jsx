import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Sparkles, ArrowRight, Zap, Target, TrendingUp, CheckCircle } from 'lucide-react';
import { soundManager } from '../utils/sound';

export default function GrowthCalculator({ onApplyEstimate }) {
  const [budget, setBudget] = useState(7500);
  const [goal, setGoal] = useState('ecommerce'); // 'brand', 'ecommerce', 'leads', 'rebrand'

  const goals = [
    { id: 'brand', label: 'Brand Awareness', icon: Sparkles, mult: 4.2, package: 'Brand Identity & Viral Social' },
    { id: 'ecommerce', label: 'E-Commerce Growth', icon: TrendingUp, mult: 5.1, package: '3D Web Experience & Paid Meta/Google' },
    { id: 'leads', label: 'High-Ticket B2B Leads', icon: Target, mult: 3.6, package: 'Full-Funnel Content & Precision SEM' },
    { id: 'rebrand', label: 'Complete Rebrand Overhaul', icon: Zap, mult: 4.8, package: 'Omni-Channel Brand Transformation' },
  ];

  const currentGoalObj = goals.find(g => g.id === goal) || goals[0];

  // Dynamic calculations based on spend & goal
  const estReach = Math.round(budget * (currentGoalObj.mult * 14.5));
  const estEngagement = (currentGoalObj.mult * 0.9).toFixed(1);
  const estRoas = (currentGoalObj.mult * 1.05).toFixed(1);

  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const handleApply = () => {
    soundManager.playPop();
    if (onApplyEstimate) {
      onApplyEstimate({
        budget: formatCurrency(budget),
        goal: currentGoalObj.label,
        package: currentGoalObj.package
      });
    }
  };

  return (
    <section id="growth-calculator" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#398EAA]/10 via-[#F9B735]/10 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F7F9] border border-[#398EAA]/30 text-[#398EAA] mb-4">
            <Calculator className="w-3.5 h-3.5 text-[#F9B735]" />
            <span className="text-xs font-bold tracking-wider uppercase">
              Interactive ROI Estimator
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#101820] tracking-tight font-display">
            Project Your <span className="text-gradient-blue">Growth Impact.</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-[#101820]/70 max-w-2xl mx-auto font-normal">
            Calibrate your estimated campaign return. See how Chamomile Media's combined 3D creative and performance marketing scales your brand.
          </p>
        </div>

        {/* Interactive Estimator Island */}
        <div className="bg-[#F7F8F6] rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E6D2B1]/80 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Controls: Sliders & Goal Selectors */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* 1. Monthly Budget Slider */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-bold text-[#101820] uppercase tracking-wider">
                    Target Monthly Marketing Investment
                  </label>
                  <span className="text-xl sm:text-2xl font-black font-display text-[#398EAA]">
                    {formatCurrency(budget)}
                  </span>
                </div>
                <input
                  type="range"
                  min="2500"
                  max="50000"
                  step="2500"
                  value={budget}
                  onChange={(e) => {
                    soundManager.playPop();
                    setBudget(Number(e.target.value));
                  }}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#398EAA]"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
                  <span>$2,500/mo (Emerging)</span>
                  <span>$25,000/mo (Scale)</span>
                  <span>$50,000+/mo (Market Domination)</span>
                </div>
              </div>

              {/* 2. Primary Business Goal */}
              <div>
                <label className="block text-sm font-bold text-[#101820] uppercase tracking-wider mb-3">
                  Select Your Primary Growth Objective
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {goals.map((item) => {
                    const Icon = item.icon;
                    const isSelected = goal === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          soundManager.playPop();
                          setGoal(item.id);
                        }}
                        className={`p-4 rounded-2xl text-left border transition-all duration-300 flex items-center gap-3 ${
                          isSelected
                            ? 'bg-white border-[#398EAA] shadow-md scale-[1.02]'
                            : 'bg-white/60 hover:bg-white border-[#E6D2B1]/40'
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isSelected ? 'bg-[#101820] text-[#F9B735]' : 'bg-[#101820]/5 text-[#101820]'}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[#101820]">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Results: Live Dynamic Projections */}
            <div className="lg:col-span-5 bg-[#101820] text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#F9B735] font-bold">
                    ESTIMATED PERFORMANCE
                  </span>
                  <span className="text-[10px] bg-[#398EAA]/30 text-[#8DC7D8] px-2 py-0.5 rounded-full font-bold">
                    Based on Agency Benchmarks
                  </span>
                </div>

                {/* Metrics Grid */}
                <div className="space-y-4">
                  <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                    <div className="text-xs text-white/60 mb-1">
                      Projected Monthly Brand Reach
                    </div>
                    <div className="text-2xl sm:text-3xl font-black font-display text-white">
                      {formatNumber(estReach)}+ <span className="text-xs font-normal text-[#E6D2B1]">targeted impressions</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                      <div className="text-xs text-white/60 mb-1">Target ROAS</div>
                      <div className="text-xl sm:text-2xl font-black font-display text-[#F9B735]">
                        {estRoas}x
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                      <div className="text-xs text-white/60 mb-1">Engagement Lift</div>
                      <div className="text-xl sm:text-2xl font-black font-display text-[#398EAA]">
                        +{estEngagement}x
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/[0.04] border border-[#E6D2B1]/20">
                    <div className="text-xs text-[#E6D2B1] font-bold uppercase tracking-wider mb-1">
                      Recommended Chamomile Suite
                    </div>
                    <div className="text-sm font-semibold text-white">
                      {currentGoalObj.package}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <a
                href="#contact"
                onClick={handleApply}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#F9B735] text-[#101820] font-bold text-xs sm:text-sm tracking-wider uppercase hover:bg-white transition-all shadow-glow-gold hover:scale-[1.02]"
              >
                <span>Lock In This Strategy</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
