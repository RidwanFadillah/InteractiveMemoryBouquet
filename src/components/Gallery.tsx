import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { polaroidPhotosData } from '../data';
import { PolaroidPhoto } from '../types';
import { Image as ImageIcon, Film, X, Play, Pause, Maximize2, Heart, Sparkles } from 'lucide-react';

export default function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<PolaroidPhoto | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  return (
    <div 
      className="space-y-8 bg-white/40 border border-white/50 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-md"
      id="gallery-section"
    >
      {/* Grid title */}
      <div className="flex items-center justify-between border-b border-[#FFB7C5]/20 pb-4 mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#FFB7C5]/20 flex items-center justify-center text-rose-500">
            <ImageIcon className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif text-2xl text-[#4A3E3D]">Memory Lane</h3>
            <p className="text-[10px] text-[#4A3E3D]/50 font-sans tracking-wide uppercase">Galeri Foto & Sinematik</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-rose-400 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100 animate-pulse">
          <Sparkles className="w-3.5 h-3.5 fill-current" />
          <span className="font-sans text-[10px] uppercase font-bold tracking-wider">Cinematic Dump</span>
        </div>
      </div>

      {/* Main Grid: Left is polaroids, Right is Custom Aesthetic Video player */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Area - polaroids (lg:span-7) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="text-sm font-sans italic text-[#4A3E3D]/70 mb-2">
            "Potongan kecil dari hari-hari yang menyenangkan bersama..."
          </div>

          <div className="grid grid-cols-2 gap-4">
            {polaroidPhotosData.map((photo) => (
              <motion.div
                key={photo.id}
                className={`bg-white p-3 pb-5 shadow-md border border-gray-100 rounded-sm cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ${photo.rotation}`}
                onClick={() => setSelectedPhoto(photo)}
                whileTap={{ scale: 0.98 }}
              >
                {/* Polaroid Photo Frame */}
                <div className="relative aspect-square overflow-hidden bg-gray-50 border border-gray-100 rounded-sm mb-3 group">
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Maximize2 className="w-6 h-6 text-white drop-shadow-md" />
                  </div>
                </div>

                {/* Polaroid Caption */}
                <div className="text-center space-y-1">
                  <p className="font-serif text-xs text-[#4A3E3D]/90 line-clamp-2 leading-snug px-1">
                    {photo.caption}
                  </p>
                  <p className="font-mono text-[9px] text-[#4A3E3D]/40 uppercase tracking-widest pt-1">
                    {photo.date}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Area - Video Player with aesthetic retro polaroid frame (lg:span-5) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-1.5 text-xs text-[#4A3E3D]/60 pl-1 font-sans">
            <Film className="w-4 h-4 text-rose-400" />
            <span>Videografi Favorit</span>
          </div>

          {/* Aesthetic retro video container */}
          <div className="bg-stone-900 text-stone-100 p-4 rounded-3xl shadow-xl border-4 border-stone-800 relative overflow-hidden flex flex-col justify-between aspect-[3/4]">
            
            {/* Retro overlay stripes */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,rgba(0,0,0,0.4)_100%)] z-10" />

            {/* Top strip banner */}
            <div className="flex justify-between items-center text-[10px] font-mono text-stone-400 tracking-wider z-20">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span>
                <span>REC ● 24FPS</span>
              </div>
              <span className="text-stone-500">ISO 400</span>
            </div>

            {/* Video Canvas */}
            <div className="flex-grow my-4 rounded-xl overflow-hidden relative group bg-black border border-stone-800">
              <video
                ref={videoRef}
                src="https://assets.mixkit.co/videos/preview/mixkit-cherry-blossoms-under-the-sun-43075-large.mp4"
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
                onClick={toggleVideo}
              />

              {/* Centered play overlay button */}
              <div 
                className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-100 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer"
                onClick={toggleVideo}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-lg"
                >
                  {isVideoPlaying ? (
                    <Pause className="w-6 h-6 fill-current" />
                  ) : (
                    <Play className="w-6 h-6 fill-current ml-1" />
                  )}
                </motion.div>
              </div>

              {/* Live volume or subtitle indicator */}
              <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm rounded-md px-2 py-0.5 text-[9px] font-mono text-white/80 z-20">
                Latar: Cherry Blossom Loop 🌸
              </div>
            </div>

            {/* Bottom film/playback controls */}
            <div className="flex justify-between items-center text-[10px] font-mono text-stone-400 z-20">
              <span>Masa-Masa Indah</span>
              <Heart className="w-4 h-4 text-rose-500 fill-current animate-pulse" />
              <span>00:24:06</span>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Polaroid Photo */}
      <AnimatePresence>
        {selectedPhoto && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-lg w-full bg-white p-4 pb-6 rounded shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close pin */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/10 hover:bg-black/20 text-gray-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Big Photo */}
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.caption}
                className="w-full h-auto rounded-sm object-contain max-h-[70vh]"
                referrerPolicy="no-referrer"
              />

              {/* Caption */}
              <div className="text-center mt-4 px-4">
                <p className="font-serif text-lg text-[#4A3E3D] leading-relaxed">
                  {selectedPhoto.caption}
                </p>
                <p className="font-mono text-xs text-[#4A3E3D]/50 uppercase tracking-widest mt-2">
                  {selectedPhoto.date}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
