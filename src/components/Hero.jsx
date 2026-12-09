import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Play, ShieldCheck, TrendingUp, Award, Layers } from 'lucide-react';
import ThreeChamomileFlower from './ThreeChamomileFlower';
import { soundManager } from '../utils/sound';

export default function Hero({ onOpenContact }) {
  const [showVideoModal, setShowVideoModal] = useState(false);

  const handleCtaClick = () => {
    soundManager.playPop();
  };

  return (
    <section className="relative min-h-[95vh] pt-32 pb-20 md:pt-36 md:pb-28 overflow-hidden flex flex-col justify-center bg-grid-pattern">
      {/* Cinematic Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-[#398EAA]/15 via-[#F9B735]/12 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -left-36 w-96 h-96 bg-[#E6D2B1]/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#398EAA]/15 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Floating 3D Geometric Brand Prisms */}
      <motion.div 
        animate={{ y: [-10, 10, -10], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-28 left-[8%] hidden xl:flex items-center gap-2 p-3 rounded-2xl glass-card shadow-premium pointer-events-none"
      >
        <div className="w-8 h-8 rounded-xl bg-[#398EAA]/15 flex items-center justify-center text-[#398EAA]">
          <TrendingUp className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-[#101820]">3.8x Organic Reach</p>
          <p className="text-[9px] text-[#101820]/60">Average Multiplier</p>
        </div>
      </motion.div>

      <motion.div 
        animate={{ y: [12, -12, 12], rotate: [0, -6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-48 right-[7%] hidden xl:flex items-center gap-2.5 p-3.5 rounded-2xl glass-card shadow-premium pointer-events-none"
      >
        <div className="w-8 h-8 rounded-xl bg-[#F9B735]/20 flex items-center justify-center text-[#F9B735]">
          <Award className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-[#101820]">Award-Grade 3D</p>
          <p className="text-[9px] text-[#101820]/60">Next-Gen Experiences</p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Value Proposition */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start z-10"
          >
            {/* Pill Tag */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#E6D2B1]/80 shadow-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F9B735] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#F9B735]"></span>
              </span>
              <span className="text-xs font-bold tracking-wider uppercase text-[#101820]/80">
                U.S. Digital Creative & 3D Agency
              </span>
              <span className="text-[#398EAA] font-bold text-xs">•</span>
              <span className="text-xs text-[#398EAA] font-semibold">
                Available for Q1/Q2
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#101820] leading-[1.08] mb-6 font-display">
              Calming the Chaos of{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-gradient-blue">Branding.</span>
                <motion.span 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  className="absolute bottom-2 left-0 h-3 bg-[#F9B735]/30 -z-0 rounded-full"
                />
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-[#101820]/75 leading-relaxed font-normal max-w-2xl mb-8">
              We turn bold ideas into unforgettable brands through strategy, creativity, and digital experiences that drive growth.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              {/* Primary CTA: Explore Services */}
              <a
                href="#services"
                onClick={handleCtaClick}
                className="w-full sm:w-auto group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#101820] text-white font-semibold text-sm tracking-wide shadow-xl hover:shadow-glow-blue transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Explore Our Services</span>
                <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#398EAA] transition-colors">
                  <ArrowUpRight className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>

              {/* Secondary CTA: Let's Work Together */}
              <a
                href="#contact"
                onClick={handleCtaClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-[#101820] font-semibold text-sm tracking-wide border border-[#E6D2B1] shadow-sm hover:border-[#398EAA] hover:bg-[#F0F7F9] transition-all duration-300 hover:scale-[1.02]"
              >
                <Sparkles className="w-4 h-4 text-[#F9B735]" />
                <span>Let's Work Together</span>
              </a>
            </div>

            {/* Credibility & Trust Row */}
            <div className="mt-12 pt-8 border-t border-[#E6D2B1]/40 flex flex-wrap items-center gap-y-4 gap-x-8 text-xs text-[#101820]/70">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#398EAA]" />
                <span>Verified Strategic Framework</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#F9B735]" />
                <span>Custom 3D & WebGL Craft</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1.5 overflow-hidden">
                  <span className="inline-block h-5 w-5 rounded-full ring-2 ring-white bg-[#398EAA] text-[9px] font-bold text-white flex items-center justify-center">NY</span>
                  <span className="inline-block h-5 w-5 rounded-full ring-2 ring-white bg-[#F9B735] text-[9px] font-bold text-[#101820] flex items-center justify-center">LA</span>
                </div>
                <span>Coast-to-Coast U.S. Presence</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Chamomile Flower Centerstage */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center min-h-[420px] sm:min-h-[500px]"
          >
            {/* Ambient Circular Frame Backdrop */}
            <div className="absolute inset-4 sm:inset-2 rounded-full border border-[#E6D2B1]/60 bg-gradient-to-b from-white/60 to-white/10 backdrop-blur-sm -z-0 pointer-events-none" />
            <div className="absolute inset-10 sm:inset-8 rounded-full border border-dashed border-[#398EAA]/30 -z-0 pointer-events-none animate-spin-slow" />

            {/* 3D WebGL Canvas */}
            <div className="relative w-full h-[450px] sm:h-[520px] flex items-center justify-center">
              <ThreeChamomileFlower 
                className="w-full h-full"
                interactive={true}
                scale={1.05}
                showParticles={true}
              />
            </div>

            {/* Bottom Floating Interaction Badge */}
            <div className="absolute -bottom-4 bg-white/95 backdrop-blur-md border border-[#E6D2B1] rounded-2xl px-5 py-3 shadow-xl flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#101820] p-1 flex items-center justify-center">
                <img 
                  src="/chamomile-logo.png" 
                  alt="Chamomile Flower Icon" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-[#101820] flex items-center gap-1.5">
                  The Chamomile Signature
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="text-[10px] text-[#101820]/60">
                  Interactive 3D Procedural Blossom
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Infinite Elegant Marquee Banner */}
      <div className="w-full mt-16 sm:mt-20 py-4 bg-[#101820] text-white overflow-hidden border-y border-[#398EAA]/30">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] whitespace-nowrap">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex items-center space-x-8 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#E6D2B1]/90">
              <span className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#F9B735]" />
                Strategic Clarity
              </span>
              <span className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#398EAA]" />
                Brand Transformation
              </span>
              <span className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#F9B735]" />
                Interactive 3D Web Experiences
              </span>
              <span className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#398EAA]" />
                Social Media Mastery
              </span>
              <span className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#F9B735]" />
                Performance Advertising
              </span>
              <span className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#398EAA]" />
                Conversion Architecture
              </span>
              <span className="flex items-center gap-3 pr-8">
                <span className="w-2 h-2 rounded-full bg-[#F9B735]" />
                Calming the Chaos
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
