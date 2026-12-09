import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { WHY_CHOOSE_US } from '../data/content';
import { Palette, BarChart3, Compass, Sparkles, Target, CheckCircle2, XCircle, ArrowUpRight } from 'lucide-react';
import { soundManager } from '../utils/sound';

export default function WhyUs() {
  const [selectedFeature, setSelectedFeature] = useState(0);

  const iconMap = {
    Palette,
    BarChart3,
    Compass,
    Sparkles,
    Target
  };

  const comparison = [
    {
      metric: "Creative Identity",
      typical: "Cookie-cutter templates & generic Canva designs",
      chamomile: "Bespoke 3D craft, custom typography & deep artistic soul"
    },
    {
      metric: "Digital Experiences",
      typical: "Static sluggish WordPress or generic Shopify themes",
      chamomile: "Immersive 3D WebGL experiences with sub-second speeds"
    },
    {
      metric: "Strategy & Positioning",
      typical: "Shotgun tactics without brand differentiation",
      chamomile: "Rigorous whitespace research & defensible market moats"
    },
    {
      metric: "Performance & Ads",
      typical: "Vanity impressions and untracked ad spend bleed",
      chamomile: "Server-side attribution, precision funnels & 5x+ ROAS"
    },
    {
      metric: "Client Relationship",
      typical: "Passed off to junior interns after signing contract",
      chamomile: "Direct partnership with senior strategists & 3D art directors"
    }
  ];

  return (
    <section id="why-us" className="py-24 sm:py-32 bg-[#101820] text-white relative overflow-hidden">
      {/* Cinematic Lighting Orbs */}
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-[#398EAA]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-[#F9B735]/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#398EAA]/40 text-[#398EAA] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F9B735]" />
            <span className="text-xs font-bold tracking-wider uppercase text-[#E6D2B1]">
              The Chamomile Distinction
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] font-display text-white">
            We Make Brands{' '}
            <span className="text-gradient-gold">Impossible to Ignore.</span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[#E6D2B1]/80 leading-relaxed font-normal">
            Great brands aren't built on noise; they are built on magnetic intention. Here is how our creative-first, data-backed approach transforms brands into market leaders.
          </p>
        </div>

        {/* 5 Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {WHY_CHOOSE_US.map((item, index) => {
            const Icon = iconMap[item.icon] || Sparkles;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white/5 hover:bg-white/[0.08] backdrop-blur-md rounded-3xl p-8 border border-white/10 hover:border-[#398EAA]/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#398EAA]/20 border border-[#398EAA]/30 flex items-center justify-center text-[#F9B735] group-hover:scale-110 group-hover:bg-[#398EAA] group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-black font-display text-[#F9B735]">
                        {item.stat}
                      </div>
                      <div className="text-[10px] text-white/50 tracking-wider uppercase">
                        {item.statLabel}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 font-display group-hover:text-[#398EAA] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm text-white/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center text-xs font-semibold text-[#E6D2B1] gap-1 group-hover:text-white transition-colors">
                  <span>Standard of Excellence</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#398EAA]" />
                </div>
              </motion.div>
            );
          })}

          {/* Chamomile Signature Emblem Card */}
          <div className="bg-gradient-to-br from-[#398EAA]/30 via-[#101820] to-[#F9B735]/20 rounded-3xl p-8 border border-[#398EAA]/40 flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-full bg-white p-1 mb-6 shadow-glow-gold flex items-center justify-center">
                <img src="/chamomile-logo.png" alt="Chamomile Media Logo" className="w-full h-full object-contain" />
              </div>
              <h3 className="text-2xl font-black font-display text-white mb-3">
                Calm in the Storm
              </h3>
              <p className="text-sm text-[#E6D2B1]/90 leading-relaxed">
                When you partner with Chamomile Media, you don't get bloated overhead or chaotic agency panic. You get calm, focused mastery that delivers results.
              </p>
            </div>
            <a
              href="#contact"
              onClick={() => soundManager.playPop()}
              className="mt-6 relative z-10 inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-white text-[#101820] font-bold text-xs tracking-wider uppercase hover:bg-[#F9B735] transition-colors"
            >
              <span>Schedule Strategy Call</span>
            </a>
          </div>
        </div>

        {/* Agency Comparison Matrix */}
        <div className="bg-white/[0.03] backdrop-blur-lg rounded-3xl p-6 sm:p-10 border border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-white">
              The Agency Standard vs The <span className="text-[#398EAA]">Chamomile</span> Standard
            </h3>
            <p className="text-xs sm:text-sm text-white/60 mt-2">
              Why high-growth brands choose Chamomile to escape the agency hamster wheel.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-white/50">
                  <th className="py-4 px-4 font-bold">Strategic Pillar</th>
                  <th className="py-4 px-4 font-bold text-red-400/80">Typical Generic Agency</th>
                  <th className="py-4 px-4 font-bold text-[#F9B735]">The Chamomile Standard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                {comparison.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 px-4 font-semibold text-white whitespace-nowrap">
                      {row.metric}
                    </td>
                    <td className="py-4 px-4 text-white/50 flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{row.typical}</span>
                    </td>
                    <td className="py-4 px-4 text-[#E6D2B1] font-medium">
                      <div className="flex items-start gap-2 text-white">
                        <CheckCircle2 className="w-4 h-4 text-[#398EAA] shrink-0 mt-0.5" />
                        <span>{row.chamomile}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
