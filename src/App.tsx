import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Envelope from './components/Envelope';
import Bouquet from './components/Bouquet';
import LetterModal from './components/LetterModal';
import SpotifyWidget from './components/SpotifyWidget';
import MemoryMap from './components/MemoryMap';
import VoiceNote from './components/VoiceNote';
import Gallery from './components/Gallery';
import Timeline from './components/Timeline';
import { Letter } from './types';
import { Heart, Sparkles } from 'lucide-react';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);

  const handleUnlock = () => {
    setIsUnlocked(true);
  };

  const handleSelectLetter = (letter: Letter) => {
    setSelectedLetter(letter);
  };

  const handleCloseLetter = () => {
    setSelectedLetter(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#4A3E3D] selection:bg-[#FFB7C5]/30">
      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <motion.div
            key="envelope-view"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          >
            <Envelope onUnlock={handleUnlock} />
          </motion.div>
        ) : (
          <motion.div
            key="dashboard-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-7xl mx-auto px-4 py-8 md:py-12 space-y-8"
            id="dashboard-container"
          >
            {/* Header Area */}
            <header className="text-center relative max-w-2xl mx-auto space-y-3 mb-10">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-500 text-xs font-sans font-bold uppercase tracking-widest"
              >
                <Heart className="w-3.5 h-3.5 fill-current animate-pulse" />
                <span>Happy Anniversary, Sayang! 💖</span>
              </motion.div>

              <h1 className="font-serif text-4xl md:text-6xl text-[#4A3E3D] leading-tight select-none">
                Interactive Memory Bouquet
              </h1>
              
              <p className="font-sans text-xs md:text-sm text-[#4A3E3D]/75 tracking-wider max-w-lg mx-auto">
                Ruang kenangan kecil kita. Di dalamnya terajut senyum, pelukan, dan janji manis yang tumbuh mekar seindah bunga-bunga ini.
              </p>

              {/* Decorative sparkles */}
              <div className="absolute -top-4 -left-6 text-yellow-400 animate-pulse hidden md:block">
                <Sparkles className="w-5 h-5 fill-current" />
              </div>
              <div className="absolute -bottom-4 -right-6 text-pink-400 animate-pulse hidden md:block">
                <Sparkles className="w-5 h-5 fill-current" />
              </div>
            </header>

            {/* Main Content Layout (Responsive Grid / Bento Layout) */}
            <main className="flex flex-col lg:grid lg:grid-cols-12 gap-6 items-stretch w-full">
              
              {/* Column 1: Central Digital Bouquet Container (lg:col-span-5) */}
              <section className="w-full lg:col-span-5 flex flex-col justify-between">
                <Bouquet onSelectLetter={handleSelectLetter} />
              </section>

              {/* Column 2: Dashboard widgets grid (lg:col-span-7) */}
              <div className="w-full lg:col-span-7 flex flex-col sm:grid sm:grid-cols-2 gap-6">
                
                {/* Spotify Widget */}
                <section className="w-full sm:col-span-1">
                  <SpotifyWidget />
                </section>

                {/* Voice Note Player */}
                <section className="w-full sm:col-span-1">
                  <VoiceNote />
                </section>

                {/* Memory Map (Spans full columns on medium/large screens) */}
                <section className="w-full sm:col-span-2">
                  <MemoryMap />
                </section>

              </div>

              {/* Column 3: Timeline Journey (col-span-12) */}
              <section className="w-full lg:col-span-12">
                <Timeline />
              </section>

              {/* Column 4: Wide Polaroid Gallery & Video Player (col-span-12) */}
              <section className="w-full lg:col-span-12">
                <Gallery />
              </section>

            </main>

            {/* Secret Letter Modal Portal */}
            <LetterModal letter={selectedLetter} onClose={handleCloseLetter} />

            {/* Page Footer */}
            <footer className="text-center pt-12 pb-6 border-t border-[#FFB7C5]/10 flex flex-col items-center gap-2 select-none">
              <div className="flex items-center gap-1.5 text-xs font-mono tracking-widest text-[#4A3E3D]/50 uppercase font-bold">
                <span>Made for each other with love</span>
                <Heart className="w-4 h-4 text-rose-500 fill-current animate-pulse" />
              </div>
              <p className="text-[10px] text-gray-400 font-mono">
                &copy; {new Date().getFullYear()} Our Memory Garden • All Rights Reserved
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
