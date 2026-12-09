import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from '../data/content';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/sound';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    soundManager.playPop();
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    soundManager.playPop();
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E6D2B1]/20 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F7F9] border border-[#398EAA]/30 text-[#398EAA] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#F9B735]" />
            <span className="text-xs font-bold tracking-wider uppercase">
              Partner Feedback Placeholders
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#101820] tracking-tight font-display">
            Words of <span className="text-gradient-blue">Distinction.</span>
          </h2>
          
          <p className="mt-4 text-xs sm:text-sm text-[#101820]/60 uppercase tracking-widest font-mono">
            Sample reflections from concept collaborative partners
          </p>
        </div>

        {/* Testimonial Card Slider */}
        <div className="relative bg-[#F7F8F6] rounded-3xl p-8 sm:p-14 border border-[#E6D2B1]/80 shadow-2xl overflow-hidden">
          
          {/* Subtle Quote Icon Watermark */}
          <Quote className="absolute top-6 right-8 w-24 h-24 text-[#E6D2B1]/30 rotate-180 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
              className="relative z-10"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1 mb-6 text-[#F9B735]">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              {/* Quote Body */}
              <blockquote className="text-xl sm:text-2xl md:text-3xl font-medium text-[#101820] leading-snug font-serif italic mb-8">
                "{current.quote}"
              </blockquote>

              {/* Author & Concept Label */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#E6D2B1]/50">
                <div className="flex items-center gap-4">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#398EAA] shadow-sm"
                  />
                  <div>
                    <h4 className="font-extrabold text-base text-[#101820] font-display">
                      {current.name}
                    </h4>
                    <p className="text-xs text-[#101820]/70">
                      {current.role} • <span className="font-semibold text-[#398EAA]">{current.company}</span>
                    </p>
                    <p className="text-[11px] text-[#101820]/50">
                      {current.location}
                    </p>
                  </div>
                </div>

                <div className="inline-block self-start sm:self-center">
                  <span className="text-[11px] font-mono tracking-wider uppercase px-3 py-1 rounded-full bg-white border border-[#E6D2B1] text-[#101820]/70">
                    {current.tag}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <div className="flex items-center justify-between mt-8 pt-4">
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    soundManager.playPop();
                    setCurrentIndex(i);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === currentIndex ? 'w-8 bg-[#398EAA]' : 'w-2 bg-[#E6D2B1]'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="w-11 h-11 rounded-full bg-white border border-[#E6D2B1] hover:border-[#398EAA] text-[#101820] flex items-center justify-center transition-colors shadow-sm hover:scale-105 active:scale-95"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="w-11 h-11 rounded-full bg-[#101820] text-white hover:bg-[#398EAA] flex items-center justify-center transition-colors shadow-sm hover:scale-105 active:scale-95"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
