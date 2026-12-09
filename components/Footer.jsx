import React from 'react';
import { ArrowUp, Instagram, Linkedin, Twitter, Mail, MapPin, Sparkles } from 'lucide-react';
import { AGENCY_DETAILS } from '../data/content';
import { soundManager } from '../utils/sound';

export default function Footer() {
  const scrollToTop = () => {
    soundManager.playPop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About Us', href: '#about' },
    { name: 'Creative Process', href: '#process' },
    { name: 'Portfolio & Work', href: '#portfolio' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Growth Calculator', href: '#growth-calculator' },
    { name: 'Contact Studio', href: '#contact' },
  ];

  const serviceLinks = [
    'Brand Identity & Strategy',
    'Social Media Management',
    'Content Creation',
    'Website Design & 3D Development',
    'Performance Marketing',
    'Digital Advertising'
  ];

  return (
    <footer className="bg-[#101820] text-white pt-20 pb-12 relative overflow-hidden border-t border-[#398EAA]/30">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#398EAA]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Info (Cols 1-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Official Logo Badge */}
              <a href="#" onClick={scrollToTop} className="inline-flex items-center gap-3.5 group mb-6">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#E6D2B1] bg-[#101820] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
                  <img 
                    src="/chamomile-logo.png" 
                    alt="Chamomile Media Logo" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="font-display font-extrabold text-2xl tracking-tight text-white block leading-none">
                    CHAMOMILE
                  </span>
                  <span className="text-xs tracking-[0.25em] font-bold text-[#398EAA] uppercase leading-tight mt-1 block">
                    MEDIA
                  </span>
                </div>
              </a>

              <p className="text-sm text-[#E6D2B1]/80 leading-relaxed max-w-sm mb-6">
                {AGENCY_DETAILS.description}
              </p>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#E6D2B1]">
                <Sparkles className="w-3.5 h-3.5 text-[#F9B735]" />
                <span>U.S. Digital Creative Agency • Est. {AGENCY_DETAILS.established}</span>
              </div>
            </div>

            {/* Social channels */}
            <div className="flex items-center gap-3 mt-8">
              <a
                href={AGENCY_DETAILS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram @chamomile.media"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#F9B735] hover:bg-[#398EAA] hover:text-white transition-all hover:scale-105"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={AGENCY_DETAILS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:bg-[#398EAA] hover:text-white transition-all hover:scale-105"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={AGENCY_DETAILS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                title="Twitter / X"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 hover:bg-[#398EAA] hover:text-white transition-all hover:scale-105"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation (Cols 6-8) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#F9B735] mb-5">
              EXPLORE STUDIO
            </h4>
            <ul className="space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={() => soundManager.playPop()}
                    className="text-white/70 hover:text-[#398EAA] transition-colors inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services (Cols 9-12) */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-[#F9B735] mb-5">
              DISCIPLINES
            </h4>
            <ul className="space-y-3 text-sm mb-6">
              {serviceLinks.map((serv) => (
                <li key={serv}>
                  <a
                    href="#services"
                    onClick={() => soundManager.playPop()}
                    className="text-white/70 hover:text-[#398EAA] transition-colors inline-block"
                  >
                    {serv}
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs text-white/60 mb-2">
                <MapPin className="w-3.5 h-3.5 text-[#398EAA]" />
                <span>{AGENCY_DETAILS.headquarters}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-white/60">
                <Mail className="w-3.5 h-3.5 text-[#F9B735]" />
                <a href={`mailto:${AGENCY_DETAILS.email}`} className="hover:text-white transition-colors">
                  {AGENCY_DETAILS.email}
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div>
            © {new Date().getFullYear()} Chamomile Media, LLC. All rights reserved. Calming the Chaos of Branding.
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            
            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-[#398EAA] flex items-center justify-center text-white/80 hover:text-white transition-colors"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
