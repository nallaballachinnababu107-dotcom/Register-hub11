import { useCallback, useEffect, useState } from 'react';
import { X, Sparkles, MessageCircle, ArrowRight, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';
import { FESTIVAL_ACCENT_THEMES } from '../data/indianFestivals';
import {
  POSTERS_UPDATED_EVENT,
  fetchDisabledFestivalIdsFromCloud,
  getTodayDateString,
  resolveActivePoster,
  subscribeToPublicPosters,
  type PosterPopupConfig,
} from '../data/popupPoster';

interface FestivalPosterPopupProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

const SESSION_KEY_PREFIX = 'rh_poster_seen_';
const TODAY_KEY_PREFIX = 'rh_poster_hide_day_';

interface PosterPopupModalProps {
  config: PosterPopupConfig;
  isPreview?: boolean;
  hideToday?: boolean;
  onChangeHideToday?: (checked: boolean) => void;
  onClose: () => void;
  onPrimaryAction: () => void;
}

/**
 * Reusable festive popup modal used both globally on the site
 * and inside the Owner Wishes Upload page for live previewing.
 */
export function PosterPopupModal({
  config,
  isPreview = false,
  hideToday = false,
  onChangeHideToday,
  onClose,
  onPrimaryAction,
}: PosterPopupModalProps) {
  const theme = FESTIVAL_ACCENT_THEMES[config.artworkKey] || FESTIVAL_ACCENT_THEMES.new_year;
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    config.whatsappText || `Hello Register Hub, I would like to enquire about your services.`
  )}`;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${config.title} ${config.highlightText}`}
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-[#061120]/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`animate-poster-pop relative w-full max-w-[540px] rounded-3xl overflow-hidden border-2 ${theme.borderClass} ${theme.glowShadowClass} bg-[#0E223F] my-auto`}
      >
        {isPreview && (
          <div className="absolute top-3 left-3 z-30 inline-flex items-center gap-1.5 bg-amber-400 text-[#10243E] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-lg">
            <Sparkles className="w-3 h-3" />
            <span>Live Popup Preview</span>
          </div>
        )}

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close poster"
          className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-[#091524]/80 hover:bg-[#F28C28] text-white border border-white/30 flex items-center justify-center shadow-lg transition-all hover:scale-105 active:scale-95"
        >
          <X className="w-5 h-5" />
        </button>

        {config.showImageOnly ? (
          /* Full ready-made image poster mode (Canva / Photoshop upload) */
          <div>
            <img
              src={config.imageUrl}
              alt={`${config.title} ${config.highlightText}`}
              className="w-full h-auto max-h-[68dvh] object-contain bg-[#091524]"
            />
            <div className="p-4 bg-gradient-to-r from-[#0E223F] to-[#17365D] border-t border-amber-400/30 space-y-2.5">
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="flex-1 min-w-[160px] bg-gradient-to-r from-[#F28C28] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-extrabold py-2.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg transition-all"
                >
                  <span>{config.buttonLabel || 'Enquire Now'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1ebe5b] text-white font-extrabold py-2.5 px-4 rounded-xl text-xs sm:text-sm shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp</span>
                </a>
              </div>
              {!isPreview && onChangeHideToday && (
                <div className="flex items-center justify-center">
                  <label className="inline-flex items-center gap-2 text-[11px] text-slate-300 hover:text-white cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={hideToday}
                      onChange={(e) => onChangeHideToday(e.target.checked)}
                      className="rounded border-white/40 bg-white/10 accent-[#F28C28]"
                    />
                    <span>Don&apos;t show again today</span>
                  </label>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Designed Festive Greeting Card over Indian Festival Artwork */
          <div className="relative">
            <img
              src={config.imageUrl}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Balanced readability overlay leaving colorful borders vivid */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#081526]/48 via-[#0A182D]/70 to-[#081322]/90" />

            <div className="relative z-10 px-5 sm:px-8 pt-12 pb-6 text-center text-white space-y-4">
              {config.badge && (
                <div
                  className={`inline-flex items-center gap-1.5 border ${theme.badgeBgClass} ${theme.badgeTextClass} px-3.5 py-1 rounded-full text-[10px] sm:text-xs font-extrabold uppercase tracking-widest backdrop-blur-xs shadow-md`}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{config.badge}</span>
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                </div>
              )}

              <div className="space-y-1 pt-1">
                {config.title && (
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                    {config.title}
                  </h2>
                )}
                {config.highlightText && (
                  <div
                    className={`text-4xl sm:text-6xl font-black tracking-tight leading-tight bg-gradient-to-b ${theme.highlightGradientClass} bg-clip-text text-transparent drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]`}
                  >
                    {config.highlightText}
                  </div>
                )}
              </div>

              {config.message && (
                <p className="text-xs sm:text-sm text-slate-100 leading-relaxed max-w-md mx-auto font-medium drop-shadow-sm">
                  {config.message}
                </p>
              )}

              {config.offerText && (
                <div className="bg-white/12 backdrop-blur-sm border border-amber-300/45 rounded-2xl px-4 py-2.5 text-xs sm:text-[13px] font-bold text-amber-100 shadow-inner">
                  {config.offerText}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs text-slate-200 pt-0.5">
                <span className="font-extrabold tracking-wide">
                  <span className="text-white">REGISTER</span>{' '}
                  <span className="text-[#F28C28]">HUB</span>
                </span>
                <span className="text-amber-300/60">•</span>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="inline-flex items-center gap-1 font-bold text-amber-200 hover:text-white transition-colors"
                >
                  <Phone className="w-3 h-3 text-[#F28C28]" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="w-full bg-gradient-to-r from-[#F28C28] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-extrabold py-3 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-[0_4px_0_#9A3412,0_10px_20px_-6px_rgba(242,140,40,0.65)] active:translate-y-0.5 transition-all"
                >
                  <span>{config.buttonLabel || 'Enquire Now'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={onClose}
                  className="w-full bg-[#25D366] hover:bg-[#1ebe5b] text-white font-extrabold py-3 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-[0_4px_0_#128C43,0_10px_20px_-6px_rgba(37,211,102,0.55)] active:translate-y-0.5 transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Send Wishes / Enquire</span>
                </a>
              </div>

              {!isPreview && onChangeHideToday && (
                <div className="pt-1 flex items-center justify-center">
                  <label className="inline-flex items-center gap-2 text-[11px] text-slate-300 hover:text-white cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={hideToday}
                      onChange={(e) => onChangeHideToday(e.target.checked)}
                      className="rounded border-white/40 bg-white/10 accent-[#F28C28]"
                    />
                    <span>Don&apos;t show again today</span>
                  </label>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function FestivalPosterPopup({ onOpenEnquiry }: FestivalPosterPopupProps) {
  const [config, setConfig] = useState<PosterPopupConfig | null>(() => resolveActivePoster());
  const [isOpen, setIsOpen] = useState(false);
  const [hasDismissedOnce, setHasDismissedOnce] = useState(false);
  const [hideToday, setHideToday] = useState(false);

  // Re-evaluate immediately when the owner uploads/edits/toggles posters locally or in Firestore
  useEffect(() => {
    const syncPoster = () => {
      const next = resolveActivePoster();
      setConfig(next);
      setHideToday(false);
    };
    window.addEventListener(POSTERS_UPDATED_EVENT, syncPoster);
    window.addEventListener('storage', syncPoster);

    const unsubscribeCloud = subscribeToPublicPosters(() => {
      syncPoster();
    });
    void fetchDisabledFestivalIdsFromCloud().then(() => {
      syncPoster();
    });

    return () => {
      window.removeEventListener(POSTERS_UPDATED_EVENT, syncPoster);
      window.removeEventListener('storage', syncPoster);
      unsubscribeCloud();
    };
  }, []);

  useEffect(() => {
    if (!config) {
      setIsOpen(false);
      setHasDismissedOnce(false);
      return;
    }

    let seenInSession = false;
    let isHiddenToday = false;
    try {
      seenInSession = window.sessionStorage.getItem(`${SESSION_KEY_PREFIX}${config.id}`) === '1';
      const hiddenDay = window.localStorage.getItem(`${TODAY_KEY_PREFIX}${config.id}`);
      isHiddenToday = hiddenDay === getTodayDateString();
    } catch {
      // Storage blocked in sandboxed preview iframe — continue cleanly without crashing.
    }

    if (seenInSession || isHiddenToday) {
      setHasDismissedOnce(true);
      setIsOpen(false);
      return;
    }

    setHasDismissedOnce(false);
    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, config.delayMs || 700);

    return () => window.clearTimeout(timer);
  }, [config]);

  const handleClose = useCallback(() => {
    if (config) {
      try {
        window.sessionStorage.setItem(`${SESSION_KEY_PREFIX}${config.id}`, '1');
        if (hideToday) {
          window.localStorage.setItem(`${TODAY_KEY_PREFIX}${config.id}`, getTodayDateString());
        }
      } catch {
        // Ignore blocked storage in sandboxed preview iframe.
      }
    }
    setIsOpen(false);
    setHasDismissedOnce(true);
  }, [config, hideToday]);

  const handlePrimaryAction = useCallback(() => {
    const label = config ? `${config.title} ${config.highlightText} Enquiry`.trim() : undefined;
    handleClose();
    onOpenEnquiry(label);
  }, [config, handleClose, onOpenEnquiry]);

  if (!config) return null;

  return (
    <>
      {!isOpen && hasDismissedOnce && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={`View ${config.title} ${config.highlightText} poster`}
          className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-1.5 bg-gradient-to-r from-[#17365D] via-[#1E3A8A] to-[#B45309] hover:from-[#10243E] hover:to-[#D97706] text-amber-200 border border-amber-300/70 px-3.5 py-2.5 rounded-full shadow-[0_10px_25px_-5px_rgba(16,36,62,0.55)] text-xs font-extrabold transition-all hover:scale-105 active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          <span>{config.shortLabel || `${config.highlightText} Wishes`}</span>
        </button>
      )}

      {isOpen && (
        <PosterPopupModal
          config={config}
          hideToday={hideToday}
          onChangeHideToday={setHideToday}
          onClose={handleClose}
          onPrimaryAction={handlePrimaryAction}
        />
      )}
    </>
  );
}
