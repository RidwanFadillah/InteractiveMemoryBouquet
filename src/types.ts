export interface Letter {
  id: string;
  flowerName: string;
  englishName: string;
  color: string;
  title: string;
  content: string;
  date: string;
}

export interface PolaroidPhoto {
  id: string;
  imageUrl: string;
  caption: string;
  date: string;
  rotation: string; // Tailwind rotation class for realistic messy polaroid look, e.g. "rotate-1", "rotate-2", "-rotate-2"
}

export interface VoiceMessage {
  id: string;
  sender: 'Him' | 'Her';
  timestamp: string;
  duration: string;
  audioUrl: string; // we can use a mock or standard royalty-free cute audio or synthesize a waveform
  caption: string;
}
