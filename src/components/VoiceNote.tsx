import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Mic, CheckCheck } from 'lucide-react';
import { VoiceMessage } from '../types';
import { voiceMessagesData } from '../data';

export default function VoiceNote() {
  const [messages, setMessages] = useState<VoiceMessage[]>(voiceMessagesData);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ [key: string]: number }>({
    'voice-1': 0,
    'voice-2': 0,
  });

  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});
  const intervalRefs = useRef<{ [key: string]: any }>({});

  const togglePlay = (id: string, audioUrl: string) => {
    // Stop currently playing if it's different
    if (playingId && playingId !== id) {
      pauseMessage(playingId);
    }

    if (playingId === id) {
      pauseMessage(id);
    } else {
      playMessage(id, audioUrl);
    }
  };

  const playMessage = (id: string, audioUrl: string) => {
    // If audio element doesn't exist, create it
    if (!audioRefs.current[id]) {
      audioRefs.current[id] = new Audio(audioUrl);
      audioRefs.current[id].addEventListener('ended', () => {
        handleEnded(id);
      });
    }

    const audio = audioRefs.current[id];
    audio.play()
      .then(() => {
        setPlayingId(id);

        // Update progress bar & waveform pulse
        intervalRefs.current[id] = setInterval(() => {
          if (audio.duration) {
            const currentPercent = (audio.currentTime / audio.duration) * 100;
            setProgress(prev => ({ ...prev, [id]: currentPercent }));
          } else {
            // Fake progression if audio source fails to stream or has metadata delay
            setProgress(prev => {
              const current = prev[id] || 0;
              const next = current + 5;
              if (next >= 100) {
                handleEnded(id);
                return { ...prev, [id]: 100 };
              }
              return { ...prev, [id]: next };
            });
          }
        }, 150);
      })
      .catch(err => {
        console.warn("Audio play blocked or failed. Simulating cute playback progress instead!", err);
        setPlayingId(id);
        // Fallback simulation if browser blocks media or audioUrl is unreachable
        intervalRefs.current[id] = setInterval(() => {
          setProgress(prev => {
            const current = prev[id] || 0;
            const next = current + (100 / (10 * 4)); // simulate 10s playback
            if (next >= 100) {
              handleEnded(id);
              return { ...prev, [id]: 100 };
            }
            return { ...prev, [id]: next };
          });
        }, 250);
      });
  };

  const pauseMessage = (id: string) => {
    if (audioRefs.current[id]) {
      audioRefs.current[id].pause();
    }
    if (intervalRefs.current[id]) {
      clearInterval(intervalRefs.current[id]);
    }
    setPlayingId(null);
  };

  const handleEnded = (id: string) => {
    if (intervalRefs.current[id]) {
      clearInterval(intervalRefs.current[id]);
    }
    setProgress(prev => ({ ...prev, [id]: 0 }));
    setPlayingId(null);
    if (audioRefs.current[id]) {
      audioRefs.current[id].currentTime = 0;
    }
  };

  useEffect(() => {
    return () => {
      // Cleanup all intervals and pause audio on unmount
      Object.keys(intervalRefs.current).forEach(key => {
        clearInterval(intervalRefs.current[key]);
      });
      Object.keys(audioRefs.current).forEach(key => {
        audioRefs.current[key].pause();
      });
    };
  }, []);

  return (
    <div 
      className="bg-white/40 border border-white/50 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-md flex flex-col justify-between h-[450px]"
      id="voicenote-widget"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#FFB7C5]/20 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#FFB7C5]/20 flex items-center justify-center text-rose-500">
            <Mic className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif text-lg text-[#4A3E3D]">Voice Notes</h3>
            <p className="text-[10px] text-[#4A3E3D]/50 font-sans tracking-wide uppercase">Pesan Suara Lucu</p>
          </div>
        </div>
        <Volume2 className="w-4 h-4 text-[#4A3E3D]/40" />
      </div>

      {/* Voice Messages list simulating a phone screen chat */}
      <div className="flex-grow space-y-4 overflow-y-auto pr-1 flex flex-col justify-center scrollbar-thin">
        {messages.map((msg) => {
          const isHim = msg.sender === 'Him';
          const isPlaying = playingId === msg.id;
          const currentProgress = progress[msg.id] || 0;

          return (
            <div 
              key={msg.id}
              className={`flex flex-col max-w-[85%] ${isHim ? 'self-start' : 'self-end'}`}
              id={`chat-bubble-${msg.id}`}
            >
              {/* Message Header (Sender name) */}
              <span className={`text-[9px] uppercase tracking-wider text-[#4A3E3D]/40 mb-1 font-bold ${isHim ? 'pl-2 text-left' : 'pr-2 text-right'}`}>
                {isHim ? 'Si Ganteng ❤️' : 'Si Cantik ✨'}
              </span>

              {/* Chat Bubble container */}
              <div 
                className={`relative p-3.5 rounded-2xl shadow-sm border ${
                  isHim 
                    ? 'bg-white border-[#FFB7C5]/10 rounded-tl-none' 
                    : 'bg-[#FFB7C5]/15 border-[#FFB7C5]/25 rounded-tr-none'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Play/Pause round button */}
                  <button
                    onClick={() => togglePlay(msg.id, msg.audioUrl)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 shadow-sm ${
                      isPlaying 
                        ? 'bg-rose-500 text-white' 
                        : 'bg-[#4A3E3D]/5 hover:bg-[#4A3E3D]/10 text-[#4A3E3D]'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>

                  {/* Audio representation layout */}
                  <div className="flex-grow space-y-1.5">
                    {/* Simulated Waveform / Progress */}
                    <div className="flex items-end gap-[3px] h-6 px-1">
                      {[...Array(20)].map((_, idx) => {
                        // Create a cute mountain/wave height profile
                        const baseHeight = Math.sin((idx / 19) * Math.PI) * 16 + 4;
                        const randomHeight = Math.random() * 4;
                        const finalHeight = Math.max(4, baseHeight + randomHeight);

                        // If playing, apply animation and active state colors
                        const isWaveActive = (idx / 19) * 100 <= currentProgress;

                        return (
                          <div
                            key={idx}
                            className={`w-[3px] rounded-full transition-all duration-300 origin-bottom ${
                              isWaveActive ? 'bg-rose-500' : 'bg-gray-300'
                            }`}
                            style={{
                              height: `${finalHeight}px`,
                              animation: isPlaying ? 'pulse-wave 1s ease-in-out infinite' : 'none',
                              animationDelay: `${idx * 0.05}s`,
                            }}
                          />
                        );
                      })}
                    </div>

                    {/* Progress Bar background */}
                    <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                      <div 
                        className="bg-rose-500 h-full transition-all duration-150"
                        style={{ width: `${currentProgress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Sub-text inside bubble */}
                <p className="text-[11px] text-[#4A3E3D]/80 italic mt-2.5 font-serif line-clamp-2">
                  {msg.caption}
                </p>

                {/* Duration & double checkmarks */}
                <div className="flex justify-end items-center gap-1 mt-1.5">
                  <span className="text-[9px] text-[#4A3E3D]/40 font-mono">{msg.duration}</span>
                  <span className="text-[9px] text-[#4A3E3D]/40 font-mono">• {msg.timestamp}</span>
                  {!isHim && <CheckCheck className="w-3.5 h-3.5 text-blue-500" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="text-center mt-3">
        <p className="text-[10px] text-[#4A3E3D]/40 font-mono tracking-widest uppercase">
          • Tap play to hear sweet whispers •
        </p>
      </div>
    </div>
  );
}
