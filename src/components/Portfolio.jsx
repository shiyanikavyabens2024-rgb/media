import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_PROJECTS } from '../data/content';
import { Sparkles, Eye, ArrowUpRight, X, Check, Layers, ExternalLink } from 'lucide-react';
import { soundManager } from '../utils/sound';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Branding', 'Website Design', 'Social Media', 'Digital Campaigns'];

  const filteredProjects = activeCategory === 'All' 
    ? PORTFOLIO_PROJECTS 
    : PORTFOLIO_PROJECTS.filter(p => p.category === activeCategory);

  const handleProjectClick = (project) => {
    soundManager.playPop();
    setSelectedProject(project);
  };

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-[#F7F8F6] relative overflow-hidden">
      {/* Background Soft Orbs */}
      <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-[#398EAA]/10 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#F9B735]/15 rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E6D2B1] shadow-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F9B735]" />
              <span className="text-xs font-bold tracking-wider uppercase text-[#101820]/70">
                Curated Concept Work
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#101820] tracking-tight font-display">
              Selected <span className="text-gradient-blue">Case Studies.</span>
            </h2>
            
            <p className="mt-3 text-base text-[#101820]/70 font-normal">
              A collection of bespoke brand architectures, 3D web platforms, and viral growth concepts crafted in the Chamomile studio.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    soundManager.playPop();
                    setActiveCategory(cat);
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'bg-[#101820] text-white shadow-md'
                      : 'bg-white text-[#101820]/70 hover:text-[#101820] border border-[#E6D2B1]/50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                onClick={() => handleProjectClick(project)}
                className="group cursor-pointer bg-white rounded-3xl overflow-hidden border border-[#E6D2B1]/60 hover:border-[#398EAA] shadow-premium hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Header / Concept Artwork Mockup */}
                <div className={`relative h-60 w-full bg-gradient-to-br ${project.bgGradient} flex items-center justify-center p-6 overflow-hidden`}>
                  
                  {/* Subtle Pattern Grid */}
                  <div className="absolute inset-0 bg-grid-pattern opacity-40" />

                  {/* Decorative Geometric 3D Mockup Badge */}
                  <div className="relative z-10 w-36 h-36 rounded-2xl bg-white/70 backdrop-blur-md border border-white/80 shadow-2xl flex flex-col items-center justify-center p-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-2">
                    <div className="w-12 h-12 rounded-full bg-[#101820] p-1.5 mb-2 shadow-sm">
                      <img src="/chamomile-logo.png" alt="Chamomile Logo" className="w-full h-full object-contain" />
                    </div>
                    <span className="text-[10px] font-bold text-[#101820] uppercase tracking-wider text-center line-clamp-1">
                      {project.title}
                    </span>
                    <span className="text-[9px] text-[#398EAA] font-semibold mt-0.5">
                      Concept Study
                    </span>
                  </div>

                  {/* Concept Badge */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#101820] text-white">
                      Concept Project
                    </span>
                  </div>

                  {/* Hover Eye Overlay */}
                  <div className="absolute inset-0 bg-[#101820]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-20">
                    <div className="px-4 py-2 rounded-full bg-white text-[#101820] text-xs font-bold flex items-center gap-2 shadow-lg">
                      <Eye className="w-3.5 h-3.5 text-[#398EAA]" />
                      <span>View Concept Case Study</span>
                    </div>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                      <span className="font-semibold text-[#398EAA]">{project.category}</span>
                      <span className="font-mono">{project.year}</span>
                    </div>

                    <h3 className="text-xl font-extrabold text-[#101820] font-display mb-2 group-hover:text-[#398EAA] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#101820]/70 line-clamp-2 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E6D2B1]/40 flex items-center justify-between">
                    <span className="text-xs font-bold text-[#101820]/80 group-hover:text-[#398EAA] transition-colors flex items-center gap-1">
                      Explore Spec
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <span className="text-[11px] text-[#F9B735] font-semibold">
                      {project.deliverables.length} Deliverables
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white w-full max-w-3xl rounded-3xl p-6 sm:p-10 shadow-2xl border border-[#E6D2B1] relative overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  soundManager.playPop();
                  setSelectedProject(null);
                }}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Tag & Category */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-[#101820] text-white">
                  Concept Case Study
                </span>
                <span className="text-xs font-semibold text-[#398EAA]">
                  {selectedProject.category} • {selectedProject.year}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black text-[#101820] font-display mb-2">
                {selectedProject.title}
              </h3>
              <p className="text-sm font-semibold text-[#398EAA] mb-6">
                {selectedProject.tag}
              </p>

              {/* Concept Hero Visual Box */}
              <div className={`h-48 sm:h-64 rounded-2xl bg-gradient-to-br ${selectedProject.bgGradient} flex items-center justify-center p-6 mb-6 border border-[#E6D2B1]/50 relative overflow-hidden`}>
                <div className="text-center z-10">
                  <div className="w-16 h-16 rounded-full bg-white p-2 mx-auto mb-3 shadow-lg flex items-center justify-center">
                    <img src="/chamomile-logo.png" alt="Logo" className="w-full h-full object-contain" />
                  </div>
                  <h4 className="text-lg sm:text-xl font-black text-[#101820] font-display">
                    {selectedProject.title}
                  </h4>
                  <p className="text-xs font-medium text-[#101820]/70 mt-1">
                    Bespoke Concept Architecture Produced by Chamomile Media
                  </p>
                </div>
              </div>

              <div className="space-y-6 text-sm text-[#101820]/80">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                    Concept Background & Strategy
                  </h4>
                  <p className="leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Key Deliverables */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                    Project Deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedProject.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2 p-2.5 rounded-xl bg-[#F7F8F6] border border-[#E6D2B1]/40 text-xs font-semibold text-[#101820]">
                        <Check className="w-4 h-4 text-[#398EAA] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Concept Benchmark Result */}
                <div className="p-4 rounded-2xl bg-[#F0F7F9] border border-[#398EAA]/30 flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-[#F9B735] shrink-0" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#398EAA] block">
                      Simulated Impact Benchmark
                    </span>
                    <span className="text-sm font-semibold text-[#101820]">
                      {selectedProject.metrics}
                    </span>
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                <a
                  href="#contact"
                  onClick={() => {
                    soundManager.playPop();
                    setSelectedProject(null);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#101820] text-white font-semibold text-xs sm:text-sm tracking-wide shadow-lg hover:shadow-glow-blue transition-all"
                >
                  <span>Build a Similar Experience</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F9B735]" />
                </a>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-xs font-medium text-gray-500 hover:text-gray-800"
                >
                  Close Case Study
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
