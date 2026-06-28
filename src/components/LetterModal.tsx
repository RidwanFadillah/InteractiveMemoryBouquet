import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Letter } from '../types';
import { X, Heart, Calendar } from 'lucide-react';

interface LetterModalProps {
  letter: Letter | null;
  onClose: () => void;
}

export default function LetterModal({ letter, onClose }: LetterModalProps) {
  return (
    <AnimatePresence>
      {letter && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          id="letter-modal-backdrop"
          onClick={onClose}
        >
          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 250 }}
            className="relative w-full max-w-lg bg-[#FDFBF7] border border-[#FFB7C5]/30 rounded-2xl shadow-2xl overflow-hidden p-6 md:p-8"
            onClick={(e) => e.stopPropagation()} // stop event bubbling
            id="letter-modal-content"
          >
            {/* Elegant Flower Watermark (Background Accent) */}
            <div 
              className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full pointer-events-none opacity-5"
              style={{ backgroundColor: letter.color }}
            />

            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#FFB7C5]/10 text-[#4A3E3D]/60 hover:text-[#4A3E3D] transition-colors duration-200"
              aria-label="Tutup"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Polaroid/Stationery Header */}
            <div className="flex items-center gap-3 border-b border-[#FFB7C5]/20 pb-4 mb-6">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-inner"
                style={{ backgroundColor: letter.color }}
              >
                {letter.flowerName[0]}
              </div>
              <div>
                <h4 className="font-sans text-xs uppercase tracking-widest text-[#4A3E3D]/50 font-bold">
                  Bunga: {letter.flowerName} ({letter.englishName})
                </h4>
                <div className="flex items-center gap-1.5 text-xs text-[#4A3E3D]/70 mt-0.5">
                  <Calendar className="w-3.5 h-3.5 text-[#FFB7C5]" />
                  <span>{letter.date}</span>
                </div>
              </div>
            </div>

            {/* Letter Content Area */}
            <div className="space-y-4 my-6">
              <h3 className="font-serif text-3xl md:text-4xl text-[#4A3E3D] leading-tight">
                {letter.title}
              </h3>
              
              <div className="font-serif text-lg md:text-xl text-[#4A3E3D]/85 leading-relaxed pt-2 pl-4 border-l-2 border-[#FFB7C5]/30 italic whitespace-pre-line">
                "{letter.content}"
              </div>
            </div>

            {/* Letter Footer */}
            <div className="flex justify-between items-center border-t border-[#FFB7C5]/10 pt-4 mt-8">
              <div className="flex items-center gap-2 text-xs font-sans tracking-wider uppercase text-[#4A3E3D]/40 font-bold">
                <span>Dibuat dengan cinta</span>
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" />
              </div>
              <button 
                onClick={onClose}
                className="px-5 py-2 rounded-full bg-[#FFB7C5] hover:bg-[#FFB7C5]/90 text-[#4A3E3D] font-sans text-xs font-semibold tracking-wider transition-all duration-200 shadow-sm hover:shadow active:scale-95"
              >
                Tutup Surat
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
