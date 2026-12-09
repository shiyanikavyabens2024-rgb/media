import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICES } from '../data/content';
import { Sparkles, Share2, Palette, Globe, TrendingUp, Target, ArrowRight, X, Check, Clock, Shield } from 'lucide-react';
import { soundManager } from '../utils/sound';

export default function Services({ onSelectServiceForContact }) {
  const [selectedService, setSelectedService] = useState(null);

  const iconMap = {
    Sparkles,
    Share2,
    Palette,
    Globe,
    TrendingUp,
    Target
  };

  const handleCardClick = (service) => {
    soundManager.playPop();
    setSelectedService(service);
  };

  return (
    <section id="services" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Background radial gradient */}
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-[#398EAA]/10 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#F9B735]/10 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F7F9] border border-[#398EAA]/30 text-[#398EAA] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F9B735]" />
            <span className="text-xs font-bold tracking-wider uppercase">
              Full-Suite Creative Capabilities
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#101820] tracking-tight font-display">
            Our Core <span className="text-gradient-blue">Services.</span>
          </h2>
          
          <p className="mt-4 text-base sm:text-lg text-[#101820]/70 max-w-2xl mx-auto font-normal">
            Every touchpoint matters. We integrate high-aesthetic design, 3D interactive craft, and algorithmic marketing to build enduring category leaders.
          </p>
        </div>

        {/* 6 Interactive Service Cards with 3D Hover & Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon] || Sparkles;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="group relative bg-[#F7F8F6] hover:bg-white rounded-3xl p-8 border border-[#E6D2B1]/60 hover:border-[#398EAA] shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Top Badge & Number */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-white border border-[#E6D2B1]/60 text-[#101820]/75 group-hover:bg-[#398EAA]/10 group-hover:text-[#398EAA] group-hover:border-[#398EAA]/30 transition-colors">
                      {service.badge}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#101820]/30 group-hover:text-[#398EAA] transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Icon with 3D depth background */}
                  <div className="w-14 h-14 rounded-2xl bg-white border border-[#E6D2B1]/50 shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#101820] group-hover:text-[#F9B735] transition-all duration-300 text-[#398EAA]">
                    <Icon className="w-7 h-7 transition-colors" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#101820] mb-3 font-display group-hover:text-[#398EAA] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#101820]/75 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Quick deliverable preview pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {service.deliverables.slice(0, 3).map((item) => (
                      <span 
                        key={item} 
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white/80 border border-[#E6D2B1]/40 text-[#101820]/70"
                      >
                        {item}
                      </span>
                    ))}
                    {service.deliverables.length > 3 && (
                      <span className="text-[11px] font-semibold px-2 py-1 text-[#398EAA]">
                        +{service.deliverables.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom Action: Learn More */}
                <div className="pt-4 border-t border-[#E6D2B1]/40 flex items-center justify-between">
                  <button
                    onClick={() => handleCardClick(service)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#101820] group-hover:text-[#398EAA] transition-colors focus:outline-none"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                  <span className="text-[11px] font-medium text-[#101820]/50 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#F9B735]" />
                    {service.timeline}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Interactive Modal for "Learn More" */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E6D2B1] relative overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  soundManager.playPop();
                  setSelectedService(null);
                }}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Service Header */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[#F0F7F9] text-[#398EAA] border border-[#398EAA]/30">
                  {selectedService.badge}
                </span>
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#F9B735]" />
                  Timeline: {selectedService.timeline}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101820] font-display mb-3">
                {selectedService.title}
              </h3>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6">
                {selectedService.shortDesc}
              </p>

              {/* Business Impact Box */}
              <div className="p-4 rounded-2xl bg-[#F0F7F9] border border-[#398EAA]/20 mb-6">
                <div className="text-xs font-bold uppercase tracking-wider text-[#398EAA] mb-1">
                  Business Impact
                </div>
                <div className="text-sm font-medium text-[#101820]">
                  {selectedService.impact}
                </div>
              </div>

              {/* Comprehensive Deliverables Checklist */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                  Scope of Deliverables
                </h4>
                <div className="space-y-2.5">
                  {selectedService.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-3 p-3 rounded-xl bg-[#F7F8F6] border border-[#E6D2B1]/40">
                      <Check className="w-4 h-4 text-[#398EAA] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm font-medium text-[#101820]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="#contact"
                  onClick={() => {
                    soundManager.playPop();
                    if (onSelectServiceForContact) {
                      onSelectServiceForContact(selectedService.title);
                    }
                    setSelectedService(null);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#101820] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg hover:shadow-glow-blue transition-all"
                >
                  <span>Inquire About This Service</span>
                  <ArrowRight className="w-4 h-4 text-[#F9B735]" />
                </a>

                <button
                  onClick={() => setSelectedService(null)}
                  className="text-xs font-medium text-gray-500 hover:text-gray-800"
                >
                  Close Window
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
