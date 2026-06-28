import { Letter, PolaroidPhoto, VoiceMessage } from './types';

export const lettersData: Letter[] = [
  {
    id: 'flower-1',
    flowerName: 'Mawar Merah',
    englishName: 'Rose',
    color: '#E11D48', // rose-600
    title: 'Pertemuan Pertama',
    content: 'Masih ingat hari itu? Saat mata kita pertama kali bertemu, duniaku tiba-tiba terasa lebih cerah. Gugup, malu-malu, tapi di dalam hati aku tahu: kamu adalah awal dari petualangan terindah dalam hidupku. Terima kasih telah hadir.',
    date: '12 Juni 2024'
  },
  {
    id: 'flower-2',
    flowerName: 'Aster Putih',
    englishName: 'Daisy',
    color: '#FBBF24', // amber-400
    title: 'Rumah yang Hangat',
    content: 'Bersamamu selalu terasa seperti pulang ke rumah setelah hari yang panjang. Kamu adalah tempat ternyaman untuk bercerita, menangis, tertawa, atau sekadar diam tanpa merasa canggung. Kehangatanmu adalah obat terbaik bagi jiwaku.',
    date: '24 Agustus 2024'
  },
  {
    id: 'flower-3',
    flowerName: 'Tulip Merah Muda',
    englishName: 'Tulip',
    color: '#F472B6', // pink-400
    title: 'Harapan & Masa Depan',
    content: 'Setiap melihat senyummu, aku melihat masa depan yang penuh harapan. Aku ingin terus tumbuh bersamamu, melewati setiap musim kehidupan, menggenggam erat tanganmu, dan membuktikan bahwa mimpi kita bukanlah sekadar khayalan.',
    date: '14 November 2024'
  },
  {
    id: 'flower-4',
    flowerName: 'Lavender Ungu',
    englishName: 'Lavender',
    color: '#A78BFA', // violet-400
    title: 'Tenang di Sampingmu',
    content: 'Saat dunia di luar terasa bising dan melelahkan, suaramu selalu menjadi penenang terbaik. Seperti aroma lavender yang menenangkan, kehadiranmu meredakan segala kekhawatiranku. Bersamamu, aku merasa aman.',
    date: '03 Januari 2025'
  },
  {
    id: 'flower-5',
    flowerName: 'Bunga Matahari',
    englishName: 'Sunflower',
    color: '#F59E0B', // amber-500
    title: 'Sinar Matahariku',
    content: 'Kamu adalah bunga matahari di hari mendungku. Tawamu yang renyah dan binar matamu selalu berhasil mengusir awan gelap di pikiranku. Teruslah bersinar, Sayang, karena sinarmu menghidupkan duniaku.',
    date: '18 Maret 2025'
  },
  {
    id: 'flower-6',
    flowerName: 'Bakung Putih',
    englishName: 'Lily',
    color: '#E2E8F0', // slate-200 (elegant white)
    title: 'Ketulusan Janji',
    content: 'Cintaku padamu tumbuh dari ketulusan yang paling dalam. Tidak menjanjikan hari tanpa badai, tapi aku menjanjikan payung untuk kita berdua, dan lengan hangat untuk memelukmu erat di kala dingin. Aku di sini, selalu.',
    date: '28 Juni 2026'
  }
];

export const polaroidPhotosData: PolaroidPhoto[] = [
  {
    id: 'photo-1',
    imageUrl: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
    caption: 'Genggaman tangan pertamamu, hangat dan mendebarkan.',
    date: '12 Juni 2024',
    rotation: '-rotate-2 hover:rotate-0'
  },
  {
    id: 'photo-2',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    caption: 'Kencan sore di kafe kecil sudut kota, bercerita tanpa akhir.',
    date: '24 Agustus 2024',
    rotation: 'rotate-3 hover:rotate-0'
  },
  {
    id: 'photo-3',
    imageUrl: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
    caption: 'Tawa lepasmu saat kejutan ulang tahun kecil itu berhasil.',
    date: '14 November 2024',
    rotation: '-rotate-1 hover:rotate-0'
  },
  {
    id: 'photo-4',
    imageUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80',
    caption: 'Menikmati ladang bunga matahari bersama, mekar seindah senyummu.',
    date: '18 Maret 2025',
    rotation: 'rotate-2 hover:rotate-0'
  }
];

export const voiceMessagesData: VoiceMessage[] = [
  {
    id: 'voice-1',
    sender: 'Him',
    timestamp: '22:15 WIB',
    duration: '0:14',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // royalty free for simulation
    caption: '"Hey... makasih ya buat hari ini. Kamu luar biasa, hati-hati pulangnya. Selamat istirahat! 🤍"'
  },
  {
    id: 'voice-2',
    sender: 'Her',
    timestamp: '22:18 WIB',
    duration: '0:09',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    caption: '"Makasih juga yaa! Aku seneng banget hari ini. Sampai ketemu besok! 🥰"'
  }
];
