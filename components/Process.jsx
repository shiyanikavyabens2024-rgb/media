import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CREATIVE_PROCESS } from '../data/content';
import { Check, ArrowRight, Sparkles, Compass, Lightbulb, Rocket, TrendingUp } from 'lucide-react';
import { soundManager } from '../utils/sound';

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const stepIcons = [Compass, Lightbulb, Sparkles, Rocket, TrendingUp];

  const handleStepClick = (index) => {
    soundManager.playPop();
    setActiveStep(index);
  };

  return (
    <section id="process" className="py-24 sm:py-32 bg-[#F7F8F6] relative overflow-hidden">
      {/* Background radial soft light */}
      <div className="absolute top-1/2 right-0 w-[550px] h-[550px] bg-[#E6D2B1]/30 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#398EAA]/15 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6D2B1] shadow-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-[#398EAA]" />
            <span className="text-xs font-bold tracking-wider uppercase text-[#101820]/70">
              The 5-Stage Roadmap
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#101820] tracking-tight font-display">
            Our Creative <span className="text-gradient-blue">Process.</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-[#101820]/70 max-w-2xl mx-auto font-normal">
            From deep diagnostic research to market-defining deployment, our rigorous five-stage framework removes guesswork and fuels compounding growth.
          </p>
        </div>

        {/* Process Timeline Bar Navigation */}
        <div className="relative mb-14">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-[#E6D2B1]/50 -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 relative z-10">
            {CREATIVE_PROCESS.map((stage, idx) => {
              const Icon = stepIcons[idx] || Sparkles;
              const isActive = activeStep === idx;

              return (
                <button
                  key={stage.step}
                  onClick={() => handleStepClick(idx)}
                  className={`flex flex-col items-center text-center p-4 rounded-2xl transition-all duration-300 ${
                    isActive 
                      ? 'bg-white shadow-xl border-2 border-[#398EAA] scale-105' 
                      : 'bg-white/70 hover:bg-white border border-[#E6D2B1]/50 shadow-sm'
                  }`}
                >
                  <div 
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm mb-3 transition-colors ${
                      isActive 
                        ? 'bg-[#101820] text-[#F9B735] shadow-glow-gold' 
                        : 'bg-[#F0F7F9] text-[#398EAA]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono font-bold text-[#398EAA] tracking-wider mb-0.5">
                    STAGE {stage.step}
                  </span>
                  <span className="font-extrabold text-sm sm:text-base text-[#101820] font-display">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detailed Spotlight Card */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E6D2B1]/80 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Watermark Number */}
          <div className="absolute right-4 -bottom-6 font-display font-black text-9xl text-[#101820]/[0.03] select-none pointer-events-none">
            {CREATIVE_PROCESS[activeStep].step}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0F7F9] text-[#398EAA] text-xs font-bold uppercase tracking-wider mb-4 border border-[#398EAA]/20">
                Phase {CREATIVE_PROCESS[activeStep].step} of 05
              </div>

              <h3 className="text-3xl sm:text-4xl font-black text-[#101820] font-display mb-2">
                {CREATIVE_PROCESS[activeStep].title} — <span className="text-[#398EAA]">{CREATIVE_PROCESS[activeStep].subtitle}</span>
              </h3>

              <p className="text-base sm:text-lg text-[#101820]/80 leading-relaxed my-6 font-normal">
                {CREATIVE_PROCESS[activeStep].description}
              </p>

              {/* Highlights List */}
              <div className="space-y-3 pt-2">
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#101820]/60">
                  Core Stage Milestones
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CREATIVE_PROCESS[activeStep].highlights.map((item) => (
                    <div key={item} className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F7F8F6] border border-[#E6D2B1]/50 text-xs sm:text-sm font-semibold text-[#101820]">
                      <div className="w-5 h-5 rounded-full bg-[#398EAA] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stage Visual Card & CTA */}
            <div className="lg:col-span-5 bg-[#101820] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#F9B735] font-bold">STAGE {CREATIVE_PROCESS[activeStep].step} SPEC</span>
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <h4 className="text-xl font-bold font-display text-white mb-2">
                  Client Deliverable Guarantee
                </h4>
                <p className="text-xs text-[#E6D2B1]/80 leading-relaxed mb-6">
                  Every phase finishes with documented artifacts, interactive staging environments, and full intellectual property transfer.
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs text-white/60">
                  Ready to start Phase 01?
                </span>
                <a
                  href="#contact"
                  onClick={() => soundManager.playPop()}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F9B735] text-[#101820] text-xs font-bold hover:bg-white transition-colors"
                >
                  <span>Book Sprint</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
