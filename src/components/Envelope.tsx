import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MailOpen } from 'lucide-react';

interface EnvelopeProps {
  onUnlock: () => void;
}

export default function Envelope({ onUnlock }: EnvelopeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setIsOpen(true);
    // Play a gentle sound effect if possible, or just delay before full unlock
    setTimeout(() => {
      onUnlock();
    }, 1800); // Wait for the gorgeous slide-out animation to finish
  };

  return (
    <div 
      className="fixed inset-0 flex flex-col items-center justify-center bg-[#FDFBF7] overflow-hidden px-4 select-none"
      id="envelope-container"
    >
      {/* Decorative Floating Petals */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-[#FFB7C5] rounded-full"
            style={{
              width: Math.random() * 12 + 6,
              height: Math.random() * 12 + 6,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.6 + 0.2,
            }}
            animate={{
              y: ['0vh', '100vh'],
              x: ['0vw', `${(Math.random() - 0.5) * 20}vw`],
              rotate: [0, 360],
            }}
            transition={{
              duration: Math.random() * 10 + 8,
              repeat: Infinity,
              ease: 'linear',
              delay: Math.random() * -10,
            }}
          />
        ))}
      </div>

      {/* Main Container */}
      <div className="text-center z-10 max-w-md w-full px-4">
        {/* Intro Greeting */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <h1 className="font-serif text-4xl md:text-5xl text-[#4A3E3D] mb-3">
            Untuk Favoritku,
          </h1>
          <p className="font-sans text-xs tracking-widest text-[#4A3E3D]/60 uppercase">
            Sentuh amplop di bawah untuk membuka kenangan kita
          </p>
        </motion.div>

        {/* Envelope Structure */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', damping: 15 }}
          className="relative w-80 h-56 mx-auto cursor-pointer"
          onClick={handleOpen}
          id="envelope-wrapper"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Shadow */}
          <div className="absolute inset-0 bg-black/5 rounded-2xl blur-lg transform translate-y-4 scale-95" />

          {/* Envelope Body */}
          <div className="absolute inset-0 bg-[#FFB7C5]/10 border border-[#FFB7C5]/30 rounded-2xl overflow-visible backdrop-blur-sm shadow-sm flex items-center justify-center">
            
            {/* Triangular Flap (Back panel styling) */}
            <div className="absolute inset-0 bg-[#FFB7C5]/15 rounded-2xl" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 50% 55%)' }} />
            
            {/* Left/Right folding flaps */}
            <div className="absolute inset-0 bg-[#FFB7C5]/5 rounded-2xl" style={{ clipPath: 'polygon(0% 100%, 50% 50%, 0% 0%)' }} />
            <div className="absolute inset-0 bg-[#FFB7C5]/5 rounded-2xl" style={{ clipPath: 'polygon(100% 100%, 50% 50%, 100% 0%)' }} />
            
            {/* Bottom Folding Flap */}
            <div className="absolute inset-0 bg-[#FFB7C5]/10 border-t border-[#FFB7C5]/20 rounded-2xl" style={{ clipPath: 'polygon(0% 100%, 100% 100%, 50% 48%)' }} />

            {/* Pulsing Seal */}
            <AnimatePresence>
              {!isOpen && (
                <motion.div
                  className="absolute z-30 flex flex-col items-center justify-center"
                  id="wax-seal"
                  exit={{ scale: 0, opacity: 0, rotate: 180 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-14 h-14 bg-rose-500 rounded-full flex items-center justify-center shadow-lg border border-rose-400"
                  >
                    <Heart className="w-6 h-6 text-white fill-current" />
                  </motion.div>
                  <span className="mt-2 text-[10px] tracking-widest text-[#4A3E3D]/50 uppercase font-bold">
                    Tekan di sini
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Letter Sliding Out Animation */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ y: 0, opacity: 0, scale: 0.9 }}
                  animate={{ y: -120, opacity: 1, scale: 1 }}
                  exit={{ y: -200, opacity: 0 }}
                  transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
                  className="absolute z-20 w-72 h-44 bg-white rounded-xl shadow-xl border border-[#FFB7C5]/30 p-5 flex flex-col justify-between"
                  id="sliding-letter"
                >
                  <div className="border-b border-[#FFB7C5]/20 pb-2">
                    <h3 className="font-serif text-xl text-rose-600">
                      Our Special Memory
                    </h3>
                  </div>
                  <p className="text-xs italic text-[#4A3E3D]/70 leading-relaxed font-serif text-left">
                    "Ada sejuta cerita yang kita rangkai bersama. Ini adalah bouquet rahasia yang kupersembahkan khusus untukmu..."
                  </p>
                  <div className="flex justify-between items-center text-[9px] uppercase tracking-wider text-gray-400 font-bold">
                    <span>With Love,</span>
                    <Heart className="w-3 h-3 text-rose-500 fill-current" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Opening Top Flap Animation (We visualised it via the sliding letter, let's keep it simple and ultra elegant!) */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-1/2 bg-[#FFB7C5]/20 border-b border-[#FFB7C5]/30 origin-top"
            style={{ clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)', zIndex: 15 }}
            animate={isOpen ? { rotateX: 180, opacity: 0 } : {}}
            transition={{ duration: 0.6 }}
          />
        </motion.div>

        {/* Music Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.8 }}
          className="mt-8 flex items-center justify-center gap-2 text-[#4A3E3D]/60 text-xs"
        >
          <MailOpen className="w-4 h-4 animate-bounce" />
          <span>Mengaktifkan musik romantis setelah dibuka</span>
        </motion.div>
      </div>
    </div>
  );
}
