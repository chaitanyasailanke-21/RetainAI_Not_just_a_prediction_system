import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Zap } from 'lucide-react';

interface FlashyBinaryBoisBannerProps {
  isVisible: boolean;
  actionText?: string;
}

export const FlashyBinaryBoisBanner: React.FC<FlashyBinaryBoisBannerProps> = ({
  isVisible,
  actionText = 'Authenticating with Firebase...'
}) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -25, transition: { duration: 0.8, ease: 'easeInOut' } }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed top-8 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#0d1527]/95 via-[#18122B]/95 to-[#0b192e]/95 border-2 border-[#4d8eff]/60 shadow-[0_0_50px_rgba(77,142,255,0.45)] backdrop-blur-xl flex items-center gap-3.5 text-center min-w-[300px] justify-center"
        >
          {/* Pulsing neon icon */}
          <div className="relative flex items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#0052cc] to-[#38bdf8] flex items-center justify-center text-white shadow-lg shadow-blue-500/50">
              <Sparkles className="w-4 h-4 text-white animate-spin" style={{ animationDuration: '3s' }} />
            </div>
          </div>

          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#38bdf8]">
                SECURE AUTH GATE
              </span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
            <div className="text-base sm:text-lg font-black tracking-tight bg-gradient-to-r from-[#ffffff] via-[#60a5fa] to-[#c084fc] bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(96,165,250,0.5)]">
              By Binary Bois
            </div>
            {actionText && (
              <span className="text-[11px] text-[#93c5fd] font-medium mt-0.5">
                {actionText}
              </span>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
