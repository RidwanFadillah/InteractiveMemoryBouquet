import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Sparkles, AlertCircle } from 'lucide-react';

interface MemoryMapProps {
  lat?: number;
  lng?: number;
  popupText?: string;
}

export default function MemoryMap({ 
  lat = -7.1057304, 
  lng = 107.7606299, 
  popupText = "Di sini kita pertama kali ketemu! ❤️" 
}: MemoryMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [isLeafletLoaded, setIsLeafletLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    // 1. Dynamic injection of Leaflet CSS and JS to ensure absolute React 19 compatibility
    const cssId = 'leaflet-css';
    if (!document.getElementById(cssId)) {
      const link = document.createElement('link');
      link.id = cssId;
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const scriptId = 'leaflet-js';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => {
        setIsLeafletLoaded(true);
      };
      script.onerror = () => {
        setLoadError(true);
      };
      document.body.appendChild(script);
    } else {
      // Script is already in DOM, check if window.L is available
      if ((window as any).L) {
        setIsLeafletLoaded(true);
      } else {
        // Poll briefly until loaded
        const interval = setInterval(() => {
          if ((window as any).L) {
            setIsLeafletLoaded(true);
            clearInterval(interval);
          }
        }, 100);
        return () => clearInterval(interval);
      }
    }
  }, []);

  useEffect(() => {
    if (!isLeafletLoaded || !mapContainerRef.current) return;

    // Avoid double initialization
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
    }

    const L = (window as any).L;
    if (!L) return;

    try {
      // Create map centered slightly offset so popup is visible
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([lat, lng], 13);

      mapInstanceRef.current = map;

      // Use a beautiful, highly aesthetic light tile layer (CARTO DB Voyager / Positron is extremely clean)
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        maxZoom: 19
      }).addTo(map);

      // Add a scale/zoom control manually to bottom-right
      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Define a beautiful red custom pin icon
      const customIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `
          <div class="relative flex items-center justify-center">
            <div class="absolute w-8 h-8 bg-rose-500 rounded-full animate-ping opacity-25"></div>
            <div class="w-10 h-10 bg-white/90 border-2 border-[#FFB7C5] rounded-full shadow-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-6 h-6 text-rose-500">
                <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
              </svg>
            </div>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20]
      });

      // Add custom marker with popup
      const marker = L.marker([lat, lng], { icon: customIcon }).addTo(map);
      
      // Auto-open the popup on mount
      marker.bindPopup(`
        <div style="text-align:center; font-family:'Plus Jakarta Sans',sans-serif; padding:4px;">
          <h4 style="font-size:13px; font-weight:bold; color:#4A3E3D; margin-bottom:2px;">Special Spot</h4>
          <p style="font-size:12px; color:#4A3E3D; margin:0;">${popupText}</p>
        </div>
      `, {
        closeButton: false,
        offset: [0, -5]
      }).openPopup();

    } catch (e) {
      console.error("Leaflet initialization failed", e);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [isLeafletLoaded, lat, lng, popupText]);

  return (
    <div 
      className="bg-white/40 border border-white/50 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-md flex flex-col justify-between h-[450px]"
      id="memory-map-widget"
    >
      <div className="flex items-center justify-between border-b border-[#FFB7C5]/20 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#FFB7C5]/20 flex items-center justify-center text-rose-500">
            <MapPin className="w-4 h-4 animate-bounce" />
          </div>
          <div>
            <h3 className="font-serif text-lg text-[#4A3E3D]">Memory Map</h3>
            <p className="text-[10px] text-[#4A3E3D]/50 font-sans tracking-wide uppercase">Tempat Paling Spesial</p>
          </div>
        </div>
        <Sparkles className="w-4 h-4 text-rose-500 fill-current animate-pulse" />
      </div>

      <div className="flex-grow w-full rounded-xl overflow-hidden shadow-inner border border-[#FFB7C5]/10 relative bg-[#FDFBF7]">
        {!isLeafletLoaded && !loadError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#FDFBF7]">
            <div className="w-6 h-6 border-2 border-rose-400 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs text-[#4A3E3D]/50 font-sans">Menyiapkan peta kenangan...</span>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#FDFBF7] p-4 text-center">
            <AlertCircle className="w-8 h-8 text-rose-500" />
            <span className="text-xs text-[#4A3E3D]/70 font-sans">Gagal memuat peta. Silakan periksa koneksi internet Anda.</span>
          </div>
        )}

        {/* Map DOM Element */}
        <div ref={mapContainerRef} className="w-full h-full z-10" />
      </div>

      <div className="mt-3 flex justify-between items-center text-[10px] text-[#4A3E3D]/60 font-sans px-1">
        <span>Ibun, Jawa Barat</span>
        <span className="text-rose-500 font-bold">• {lat.toFixed(5)}, {lng.toFixed(5)}</span>
      </div>
    </div>
  );
}
