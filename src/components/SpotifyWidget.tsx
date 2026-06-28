import React from 'react';
import { Music, Heart } from 'lucide-react';

export default function SpotifyWidget() {
  return (
    <div 
      className="bg-white/40 border border-white/50 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-md flex flex-col justify-between h-[450px]"
      id="spotify-widget"
    >
      <div className="flex items-center justify-between border-b border-[#FFB7C5]/20 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#FFB7C5]/20 flex items-center justify-center text-rose-500">
            <Music className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
          </div>
          <div>
            <h3 className="font-serif text-lg text-[#4A3E3D]">Our Soundtrack</h3>
            <p className="text-[10px] text-[#4A3E3D]/50 font-sans tracking-wide uppercase">Lagu Terfavorit Kita</p>
          </div>
        </div>
        <Heart className="w-4 h-4 text-rose-500 fill-current animate-pulse" />
      </div>

      <div className="flex-grow flex items-center justify-center w-full">
        {/* Responsive, beautiful Spotify iframe embedded exactly as specified */}
        <iframe 
          data-testid="embed-iframe" 
          style={{ borderRadius: '12px', minHeight: '320px' }} 
          src="https://open.spotify.com/embed/track/6ksyG6PARbZD5j4WTMJ08G?utm_source=generator&si=c0744a58fa5a4f4a" 
          width="100%" 
          height="100%" 
          frameBorder="0" 
          allowFullScreen 
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
          loading="lazy"
        />
      </div>

      <div className="text-center mt-3">
        <p className="text-[10px] text-[#4A3E3D]/40 font-mono tracking-widest uppercase">
          • Press play to feel the vibes •
        </p>
      </div>
    </div>
  );
}
