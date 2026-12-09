import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const duration = 1600; // ms
    const intervalTime = 20;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#101820] text-white select-none overflow-hidden"
        >
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#398EAA]/20 via-[#F9B735]/15 to-transparent blur-3xl pointer-events-none" />

          {/* Chamomile Flower Blossom & Logo */}
          <div className="relative mb-8 flex flex-col items-center">
            {/* Pulsing Aura Rings */}
            <motion.div 
              animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -inset-6 rounded-full border border-[#F9B735]/30 pointer-events-none"
            />
            <motion.div 
              animate={{ scale: [1, 1.45, 1], opacity: [0.15, 0.4, 0.15] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              className="absolute -inset-12 rounded-full border border-[#398EAA]/25 pointer-events-none"
            />

            {/* Official Chamomile Logo Badge */}
            <motion.div
              initial={{ scale: 0.7, rotate: -25, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden shadow-2xl shadow-[#398EAA]/30 border-2 border-[#E6D2B1]/40 p-1 bg-[#101820]"
            >
              <img 
                src="/chamomile-logo.png" 
                alt="Chamomile Media" 
                className="w-full h-full object-contain filter drop-shadow-[0_10px_20px_rgba(57,142,170,0.4)]"
              />
            </motion.div>
          </div>

          {/* Agency Brand Name */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center px-4"
          >
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 font-display">
              CHAMOMILE <span className="text-[#398EAA]">MEDIA</span>
            </h1>
            <p className="text-xs md:text-sm tracking-[0.25em] uppercase text-[#E6D2B1] font-medium">
              Calming the Chaos of Branding
            </p>
          </motion.div>

          {/* Progress Bar & Percentage Counter */}
          <div className="w-56 md:w-64 mt-8 flex flex-col items-center">
            <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#398EAA] via-[#F9B735] to-[#E6D2B1]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            <div className="flex justify-between w-full mt-2 text-xs font-mono text-[#E6D2B1]/70">
              <span className="tracking-widest uppercase">Initializing Studio</span>
              <span className="text-[#F9B735] font-semibold">{Math.round(progress)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
