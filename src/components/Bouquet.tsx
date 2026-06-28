import React from 'react';
import { motion } from 'motion/react';
import { Letter } from '../types';
import { lettersData } from '../data';
import { Sparkles } from 'lucide-react';

interface BouquetProps {
  onSelectLetter: (letter: Letter) => void;
}

export default function Bouquet({ onSelectLetter }: BouquetProps) {
  // Let's position the 6 flowers on the bouquet coordinates
  // Width: 400, Height: 450
  const flowers = [
    {
      ...lettersData[0], // Rose (Red)
      cx: 200,
      cy: 130,
      radius: 36,
      svgPath: (
        <g>
          {/* Rose Petals (layered curves) */}
          <circle cx="0" cy="0" r="30" className="fill-rose-500 opacity-90" />
          <path d="M-15,-15 C-25,5 -5,25 15,15 C25,-5 5,-25 -15,-15 Z" className="fill-rose-600" />
          <path d="M-5,-5 C-15,15 15,15 5,-5 Z" className="fill-rose-700" />
          <circle cx="0" cy="0" r="8" className="fill-rose-800" />
          <path d="M-22,-22 C-10,-35 10,-35 22,-22" fill="none" stroke="#FFB7C5" strokeWidth="2" opacity="0.6" />
        </g>
      ),
      glowColor: 'rgba(225, 29, 72, 0.5)'
    },
    {
      ...lettersData[1], // Daisy (Amber-Yellow center, White petals)
      cx: 110,
      cy: 200,
      radius: 32,
      svgPath: (
        <g>
          {/* Daisy Petals */}
          {[...Array(12)].map((_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="18"
              rx="6"
              ry="16"
              transform={`rotate(${i * 30})`}
              className="fill-white stroke-[#4A3E3D]/10"
              strokeWidth="0.5"
            />
          ))}
          <circle cx="0" cy="0" r="10" className="fill-amber-400 stroke-amber-500" strokeWidth="1" />
        </g>
      ),
      glowColor: 'rgba(251, 191, 36, 0.5)'
    },
    {
      ...lettersData[2], // Tulip (Pink)
      cx: 290,
      cy: 190,
      radius: 30,
      svgPath: (
        <g>
          {/* Tulip Bud */}
          <path d="M-20,10 C-30,-20 0,-40 0,-40 C0,-40 30,-20 20,10 C15,25 -15,25 -20,10 Z" className="fill-pink-400" />
          <path d="M-10,10 C-15,-15 15,-15 10,10 Z" className="fill-pink-500" />
          <path d="M-5,10 C-10,0 10,0 5,10 Z" className="fill-pink-600" />
        </g>
      ),
      glowColor: 'rgba(244, 114, 182, 0.5)'
    },
    {
      ...lettersData[3], // Lavender (Violet clusters)
      cx: 120,
      cy: 110,
      radius: 28,
      svgPath: (
        <g transform="rotate(-15)">
          {/* Lavender stalk of purple buds */}
          <line x1="0" y1="30" x2="0" y2="-40" stroke="#4D7C0F" strokeWidth="3" />
          <circle cx="0" cy="-30" r="8" className="fill-violet-400" />
          <circle cx="-6" cy="-20" r="7" className="fill-violet-500" />
          <circle cx="6" cy="-20" r="7" className="fill-violet-500" />
          <circle cx="-8" cy="-8" r="8" className="fill-violet-400" />
          <circle cx="8" cy="-8" r="8" className="fill-violet-400" />
          <circle cx="0" cy="2" r="8" className="fill-violet-600" />
          <circle cx="-6" cy="12" r="7" className="fill-violet-500" />
          <circle cx="6" cy="12" r="7" className="fill-violet-500" />
        </g>
      ),
      glowColor: 'rgba(167, 139, 250, 0.5)'
    },
    {
      ...lettersData[4], // Sunflower (Orange/Yellow)
      cx: 200,
      cy: 220,
      radius: 40,
      svgPath: (
        <g>
          {/* Sunflower Petals */}
          {[...Array(24)].map((_, i) => (
            <path
              key={i}
              d="M0,0 Q-8,-25 0,-40 Q8,-25 0,0"
              transform={`rotate(${i * 15})`}
              className="fill-amber-500"
            />
          ))}
          <circle cx="0" cy="0" r="16" className="fill-amber-950 stroke-amber-800" strokeWidth="2" />
          {/* Tiny seeds effect */}
          <circle cx="-5" cy="-5" r="1" className="fill-amber-600" />
          <circle cx="5" cy="5" r="1" className="fill-amber-600" />
          <circle cx="5" cy="-5" r="1" className="fill-amber-600" />
          <circle cx="-5" cy="5" r="1" className="fill-amber-600" />
          <circle cx="0" cy="0" r="1" className="fill-amber-600" />
        </g>
      ),
      glowColor: 'rgba(245, 158, 11, 0.5)'
    },
    {
      ...lettersData[5], // Lily (White/Pale grey)
      cx: 280,
      cy: 100,
      radius: 32,
      svgPath: (
        <g transform="rotate(15)">
          {/* White elegant Lily petals */}
          <path d="M0,0 C-20,-10 -35,-35 -35,-35 C-35,-35 -10,-20 0,0" className="fill-slate-100" />
          <path d="M0,0 C20,-10 35,-35 35,-35 C35,-35 10,-20 0,0" className="fill-slate-100" />
          <path d="M0,0 C-10,-25 0,-45 0,-45 C0,-45 10,-25 0,0" className="fill-slate-50" />
          {/* Lily pistils */}
          <line x1="0" y1="0" x2="-5" y2="-25" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="0" y1="0" x2="5" y2="-25" stroke="#F59E0B" strokeWidth="1.5" />
          <circle cx="-5" cy="-25" r="2.5" className="fill-amber-600" />
          <circle cx="5" cy="-25" r="2.5" className="fill-amber-600" />
        </g>
      ),
      glowColor: 'rgba(226, 232, 240, 0.7)'
    }
  ];

  return (
    <div 
      className="relative flex flex-col items-center bg-white/40 border border-white/50 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-md w-full h-[520px] justify-between overflow-hidden"
      id="bouquet-widget"
    >
      {/* Sparkles decoration */}
      <div className="absolute top-4 right-4 text-rose-300 animate-pulse">
        <Sparkles className="w-5 h-5 fill-current" />
      </div>

      <div className="text-center w-full">
        <h2 className="font-serif text-3xl text-[#4A3E3D] mb-1">Interactive Bouquet</h2>
        <p className="text-xs text-[#4A3E3D]/60 tracking-wide font-sans">
          Klik setiap bunga untuk membaca pesan cinta rahasianya 💌
        </p>
      </div>

      {/* Interactive Vector Bouquet Display */}
      <div className="relative w-full max-w-[340px] aspect-[4/5] flex items-center justify-center">
        <svg 
          viewBox="0 0 400 450" 
          className="w-full h-full drop-shadow-md select-none"
          id="bouquet-svg"
        >
          {/* 1. Wrapping Paper Back Sheet (Layer 0 - behind everything) */}
          <g transform="translate(200, 380)" className="pointer-events-none" id="bouquet-back-paper">
            <path d="M-110,-120 L110,-120 L70,40 L-70,40 Z" className="fill-amber-100/90 stroke-[#4A3E3D]/10" strokeWidth="1" />
          </g>

          {/* 2. Stems & Leaves (Layer 1 - behind flowers) */}
          <g className="pointer-events-none" id="bouquet-stems">
            <path d="M120,110 L200,340" stroke="#4D7C0F" strokeWidth="3" opacity="0.6" />
            <path d="M110,200 L200,340" stroke="#4D7C0F" strokeWidth="4" opacity="0.6" />
            <path d="M290,190 L200,340" stroke="#4D7C0F" strokeWidth="4" opacity="0.6" />
            <path d="M200,130 L200,340" stroke="#4D7C0F" strokeWidth="4.5" opacity="0.8" />
            <path d="M200,220 L200,340" stroke="#4D7C0F" strokeWidth="5" opacity="0.8" />
            <path d="M280,100 L200,340" stroke="#4D7C0F" strokeWidth="3" opacity="0.6" />

            {/* Leaves */}
            <path d="M150,280 Q120,260 140,230 Q170,260 150,280 Z" className="fill-lime-700/80" />
            <path d="M250,270 Q280,250 260,220 Q230,250 250,270 Z" className="fill-lime-700/80" />
            <path d="M170,320 Q130,320 150,290 Q190,290 170,320 Z" className="fill-lime-800/80" />
          </g>

          {/* 3. Interactive Flowers (Layer 2 - clickable & layered) */}
          {flowers.map((flower) => (
            <g
              key={flower.id}
              transform={`translate(${flower.cx}, ${flower.cy})`}
            >
              <g
                className="cursor-pointer group transition-transform duration-300 hover:scale-115 active:scale-95"
                style={{ transformOrigin: '0px 0px' }}
                onClick={() => onSelectLetter(flower)}
              >
                {/* Pulsing Hover Background Glow */}
                <circle
                  cx="0"
                  cy="0"
                  r={flower.radius + 10}
                  fill={flower.glowColor}
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                />

                {/* Render specific flower SVG structure */}
                {flower.svgPath}
              </g>
            </g>
          ))}

          {/* 4. Wrapping Paper Front Folds & Ribbon (Layer 3 - Foreground wrapping the stems) */}
          <g transform="translate(200, 380)" className="pointer-events-none" id="bouquet-front-paper">
            {/* Main Fold Left */}
            <path d="M-120,-110 L10,-120 L-40,40 L-90,-20 Z" className="fill-pink-100/90 stroke-[#4A3E3D]/5" strokeWidth="0.5" />
            {/* Main Fold Right */}
            <path d="M120,-110 L-10,-120 L40,40 L90,-20 Z" className="fill-pink-200/90 stroke-[#4A3E3D]/5" strokeWidth="0.5" />

            {/* Red Bow/Ribbon */}
            <path d="M-30,-20 C-60,-50 -10,-50 -5,-20 C5,-50 60,-50 30,-20 C20,0 -20,0 -30,-20 Z" className="fill-rose-500 shadow-sm" />
            <circle cx="0" cy="-20" r="8" className="fill-rose-600 shadow-sm" />
            {/* Ribbon Tails */}
            <path d="M-5,-15 L-25,20 L-12,22 L0,-12 Z" className="fill-rose-500" />
            <path d="M5,-15 L25,20 L12,22 L0,-12 Z" className="fill-rose-500" />
          </g>
        </svg>
      </div>

      <div className="text-[10px] text-[#4A3E3D]/40 font-mono tracking-widest uppercase mt-2">
        • 6 Flowers Selected with Love •
      </div>
    </div>
  );
}
