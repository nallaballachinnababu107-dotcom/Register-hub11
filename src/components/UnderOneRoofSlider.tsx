import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  CheckCircle2,
  FileText,
  Building2,
  ShieldCheck,
  Briefcase,
  Utensils,
  Calculator,
  TrendingUp,
  FolderKanban,
} from 'lucide-react';
import { SERVICES_LIST } from '../data/mockData';
import { DEFAULT_SERVICE_VISUAL, SERVICE_VISUAL_MAP } from '../data/serviceVisuals';

interface UnderOneRoofSliderProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

function renderServiceIcon(iconName: string) {
  const cls = 'w-6 h-6 text-white';
  switch (iconName) {
    case 'FileText':
      return <FileText className={cls} />;
    case 'Building2':
      return <Building2 className={cls} />;
    case 'ShieldCheck':
      return <ShieldCheck className={cls} />;
    case 'Briefcase':
      return <Briefcase className={cls} />;
    case 'Utensils':
      return <Utensils className={cls} />;
    case 'Calculator':
      return <Calculator className={cls} />;
    case 'TrendingUp':
      return <TrendingUp className={cls} />;
    case 'FolderKanban':
      return <FolderKanban className={cls} />;
    default:
      return <FileText className={cls} />;
  }
}

export default function UnderOneRoofSlider({ onOpenEnquiry }: UnderOneRoofSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const total = SERVICES_LIST.length;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const normalized = ((nextIdx % total) + total) % total;
      setActiveIndex((curr) => {
        if (curr === normalized) return curr;
        setPreviousIndex(curr);
        return normalized;
      });
    },
    [total]
  );

  // Automatic Left-to-Right slide progression
  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((curr) => {
        setPreviousIndex(curr);
        return (curr + 1) % total;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused, reducedMotion, total]);

  // Clear previous slide reference after transition settles
  useEffect(() => {
    if (previousIndex === null) return;
    const t = window.setTimeout(() => setPreviousIndex(null), 700);
    return () => window.clearTimeout(t);
  }, [previousIndex]);

  return (
    <div
      className="relative w-full max-w-lg pt-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Signature 3D Header Label */}
      <div className="absolute top-0 right-5 z-30 bg-gradient-to-r from-[#F28C28] to-[#EA580C] text-white text-[11px] font-black uppercase tracking-wider px-4 py-1.5 rounded-full shadow-[0_5px_0_#9A3412,0_12px_20px_-4px_rgba(242,140,40,0.65)] border border-amber-200/60">
        All Under One Roof
      </div>

      {/* Main Auto-Sliding Card Shell */}
      <div className="relative rounded-3xl overflow-hidden border border-amber-300/40 border-b-[7px] border-b-[#060F1C] shadow-[0_26px_54px_-14px_rgba(6,15,28,0.72),0_0_40px_-10px_rgba(242,140,40,0.32)] bg-[#0B1C32]">
        {/* Sliding Track: each new slide enters cleanly from the LEFT and moves RIGHT */}
        <div className="relative min-h-[395px] sm:min-h-[385px] overflow-hidden">
          {SERVICES_LIST.map((srv, idx) => {
            const visual = SERVICE_VISUAL_MAP[srv.id] || DEFAULT_SERVICE_VISUAL;
            const isActive = idx === activeIndex;
            const isExiting = idx === previousIndex;

            // Incoming active slide moves left -> right into center; exiting slide drifts right
            const stateClass = isActive
              ? 'animate-slide-ltr-in z-20 opacity-100 pointer-events-auto'
              : isExiting
              ? 'animate-slide-ltr-out z-10 opacity-0 pointer-events-none'
              : 'opacity-0 pointer-events-none -translate-x-full z-0';

            return (
              <div
                key={srv.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 flex flex-col justify-between p-6 sm:p-7 ${stateClass}`}
              >
                {/* Full-bleed Vivid 3D Service Background */}
                <img
                  src={visual.image}
                  alt={visual.alt}
                  className="absolute inset-0 w-full h-full object-cover object-right select-none"
                />
                {/* Balanced directional scrim: crisp readability on left, clear 3D art on right */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${visual.scrimClass}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071323]/92 via-transparent to-[#071323]/35" />

                {/* Slide Content */}
                <div className="relative z-10 space-y-3.5 pt-2">
                  {/* Index + Service Title */}
                  <div className="flex items-start gap-3.5 pr-4">
                    <div className="orb-3d w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F28C28] to-[#D97706] flex items-center justify-center shrink-0 border border-amber-200/50">
                      {renderServiceIcon(srv.iconName)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-amber-300 tracking-wide">
                        0{idx + 1} / 0{total} · {srv.category}
                      </p>
                      <h3 className="text-xl sm:text-2xl font-black text-white leading-tight text-3d-white">
                        {srv.title}
                      </h3>
                    </div>
                  </div>

                  {/* Clear Customer-Understandable Explanation */}
                  <p className="text-xs sm:text-[13px] text-slate-100 leading-relaxed font-medium max-w-[92%] drop-shadow">
                    {srv.shortDescription}
                  </p>

                  {srv.whoNeedsIt && (
                    <p className="text-[11px] sm:text-xs text-amber-100 bg-[#081526]/70 border border-amber-300/35 rounded-xl px-3 py-2 max-w-[92%] leading-snug">
                      <strong className="text-amber-300">How it helps: </strong>
                      {srv.whoNeedsIt}
                    </p>
                  )}

                  {/* Top 3 Services Handled */}
                  <ul className="space-y-1.5 pt-0.5 max-w-[90%]">
                    {srv.features.slice(0, 3).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-xs font-semibold text-white/95 drop-shadow-sm"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="relative z-10 pt-4 flex items-center gap-2.5">
                  <Link
                    to={srv.path}
                    tabIndex={isActive ? 0 : -1}
                    className="flex-1 btn-3d-orange text-white text-xs sm:text-[13px] font-extrabold px-4 py-2.5 rounded-xl flex items-center justify-center gap-1.5 whitespace-nowrap"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => onOpenEnquiry(srv.title)}
                    className="btn-3d-navy text-white border border-amber-300/40 text-xs sm:text-[13px] font-extrabold px-4 py-2.5 rounded-xl whitespace-nowrap"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Controls Bar */}
        <div className="relative z-20 flex items-center justify-between gap-3 px-4 py-3 bg-[#071323]/95 border-t border-white/10">
          {/* Indicator Dots */}
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Services slides">
            {SERVICES_LIST.map((srv, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${srv.title}`}
                  onClick={() => goToSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-6 bg-gradient-to-r from-amber-300 to-[#F28C28]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>

          {/* Prev / Pause / Next */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToSlide(activeIndex - 1)}
              aria-label="Previous service"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume auto slide' : 'Pause auto slide'}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 flex items-center justify-center transition-colors"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeIndex + 1)}
              aria-label="Next service"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
