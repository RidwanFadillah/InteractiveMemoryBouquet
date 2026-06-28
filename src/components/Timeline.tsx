import React from 'react';
import { Calendar, Heart, Sparkles, Star, Award, MapPin } from 'lucide-react';

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export default function Timeline() {
  const events: TimelineEvent[] = [
    {
      date: '18 Oktober 2025',
      title: 'Pertemuan Lagi Setelah 5 Tahun 🌸',
      description: 'Setelah sekian lama tidak bersua, takdir membawa kita kembali bertemu. Awal dari babak baru kisah indah kita.',
      icon: <Sparkles className="w-4 h-4 text-rose-500" />,
      color: 'bg-rose-50 border-rose-200 text-rose-500',
    },
    {
      date: '20 Desember 2025',
      title: 'Pertemuan Ke-2 💕',
      description: 'Pertemuan kedua yang semakin mendekatkan hati dan meyakinkan langkah kita bersama.',
      icon: <Heart className="w-4 h-4 text-pink-500 fill-current" />,
      color: 'bg-pink-50 border-pink-200 text-pink-500',
    },
    {
      date: '14 Februari 2026',
      title: 'Sempro Akuh & Makan-Makan 🎓🍽️',
      description: 'Momen berharga merayakan seminar proposal bersama, disusul dengan makan-makan penuh kehangatan.',
      icon: <Award className="w-4 h-4 text-amber-500" />,
      color: 'bg-amber-50 border-amber-200 text-amber-500',
    },
    {
      date: '30 Maret 2026',
      title: 'Hari Jadian Kita 💑💍',
      description: 'Hari di mana kita resmi berkomitmen untuk saling menjaga, menyayangi, dan bertumbuh bersama.',
      icon: <Heart className="w-4.5 h-4.5 text-rose-600 fill-current animate-pulse" />,
      color: 'bg-rose-100 border-rose-300 text-rose-600',
    },
    {
      date: '7 Mei 2026',
      title: 'Sidang Sempro 📝✨',
      description: 'Langkah penting dalam perjuangan akademis yang dilalui dengan doa dan dukungan penuh.',
      icon: <Star className="w-4 h-4 text-purple-500" />,
      color: 'bg-purple-50 border-purple-200 text-purple-500',
    },
    {
      date: '26 Mei 2026',
      title: 'Uval / First Hug 🤗💖',
      description: 'Pelukan hangat pertama yang menyalurkan seluruh rasa nyaman, cinta, dan ketulusan jiwa.',
      icon: <Heart className="w-4 h-4 text-pink-500" />,
      color: 'bg-pink-50 border-pink-200 text-pink-500',
    },
    {
      date: '25 Juni 2026',
      title: 'First Kiss 💋👩‍❤️‍💋‍👨',
      description: 'Kecupan manis terindah yang mengunci janji suci dan cinta kasih kita dalam kenangan abadi.',
      icon: <Sparkles className="w-4 h-4 text-red-500" />,
      color: 'bg-red-50 border-red-200 text-red-500',
    },
  ];

  return (
    <div 
      className="bg-white/40 border border-white/50 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-md w-full space-y-6"
      id="timeline-widget"
    >
      {/* Title */}
      <div className="flex items-center justify-between border-b border-[#FFB7C5]/20 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[#FFB7C5]/20 flex items-center justify-center text-rose-500 animate-pulse">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-serif text-2xl text-[#4A3E3D]">Our Love Journey</h3>
            <p className="text-[10px] text-[#4A3E3D]/50 font-sans tracking-wide uppercase">Garis Waktu Perjalanan Kita</p>
          </div>
        </div>
        <div className="text-[10px] bg-rose-50 text-rose-500 font-bold px-2 py-0.5 rounded-full border border-rose-100 font-mono">
          7 MOMENTS
        </div>
      </div>

      {/* Timeline Tree */}
      <div className="relative pl-6 sm:pl-8 border-l-2 border-dashed border-[#FFB7C5]/30 space-y-6 ml-2 py-2">
        {events.map((event, index) => (
          <div 
            key={index}
            className="relative group transition-transform duration-300 hover:translate-x-1"
            id={`timeline-item-${index}`}
          >
            {/* Timeline dot / icon container */}
            <div 
              className={`absolute -left-[35px] sm:-left-[43px] top-1.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full border flex items-center justify-center shadow-sm transition-all duration-300 group-hover:scale-110 z-10 ${event.color}`}
            >
              {event.icon}
            </div>

            {/* Content card */}
            <div className="bg-white/60 hover:bg-white/80 border border-[#FFB7C5]/10 rounded-2xl p-4 shadow-sm transition-all duration-300 hover:shadow-md">
              <span className="inline-block text-[10px] font-mono font-bold tracking-wider text-rose-500 bg-rose-50 border border-rose-100/50 px-2 py-0.5 rounded-full mb-2">
                {event.date}
              </span>
              <h4 className="font-sans font-bold text-sm sm:text-base text-[#4A3E3D] group-hover:text-rose-600 transition-colors duration-200">
                {event.title}
              </h4>
              <p className="font-sans text-xs text-[#4A3E3D]/80 leading-relaxed mt-1.5 font-light">
                {event.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
