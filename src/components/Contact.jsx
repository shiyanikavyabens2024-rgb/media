import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Mail, MapPin, Send, Instagram, Linkedin, Twitter, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { AGENCY_DETAILS } from '../data/content';
import { soundManager } from '../utils/sound';

export default function Contact({ prefilledService = '', prefilledEstimate = null }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Brand Identity & Strategy',
    budget: '$15k - $30k',
    details: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setFormData(prev => ({ ...prev, service: prefilledService }));
    }
  }, [prefilledService]);

  useEffect(() => {
    if (prefilledEstimate) {
      setFormData(prev => ({
        ...prev,
        budget: prefilledEstimate.budget || prev.budget,
        details: `[Projected from Growth Calculator]\nGoal: ${prefilledEstimate.goal}\nRecommended Suite: ${prefilledEstimate.package}\nTarget Budget: ${prefilledEstimate.budget}`
      }));
    }
  }, [prefilledEstimate]);

  const serviceOptions = [
    'Brand Identity & Strategy',
    'Social Media Management',
    'Content Creation',
    'Website Design & Development',
    'Performance Marketing',
    'Digital Advertising',
    'Full-Service Transformation'
  ];

  const budgetOptions = [
    '$5k - $15k',
    '$15k - $30k',
    '$30k - $50k',
    '$50k+'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    soundManager.playPop();

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      soundManager.playChime();

      // Confetti burst
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#398EAA', '#F9B735', '#E6D2B1', '#101820']
      });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-white relative overflow-hidden">
      {/* Background Soft Orbs */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#398EAA]/15 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#F9B735]/15 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Headline & Studio Info */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F7F9] border border-[#398EAA]/30 text-[#398EAA] mb-4">
                <span className="w-2 h-2 rounded-full bg-[#F9B735]" />
                <span className="text-xs font-bold tracking-wider uppercase">
                  Begin Your Evolution
                </span>
              </div>

              <h2 className="text-4xl sm:text-6xl font-extrabold text-[#101820] tracking-tight leading-[1.08] font-display mb-6">
                Let's Grow Something{' '}
                <span className="text-gradient-blue">Beautiful.</span>
              </h2>

              <p className="text-base sm:text-lg text-[#101820]/75 leading-relaxed font-normal mb-8">
                Ready to calm the chaos and build a magnetic, unforgettable brand? Share your vision with our team and let’s architect your category advantage.
              </p>

              {/* Contact Information Cards */}
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F8F6] border border-[#E6D2B1]/60">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E6D2B1] flex items-center justify-center text-[#398EAA] shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#101820]/50">
                      Direct Inquiries
                    </div>
                    <a href={`mailto:${AGENCY_DETAILS.email}`} className="text-sm font-bold text-[#101820] hover:text-[#398EAA] transition-colors">
                      {AGENCY_DETAILS.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#F7F8F6] border border-[#E6D2B1]/60">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#E6D2B1] flex items-center justify-center text-[#F9B735] shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#101820]/50">
                      Studio Locations
                    </div>
                    <div className="text-sm font-bold text-[#101820]">
                      {AGENCY_DETAILS.headquarters}
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels (Instagram reference prominently featured) */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#101820]/50 mb-3">
                  Connect & Follow
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={AGENCY_DETAILS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#101820] text-white text-xs font-semibold hover:bg-[#398EAA] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#F9B735]" />
                    <span>@chamomile.media</span>
                  </a>
                  <a
                    href={AGENCY_DETAILS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-[#E6D2B1] flex items-center justify-center text-[#101820] hover:text-[#398EAA] hover:border-[#398EAA] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={AGENCY_DETAILS.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-[#E6D2B1] flex items-center justify-center text-[#101820] hover:text-[#398EAA] hover:border-[#398EAA] transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: High-End Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#F7F8F6] rounded-3xl p-8 sm:p-12 border border-[#E6D2B1]/80 shadow-2xl relative">
              
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#398EAA] text-white flex items-center justify-center mx-auto mb-6 shadow-glow-blue">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101820] font-display mb-3">
                      Inquiry Received!
                    </h3>
                    <p className="text-sm sm:text-base text-[#101820]/70 max-w-md mx-auto mb-8">
                      Thank you for reaching out to Chamomile Media. A senior strategist will review your project brief and connect within 24 business hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-full border border-[#398EAA] text-[#398EAA] text-xs font-bold hover:bg-[#398EAA] hover:text-white transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#101820] mb-2">
                          Your Full Name <span className="text-[#398EAA]">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Alexandra Hayes"
                          className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#E6D2B1]/60 focus:border-[#398EAA] focus:ring-2 focus:ring-[#398EAA]/20 outline-none text-sm transition-all text-[#101820]"
                        />
                      </div>

                      {/* Business Email */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#101820] mb-2">
                          Business Email <span className="text-[#398EAA]">*</span>
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="alex@yourbrand.com"
                          className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#E6D2B1]/60 focus:border-[#398EAA] focus:ring-2 focus:ring-[#398EAA]/20 outline-none text-sm transition-all text-[#101820]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Company Name */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#101820] mb-2">
                          Company / Brand Name <span className="text-[#398EAA]">*</span>
                        </label>
                        <input
                          type="text"
                          name="company"
                          required
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="e.g. Lumina Botanicals"
                          className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#E6D2B1]/60 focus:border-[#398EAA] focus:ring-2 focus:ring-[#398EAA]/20 outline-none text-sm transition-all text-[#101820]"
                        />
                      </div>

                      {/* Service Interested In */}
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#101820] mb-2">
                          Service Interested In
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#E6D2B1]/60 focus:border-[#398EAA] focus:ring-2 focus:ring-[#398EAA]/20 outline-none text-sm transition-all text-[#101820]"
                        >
                          {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Target Budget Selector */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#101820] mb-2">
                        Estimated Budget Range
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {budgetOptions.map((b) => (
                          <button
                            type="button"
                            key={b}
                            onClick={() => {
                              soundManager.playPop();
                              setFormData({ ...formData, budget: b });
                            }}
                            className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                              formData.budget === b
                                ? 'bg-[#101820] text-white shadow-sm'
                                : 'bg-white text-[#101820]/70 border border-[#E6D2B1]/50 hover:border-[#398EAA]'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Project Details */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#101820] mb-2">
                        Project Details & Vision <span className="text-[#398EAA]">*</span>
                      </label>
                      <textarea
                        name="details"
                        required
                        rows="4"
                        value={formData.details}
                        onChange={handleChange}
                        placeholder="Tell us about your brand goals, challenges, desired timeline, or any specific inspirations..."
                        className="w-full px-4 py-3.5 rounded-xl bg-white border border-[#E6D2B1]/60 focus:border-[#398EAA] focus:ring-2 focus:ring-[#398EAA]/20 outline-none text-sm transition-all text-[#101820]"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full relative group overflow-hidden py-4 px-8 rounded-full bg-[#101820] text-white font-bold text-sm tracking-wider uppercase shadow-xl hover:shadow-glow-blue transition-all duration-300 disabled:opacity-50"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        {isSubmitting ? (
                          <>
                            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Transmitting Vision...</span>
                          </>
                        ) : (
                          <>
                            <span>Start Your Project</span>
                            <Sparkles className="w-4 h-4 text-[#F9B735]" />
                          </>
                        )}
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#398EAA] to-[#2C738B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </button>

                    <div className="text-center text-[11px] text-[#101820]/50">
                      ⚡ We strictly protect NDA & IP. Senior leadership responds within 24 business hours.
                    </div>
                  </form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
