import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Volume2, VolumeX, ArrowRight, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/sound';

export default function Navbar({ onOpenContactModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Process', href: '#process' },
    { name: 'Work', href: '#portfolio' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'ROI Estimator', href: '#growth-calculator' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    soundManager.playPop();
    setMobileMenuOpen(false);
  };

  const toggleSound = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
    if (!muted) soundManager.playChime();
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 pt-4 transition-all duration-300">
      <div 
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled 
            ? 'bg-white/85 backdrop-blur-md shadow-premium border border-[#E6D2B1]/40 py-3 px-5 sm:px-6' 
            : 'bg-white/50 backdrop-blur-sm border border-white/60 py-4 px-5 sm:px-6'
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo & Signature */}
          <a 
            href="#" 
            onClick={(e) => handleLinkClick(e, '#')} 
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#E6D2B1] bg-[#101820] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
              <img 
                src="/chamomile-logo.png" 
                alt="Chamomile Media Logo" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg tracking-tight text-[#101820] group-hover:text-[#398EAA] transition-colors leading-none">
                CHAMOMILE
              </span>
              <span className="text-[10px] tracking-[0.2em] font-semibold text-[#398EAA] uppercase leading-tight mt-0.5">
                MEDIA
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-sm font-medium text-[#101820]/80 hover:text-[#398EAA] transition-colors relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#398EAA] transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              title={isMuted ? "Unmute Ambient Chimes" : "Mute Sound"}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-[#E6D2B1]/60 text-[#101820]/70 hover:text-[#398EAA] hover:border-[#398EAA] bg-white/60 transition-all hover:scale-105"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#398EAA]" />}
            </button>

            {/* CTA Button */}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="relative group overflow-hidden inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#101820] text-white text-xs md:text-sm font-semibold tracking-wide hover:shadow-glow-blue transition-all duration-300 hover:scale-[1.02]"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Let's Talk
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#398EAA] to-[#2C738B] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </a>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleSound}
              className="w-9 h-9 rounded-full flex items-center justify-center border border-[#E6D2B1]/60 text-[#101820]/70 bg-white/60"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#398EAA]" />}
            </button>
            <button
              onClick={() => {
                soundManager.playPop();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 rounded-xl text-[#101820] hover:text-[#398EAA] focus:outline-none"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden mt-3 max-w-7xl mx-auto bg-white/95 backdrop-blur-xl border border-[#E6D2B1]/50 rounded-2xl shadow-2xl p-6 overflow-hidden"
          >
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-base font-semibold text-[#101820] hover:text-[#398EAA] transition-colors py-1 flex items-center justify-between border-b border-gray-100/80"
                >
                  <span>{link.name}</span>
                  <ArrowRight className="w-4 h-4 text-[#398EAA]" />
                </a>
              ))}
            </nav>

            <div className="mt-6 pt-4 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={(e) => handleLinkClick(e, '#contact')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#101820] text-white text-sm font-semibold tracking-wide shadow-md"
              >
                <span>Start Your Project</span>
                <Sparkles className="w-4 h-4 text-[#F9B735]" />
              </a>
              <div className="text-center text-xs text-[#101820]/60 mt-1">
                U.S. Digital Creative Agency • New York & Los Angeles
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
