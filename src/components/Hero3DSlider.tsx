import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

const slides = [
  {
    bgGradient: 'from-[#0E223F] via-[#17365D] to-[#0A182B]',
    badge: 'GST | TAXATION EXPERTS',
  },
  {
    bgGradient: 'from-[#10243E] via-[#1E3A8A] to-[#0F2747]',
    badge: 'UDYAM & MSME CERTIFICATION',
  },
  {
    bgGradient: 'from-[#0F2544] via-[#1D3557] to-[#0B1B30]',
    badge: 'STARTUP & COMPANY SETUP',
  },
];

export default function Hero3DSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {slides.map((s, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 bg-gradient-to-br ${s.bgGradient} transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-92 scale-100' : 'opacity-0 scale-105'
          }`}
        >
          {/* Perspective 3D isometric grid floor */}
          <div className="bg-grid-3d absolute inset-0 opacity-35" />
        </div>
      ))}

      {/* Clean static 3D badge (no distracting pulsing dot) */}
      <div className="absolute bottom-5 right-5 z-10 hidden sm:inline-flex items-center gap-2 bg-[#091524]/75 px-4 py-2 rounded-full border border-amber-300/45 text-amber-200 text-[11px] font-extrabold tracking-widest shadow-[0_6px_18px_-4px_rgba(0,0,0,0.6)]">
        <Sparkles className="w-3.5 h-3.5 text-[#F28C28]" />
        <span>{slide.badge}</span>
      </div>
    </div>
  );
}
