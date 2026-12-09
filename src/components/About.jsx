import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BRAND_STATS } from '../data/content';
import { Sparkles, Compass, CheckCircle2, ArrowRight, Zap, Target, Layers } from 'lucide-react';
import { soundManager } from '../utils/sound';

export default function About() {
  const [activePillar, setActivePillar] = useState(0);

  const pillars = [
    {
      title: "Brand Strategy",
      subtitle: "The Foundation of Unshakable Distinction",
      desc: "Before a single pixel is placed, we deconstruct your market category, interrogate competitor blind spots, and carve out an authentic emotional whitespace. Our strategy turns your brand into an intellectual fortress that competitors cannot easily copy.",
      stat: "98% Moat Retention",
      icon: Compass,
      color: "#F9B735",
      accent: "from-[#F9B735]/20 to-transparent",
      deliverables: ["Market Whitespace Analysis", "Brand Positioning Matrix", "Voice & Messaging Guidelines", "Audience Archetype Mapping"]
    },
    {
      title: "Creative Design",
      subtitle: "Artistry That Evokes Deep Resonance",
      desc: "We believe beauty commands authority. We craft bespoke visual identities, 3D animated environments, and tactile design languages that transform passive browsers into lifelong brand advocates. Design isn't dressing; it is the physical proof of your quality.",
      stat: "100% Custom Craft",
      icon: Sparkles,
      color: "#398EAA",
      accent: "from-[#398EAA]/20 to-transparent",
      deliverables: ["Visual Identity Systems", "3D Interactive Assets", "High-End Packaging Architecture", "Kinetic Motion Toolkits"]
    },
    {
      title: "Digital Growth",
      subtitle: "Captivating Audiences at Every Touchpoint",
      desc: "Building a brand is meaningless if nobody experiences it. We orchestrate omni-channel storytelling, cultural social moments, and frictionless web architectures designed to generate sustainable organic velocity and high brand equity.",
      stat: "3.8x Organic Reach",
      icon: Zap,
      color: "#E6D2B1",
      accent: "from-[#E6D2B1]/30 to-transparent",
      deliverables: ["Social Media Ecosystems", "Creator & Influencer Seeding", "Interactive Web Experiences", "Viral Short-Form Content"]
    },
    {
      title: "Performance Marketing",
      subtitle: "Algorithmic Precision and Predictable Scale",
      desc: "Creativity guided by mathematics. We pair bold creative assets with server-side attribution, multi-network ad funnels, and rigorous A/B experimentation to turn ad spend into predictable, compounding enterprise revenue.",
      stat: "5.2x Blended ROAS",
      icon: Target,
      color: "#398EAA",
      accent: "from-[#398EAA]/20 to-transparent",
      deliverables: ["Meta & Google Ad Funnels", "Conversion Rate Optimization (CRO)", "Dynamic Retargeting Engines", "Full-Funnel Attribution Analytics"]
    }
  ];

  return (
    <section id="about" className="py-24 sm:py-32 bg-[#F7F8F6] relative overflow-hidden">
      {/* Background Soft Lighting Gradients */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#E6D2B1]/20 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#398EAA]/15 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6D2B1] shadow-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-[#398EAA]" />
            <span className="text-xs font-bold tracking-wider uppercase text-[#101820]/70">
              The Chamomile Philosophy
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#101820] tracking-tight leading-[1.15] font-display">
            Creativity Meets{' '}
            <span className="text-gradient-blue">Strategy.</span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[#101820]/75 leading-relaxed font-normal">
            Chamomile Media is a creative digital marketing agency dedicated to helping visionary businesses build memorable brands and dominate their digital category. In an era saturated with generic noise, we bring deliberate calm, unmatched artistic depth, and compounding growth.
          </p>
        </div>

        {/* Animated Statistics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20">
          {BRAND_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="bg-white/90 backdrop-blur-sm p-6 sm:p-7 rounded-2xl border border-[#E6D2B1]/60 shadow-premium hover:shadow-premium-hover transition-all duration-300 group"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-[#101820] group-hover:text-[#398EAA] transition-colors">
                {stat.value}
              </div>
              <div className="text-sm font-bold text-[#101820] mt-2">
                {stat.label}
              </div>
              <div className="text-xs text-[#101820]/60 mt-1 line-clamp-2">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4 Interactive Pillars Grid & Visual Storytelling */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Pillar Selector Buttons (Left Column) */}
          <div className="lg:col-span-5 flex flex-col space-y-3">
            <h3 className="text-xs font-bold tracking-widest uppercase text-[#101820]/50 mb-2">
              Our Four Foundational Pillars
            </h3>
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const isActive = activePillar === idx;
              return (
                <button
                  key={pillar.title}
                  onClick={() => {
                    soundManager.playPop();
                    setActivePillar(idx);
                  }}
                  className={`w-full text-left p-5 rounded-2xl transition-all duration-300 flex items-center justify-between border ${
                    isActive
                      ? 'bg-white shadow-premium border-[#398EAA] scale-[1.02]'
                      : 'bg-white/60 hover:bg-white/90 border-[#E6D2B1]/40'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div 
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                        isActive ? 'bg-[#101820] text-[#F9B735]' : 'bg-[#101820]/5 text-[#101820]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-base text-[#101820] font-display">
                        {pillar.title}
                      </h4>
                      <p className="text-xs text-[#101820]/60">
                        {pillar.stat}
                      </p>
                    </div>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${isActive ? 'bg-[#398EAA] text-white rotate-90' : 'text-[#101820]/40'}`}>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed Narrative Card with Visual Chamomile Story (Right Column) */}
          <div className="lg:col-span-7">
            <motion.div
              key={activePillar}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E6D2B1]/70 shadow-xl relative overflow-hidden"
            >
              {/* Corner Watermark Brand Logo */}
              <div className="absolute -top-10 -right-10 w-44 h-44 opacity-5 pointer-events-none">
                <img src="/chamomile-logo.png" alt="Chamomile Watermark" className="w-full h-full object-contain" />
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F0F7F9] text-[#398EAA] border border-[#398EAA]/20">
                  Pillar 0{activePillar + 1}
                </span>
                <span className="text-xs font-semibold text-[#F9B735] tracking-wide">
                  {pillars[activePillar].stat}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101820] font-display mb-2">
                {pillars[activePillar].title}
              </h3>
              <p className="text-sm font-semibold text-[#398EAA] mb-4">
                {pillars[activePillar].subtitle}
              </p>

              <p className="text-sm sm:text-base text-[#101820]/80 leading-relaxed mb-6">
                {pillars[activePillar].desc}
              </p>

              <div className="pt-6 border-t border-[#E6D2B1]/50">
                <h5 className="text-xs font-bold uppercase tracking-wider text-[#101820]/70 mb-3">
                  Strategic Deliverables & Outcomes
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {pillars[activePillar].deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-[#101820]/85 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#398EAA] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Quote Banner */}
              <div className="mt-8 p-4 rounded-2xl bg-[#F7F8F6] border border-[#E6D2B1]/60 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#101820] p-1.5 shrink-0 shadow-sm">
                  <img src="/chamomile-logo.png" alt="Chamomile Logo" className="w-full h-full object-contain" />
                </div>
                <div className="text-xs italic text-[#101820]/80">
                  "Like chamomile in a chaotic garden, your brand should be a beacon of clarity, restoration, and irresistible magnetism."
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
