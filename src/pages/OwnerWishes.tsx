import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Upload,
  Calendar,
  Sparkles,
  Eye,
  Trash2,
  Edit3,
  CheckCircle2,
  Image as ImageIcon,
  Power,
  AlertCircle,
  Plus,
  RotateCcw,
  Clock,
  Cloud,
  Lock,
  LogOut,
  ShieldCheck,
  KeyRound,
  Inbox,
  ClipboardList,
} from 'lucide-react';
import {
  FESTIVAL_ARTWORK_MAP,
  INDIAN_FESTIVALS,
  type FestivalArtworkKey,
  type FestivalCategory,
  type IndianFestivalEntry,
} from '../data/indianFestivals';
import {
  compressImageFile,
  deleteCustomPosterInCloud,
  fetchAllCustomPostersForAdmin,
  fetchDisabledFestivalIdsFromCloud,
  festivalToPosterConfig,
  formatDisplayDate,
  getDaysDifference,
  getTodayDateString,
  loadCustomPosters,
  loadDisabledFestivalIds,
  resolveActivePoster,
  saveCustomPosters,
  saveDisabledFestivalIdsToCloud,
  subscribeToPublicPosters,
  toggleCustomPosterInCloud,
  upsertCustomPosterInCloud,
  type PosterPopupConfig,
} from '../data/popupPoster';
import { PosterPopupModal } from '../components/FestivalPosterPopup';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import { useFirebaseAuth } from '../contexts/FirebaseContext';
import OwnerDataPanel from '../components/OwnerDataPanel';

interface OwnerWishesProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

type ActiveTab = 'upload' | 'calendar' | 'enquiries' | 'applications';
type CalendarFilter = 'all' | '2027' | '2028' | FestivalCategory;

const ARTWORK_KEYS = Object.keys(FESTIVAL_ARTWORK_MAP) as FestivalArtworkKey[];

function createEmptyDraft(): PosterPopupConfig {
  const today = getTodayDateString();
  return {
    id: '',
    enabled: true,
    source: 'custom',
    badge: 'Warm Wishes From Register Hub',
    title: 'Happy',
    highlightText: 'Special Offer',
    shortLabel: 'Special Wishes',
    message:
      'Wishing you and your family good health, happiness, and steady business growth. We are here to make GST, Tax & Business Registrations simple for you.',
    offerText: 'Call or WhatsApp Register Hub for friendly business guidance.',
    imageUrl: FESTIVAL_ARTWORK_MAP.new_year.url,
    artworkKey: 'new_year',
    showImageOnly: false,
    buttonLabel: 'Enquire Now',
    whatsappText:
      'Hello Register Hub! I saw your festival poster on the website and would like to enquire about your services.',
    startDate: today,
    endDate: today,
    delayMs: 700,
  };
}

export default function OwnerWishes({ onOpenEnquiry }: OwnerWishesProps) {
  const {
    authReady,
    user,
    isAdmin,
    authError,
    clearAuthError,
    signInWithGoogle,
    signInWithEmail,
    signOutOwner,
  } = useFirebaseAuth();

  const [activeTab, setActiveTab] = useState<ActiveTab>('upload');
  const [customPosters, setCustomPosters] = useState<PosterPopupConfig[]>(() =>
    loadCustomPosters()
  );
  const [disabledFestivalIds, setDisabledFestivalIds] = useState<string[]>(() =>
    loadDisabledFestivalIds()
  );

  // Sign-in UI state
  const [showEmailLogin, setShowEmailLogin] = useState(false);
  const [loginEmail, setLoginEmail] = useState('incometaxserviceshyd@gmail.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [isSigningIn, setIsSigningIn] = useState(false);

  // Upload / Editor form state
  const [draft, setDraft] = useState<PosterPopupConfig>(() => createEmptyDraft());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingCloud, setIsLoadingCloud] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Preview popup modal state
  const [previewPoster, setPreviewPoster] = useState<PosterPopupConfig | null>(null);

  // Calendar tab state
  const [calendarFilter, setCalendarFilter] = useState<CalendarFilter>('all');
  const [simulatedDate, setSimulatedDate] = useState<string>(() => getTodayDateString());

  const todayStr = getTodayDateString();

  // Keep studio synced with Firestore (all posters for admin; enabled posters for visitors)
  useEffect(() => {
    void fetchDisabledFestivalIdsFromCloud().then((ids) => {
      setDisabledFestivalIds(ids);
    });

    if (authReady && isAdmin) {
      setIsLoadingCloud(true);
      void fetchAllCustomPostersForAdmin()
        .then((posters) => {
          setCustomPosters(posters);
          saveCustomPosters(posters.filter((p) => p.enabled));
        })
        .catch(() => {
          // Keep cached posters if offline
        })
        .finally(() => setIsLoadingCloud(false));
      return;
    }

    const unsubscribe = subscribeToPublicPosters((posters) => {
      setCustomPosters(posters);
    });
    return unsubscribe;
  }, [authReady, isAdmin]);

  const liveTodayPoster = useMemo(
    () => resolveActivePoster(todayStr, customPosters, disabledFestivalIds),
    [customPosters, disabledFestivalIds, todayStr]
  );

  const simulatedPoster = useMemo(
    () => resolveActivePoster(simulatedDate, customPosters, disabledFestivalIds),
    [customPosters, disabledFestivalIds, simulatedDate]
  );

  const sortedFestivals = useMemo(
    () => [...INDIAN_FESTIVALS].sort((a, b) => a.festivalDate.localeCompare(b.festivalDate)),
    []
  );

  const nextUpcomingFestival = useMemo(() => {
    return (
      sortedFestivals.find(
        (f) => !disabledFestivalIds.includes(f.id) && f.festivalDate >= todayStr
      ) || sortedFestivals[0]
    );
  }, [sortedFestivals, disabledFestivalIds, todayStr]);

  const filteredFestivals = useMemo(() => {
    return sortedFestivals.filter((f) => {
      if (calendarFilter === 'all') return true;
      if (calendarFilter === '2027') return f.year === 2027;
      if (calendarFilter === '2028') return f.year === 2028;
      return f.category === calendarFilter;
    });
  }, [sortedFestivals, calendarFilter]);

  const showToast = (type: 'success' | 'error', text: string) => {
    setFeedback({ type, text });
    window.setTimeout(() => {
      setFeedback((curr) => (curr?.text === text ? null : curr));
    }, 4500);
  };

  const handleFileSelect = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('error', 'Please upload a valid image file (JPG, PNG, or WebP).');
      return;
    }

    setIsUploading(true);
    try {
      const compressedDataUrl = await compressImageFile(file, 1080, 0.8);
      setDraft((prev) => ({
        ...prev,
        imageUrl: compressedDataUrl,
      }));
      showToast('success', 'Poster image uploaded and optimized cleanly!');
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Failed to process the image file.'
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    void handleFileSelect(file);
  };

  const handleSavePoster = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) {
      showToast('error', 'Please sign in as the verified owner to publish posters.');
      return;
    }
    if (!draft.imageUrl) {
      showToast('error', 'Please upload a poster image or choose one of the built-in backgrounds.');
      return;
    }
    if (!draft.showImageOnly && !draft.title.trim() && !draft.highlightText.trim()) {
      showToast('error', 'Please enter a festival or greeting title.');
      return;
    }
    if (draft.startDate && draft.endDate && draft.startDate > draft.endDate) {
      showToast('error', 'End date must be on or after the start date.');
      return;
    }

    const posterId = editingId || `custom-${Date.now()}`;
    const preparedPoster: PosterPopupConfig = {
      ...draft,
      id: posterId,
      source: 'custom',
      shortLabel:
        draft.shortLabel.trim() || `${draft.highlightText || draft.title} Wishes`.slice(0, 40),
      createdAt: editingId && draft.createdAt ? draft.createdAt : Date.now(),
    };

    setIsSaving(true);
    try {
      const savedPoster = await upsertCustomPosterInCloud(
        preparedPoster,
        user.uid,
        Boolean(editingId)
      );

      const nextList = editingId
        ? customPosters.map((p) => (p.id === editingId ? savedPoster : p))
        : [savedPoster, ...customPosters];

      setCustomPosters(nextList);
      saveCustomPosters(nextList.filter((p) => p.enabled));
      setEditingId(null);
      setDraft(createEmptyDraft());
      showToast(
        'success',
        savedPoster.enabled
          ? 'Poster published live! Every visitor on phone and computer will now see it during the selected dates.'
          : 'Poster saved as paused in Firebase.'
      );
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Could not publish poster to Firebase. Please try again.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditCustom = (poster: PosterPopupConfig) => {
    setDraft({ ...poster });
    setEditingId(poster.id);
    setActiveTab('upload');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleCustom = async (id: string) => {
    if (!user || !isAdmin) {
      showToast('error', 'Please sign in as the verified owner to update posters.');
      return;
    }
    const target = customPosters.find((p) => p.id === id);
    if (!target) return;

    const nextEnabled = !target.enabled;
    try {
      await toggleCustomPosterInCloud(id, nextEnabled);
      const nextList = customPosters.map((p) =>
        p.id === id ? { ...p, enabled: nextEnabled } : p
      );
      setCustomPosters(nextList);
      saveCustomPosters(nextList.filter((p) => p.enabled));
      showToast(
        'success',
        nextEnabled ? 'Poster is now live across all devices.' : 'Poster paused for visitors.'
      );
    } catch {
      showToast('error', 'Could not update poster status. Please try again.');
    }
  };

  const handleDeleteCustom = async (id: string) => {
    if (!user || !isAdmin) {
      showToast('error', 'Please sign in as the verified owner to delete posters.');
      return;
    }
    try {
      await deleteCustomPosterInCloud(id);
      const nextList = customPosters.filter((p) => p.id !== id);
      setCustomPosters(nextList);
      saveCustomPosters(nextList.filter((p) => p.enabled));
      if (editingId === id) {
        setEditingId(null);
        setDraft(createEmptyDraft());
      }
      showToast('success', 'Uploaded poster removed from Firebase.');
    } catch {
      showToast('error', 'Could not remove poster from Firebase. Please try again.');
    }
  };

  const handleToggleAutoFestival = async (id: string) => {
    if (!user || !isAdmin) {
      setActiveTab('upload');
      showToast('error', 'Please sign in as the verified owner to toggle automatic festivals.');
      return;
    }
    const exists = disabledFestivalIds.includes(id);
    const nextIds = exists
      ? disabledFestivalIds.filter((item) => item !== id)
      : [...disabledFestivalIds, id];
    try {
      await saveDisabledFestivalIdsToCloud(nextIds, user.uid);
      setDisabledFestivalIds(nextIds);
      showToast(
        'success',
        exists
          ? 'Festival auto-popup enabled for all visitors.'
          : 'Festival auto-popup turned off for all visitors.'
      );
    } catch {
      showToast('error', 'Could not save festival toggle to Firebase.');
    }
  };

  const handleGoogleSignIn = async () => {
    clearAuthError();
    setIsSigningIn(true);
    try {
      await signInWithGoogle();
      showToast('success', 'Signed in successfully!');
    } catch {
      // Displayed via authError banner
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim() || !loginPassword) return;
    clearAuthError();
    setIsSigningIn(true);
    try {
      await signInWithEmail(loginEmail, loginPassword);
      setLoginPassword('');
      showToast('success', 'Signed in successfully!');
    } catch {
      // Displayed via authError banner
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleCustomizeFestival = (festival: IndianFestivalEntry) => {
    setDraft({
      ...festivalToPosterConfig(festival),
      id: '',
      source: 'custom',
    });
    setEditingId(null);
    setActiveTab('upload');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(
      'success',
      `Loaded "${festival.name}" into the uploader. Upload your own poster or edit the wishes text!`
    );
  };

  const handleResetDraft = () => {
    setEditingId(null);
    setDraft(createEmptyDraft());
  };

  const getCustomPosterStatus = (poster: PosterPopupConfig) => {
    if (!poster.enabled) {
      return { label: 'Paused', cls: 'bg-slate-100 text-slate-600 border-slate-200' };
    }
    if (poster.startDate && todayStr < poster.startDate) {
      return { label: 'Scheduled', cls: 'bg-blue-50 text-blue-700 border-blue-200' };
    }
    if (poster.endDate && todayStr > poster.endDate) {
      return { label: 'Ended', cls: 'bg-amber-50 text-amber-700 border-amber-200' };
    }
    return { label: 'Live Today', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
  };

  return (
    <div className="bg-[#F5F7FA] min-h-screen pb-20">
      {/* Top Hero Header */}
      <section className="relative bg-gradient-to-br from-[#0E223F] via-[#17365D] to-[#1E3A8A] text-white pt-10 sm:pt-14 pb-12 overflow-hidden">
        <Hero3DBackdrop variant="banner" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 pill-3d bg-white/10 border border-amber-300/50 text-amber-200 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Owner Wishes Upload &amp; Automatic Indian Calendar</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-3d-white">
              Festival Wishes <span className="text-[#F28C28] text-3d-gold">Poster Studio</span>
            </h1>
            <p className="text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed">
              Your website automatically greets visitors on major Indian &amp; Telangana festivals
              (New Year, Sankranti, Ugadi, Eid, Holi, Independence Day, Ganesh Chaturthi,
              Bathukamma, Dussehra, Diwali &amp; more). Upload your own custom poster anytime to
              override or promote an offer!
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => setActiveTab('upload')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold transition-all shadow-lg ${
                  activeTab === 'upload'
                    ? 'bg-gradient-to-r from-[#F28C28] to-[#EA580C] text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                }`}
              >
                <Upload className="w-4 h-4" />
                <span>Upload Poster</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('calendar')}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold transition-all shadow-lg ${
                  activeTab === 'calendar'
                    ? 'bg-gradient-to-r from-[#F28C28] to-[#EA580C] text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span>Indian Calendar ({INDIAN_FESTIVALS.length})</span>
              </button>
              {isAdmin && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab('enquiries')}
                    className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold transition-all shadow-lg ${
                      activeTab === 'enquiries'
                        ? 'bg-gradient-to-r from-[#F28C28] to-[#EA580C] text-white'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                    }`}
                  >
                    <Inbox className="w-4 h-4" />
                    <span>Enquiries</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('applications')}
                    className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold transition-all shadow-lg ${
                      activeTab === 'applications'
                        ? 'bg-gradient-to-r from-[#F28C28] to-[#EA580C] text-white'
                        : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                    }`}
                  >
                    <ClipboardList className="w-4 h-4" />
                    <span>Track Status Manager</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Currently Active Today Status Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-md border border-amber-300/40 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-200 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  Showing Today ({formatDisplayDate(todayStr)})
                </span>
                {liveTodayPoster && (
                  <span className="bg-emerald-500/25 border border-emerald-300/60 text-emerald-200 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                    {liveTodayPoster.source === 'custom' ? 'Custom Upload' : 'Auto Festival'}
                  </span>
                )}
              </div>

              {liveTodayPoster ? (
                <div className="flex items-center gap-4">
                  <img
                    src={liveTodayPoster.imageUrl}
                    alt={liveTodayPoster.highlightText}
                    className="w-20 h-20 rounded-2xl object-cover border-2 border-amber-300/60 shrink-0 shadow-md"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-black text-lg text-white leading-tight truncate">
                      {liveTodayPoster.title} {liveTodayPoster.highlightText}
                    </div>
                    <p className="text-xs text-slate-200 mt-1 line-clamp-2">
                      {formatDisplayDate(liveTodayPoster.startDate)} –{' '}
                      {formatDisplayDate(liveTodayPoster.endDate)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setPreviewPoster(liveTodayPoster)}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-300 hover:text-white transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Preview Live Popup</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-sm text-slate-200">
                  <p className="font-bold text-white">No festival popup scheduled for today.</p>
                  <p className="text-xs text-slate-300">
                    Next automatic festival:{' '}
                    <span className="text-amber-300 font-bold">
                      {nextUpcomingFestival.name}
                    </span>{' '}
                    ({formatDisplayDate(nextUpcomingFestival.festivalDate)}).
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-5 relative z-10 space-y-6">
        {/* Live Firebase Cloud Sync Banner */}
        <div className="bg-emerald-50 border border-emerald-300/80 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
          <div className="flex items-start gap-3">
            <Cloud className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
              <strong>Live Firebase Cloud Sync is active.</strong> Automatic Indian calendar posters
              and verified owner-uploaded posters sync instantly across every visitor&apos;s phone
              and computer.
            </p>
          </div>

          {user && (
            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 bg-white border border-emerald-200 text-emerald-800 text-[11px] font-bold px-3 py-1.5 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span className="max-w-[180px] truncate">{user.email}</span>
              </span>
              <button
                type="button"
                onClick={() => void signOutOwner()}
                className="inline-flex items-center gap-1 bg-white hover:bg-red-50 text-slate-700 hover:text-red-700 border border-slate-200 text-[11px] font-extrabold px-3 py-1.5 rounded-full transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>

        {/* Feedback Toast Banner */}
        {feedback && (
          <div
            className={`rounded-2xl px-4 py-3 flex items-center gap-2.5 text-sm font-bold shadow-md border ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-red-50 border-red-300 text-red-800'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* ==================== TAB 1: UPLOAD CUSTOM POSTER ==================== */}
        {activeTab === 'upload' && !authReady && (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-12 text-center text-slate-500 text-sm font-bold">
            Checking owner sign-in status...
          </div>
        )}

        {activeTab === 'upload' && authReady && !user && (
          <div className="max-w-xl mx-auto bg-white rounded-3xl border border-slate-200/80 shadow-xl p-6 sm:p-8 space-y-5">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#17365D] to-[#1E3A8A] text-amber-300 flex items-center justify-center mx-auto shadow-lg">
                <Lock className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-black text-[#17365D]">Owner Sign-In Required</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Sign in with your verified owner account (
                <strong className="text-[#17365D]">incometaxserviceshyd@gmail.com</strong>) to
                upload, edit, pause, or publish festival posters live to all visitors.
              </p>
            </div>

            {authError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold rounded-xl px-3.5 py-2.5 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="button"
              disabled={isSigningIn}
              onClick={() => void handleGoogleSignIn()}
              className="w-full btn-3d-navy text-white font-extrabold py-3.5 px-5 rounded-xl text-sm flex items-center justify-center gap-2.5 disabled:opacity-60"
            >
              <ShieldCheck className="w-5 h-5 text-amber-300" />
              <span>{isSigningIn ? 'Signing in...' : 'Sign in with Google'}</span>
            </button>

            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => {
                  clearAuthError();
                  setShowEmailLogin((prev) => !prev);
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#17365D] py-1"
              >
                <KeyRound className="w-3.5 h-3.5 text-[#F28C28]" />
                <span>{showEmailLogin ? 'Hide Email & Password login' : 'Sign in with Email & Password instead'}</span>
              </button>

              {showEmailLogin && (
                <form onSubmit={(e) => void handleEmailSignIn(e)} className="mt-4 space-y-3">
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1">
                      Admin Email
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your Firebase Auth password"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSigningIn}
                    className="w-full btn-3d-orange text-white font-extrabold py-3 rounded-xl text-sm disabled:opacity-60"
                  >
                    {isSigningIn ? 'Signing in...' : 'Sign In Securely'}
                  </button>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
                    To use Email &amp; Password login, enable <strong>Email/Password</strong> under{' '}
                    <strong>Firebase Console → Authentication → Sign-in method</strong> and create
                    your verified admin user there.
                  </p>
                </form>
              )}
            </div>
          </div>
        )}

        {activeTab === 'upload' && authReady && user && !isAdmin && (
          <div className="max-w-xl mx-auto bg-white rounded-3xl border border-amber-300 shadow-lg p-6 sm:p-8 text-center space-y-4">
            <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
            <h2 className="text-xl font-black text-[#17365D]">Owner Account Required</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              You are currently signed in as <strong>{user.email}</strong>
              {!user.emailVerified ? ' (email not yet verified)' : ''}. Please sign in with the
              authorized owner email (<strong>incometaxserviceshyd@gmail.com</strong>) to manage
              live posters.
            </p>
            <button
              type="button"
              onClick={() => void signOutOwner()}
              className="inline-flex items-center gap-2 btn-3d-navy text-white font-extrabold px-5 py-2.5 rounded-xl text-sm"
            >
              <LogOut className="w-4 h-4 text-amber-300" />
              <span>Switch Account</span>
            </button>
          </div>
        )}

        {activeTab === 'upload' && authReady && isAdmin && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Form Column */}
              <form
                onSubmit={handleSavePoster}
                className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/80 shadow-lg p-5 sm:p-7 space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <h2 className="text-xl font-black text-[#17365D]">
                      {editingId ? 'Edit Uploaded Poster' : 'Upload New Wishes / Offer Poster'}
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Custom posters automatically take top priority over the built-in calendar.
                    </p>
                  </div>
                  {editingId && (
                    <button
                      type="button"
                      onClick={handleResetDraft}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#17365D] bg-slate-100 px-3 py-1.5 rounded-lg"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Cancel Edit</span>
                    </button>
                  )}
                </div>

                {/* Poster Display Mode */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, showImageOnly: true }))}
                    className={`text-left p-3.5 rounded-2xl border-2 transition-all ${
                      draft.showImageOnly
                        ? 'border-[#F28C28] bg-orange-50/70'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="font-extrabold text-sm text-[#17365D] flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#F28C28]" />
                      <span>Ready-Made Poster</span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1">
                      Best for Canva / Photoshop posters that already have all text inside the image.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDraft((p) => ({ ...p, showImageOnly: false }))}
                    className={`text-left p-3.5 rounded-2xl border-2 transition-all ${
                      !draft.showImageOnly
                        ? 'border-[#F28C28] bg-orange-50/70'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="font-extrabold text-sm text-[#17365D] flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#F28C28]" />
                      <span>Greeting Card + Text</span>
                    </div>
                    <p className="text-[11px] text-slate-600 mt-1">
                      Upload a photo or pick a festival background, and type your wishes on top.
                    </p>
                  </button>
                </div>

                {/* Drag & Drop Image Upload */}
                <div className="space-y-3">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600">
                    Poster / Background Image
                  </label>

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`cursor-pointer border-2 border-dashed rounded-2xl p-6 text-center transition-all ${
                      isDragging
                        ? 'border-[#F28C28] bg-orange-50'
                        : 'border-slate-300 hover:border-[#17365D] bg-slate-50/70 hover:bg-slate-50'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      className="hidden"
                      onChange={(e) => {
                        void handleFileSelect(e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                    <div className="w-12 h-12 rounded-2xl bg-[#17365D] text-amber-300 flex items-center justify-center mx-auto mb-3 shadow-md">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-extrabold text-[#17365D]">
                      {isUploading
                        ? 'Optimizing your poster image...'
                        : 'Click to upload poster or drag & drop here'}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      Supports JPG, PNG, WebP (auto-compressed for fast loading on phones)
                    </p>
                  </div>

                  {/* Quick Built-in Festival Backgrounds */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[11px] font-bold text-slate-500">
                      Or pick a ready-made festival background:
                    </span>
                    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                      {ARTWORK_KEYS.map((key) => {
                        const item = FESTIVAL_ARTWORK_MAP[key];
                        const selected =
                          draft.artworkKey === key && draft.imageUrl === item.url;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() =>
                              setDraft((prev) => ({
                                ...prev,
                                artworkKey: key,
                                imageUrl: item.url,
                              }))
                            }
                            title={item.label}
                            className={`relative rounded-xl overflow-hidden aspect-square border-2 transition-all ${
                              selected
                                ? 'border-[#F28C28] scale-105 shadow-md ring-2 ring-[#F28C28]/30'
                                : 'border-transparent hover:border-slate-300'
                            }`}
                          >
                            <img
                              src={item.url}
                              alt={item.label}
                              className="w-full h-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Dates & Status */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
                      Show From Date
                    </label>
                    <input
                      type="date"
                      value={draft.startDate}
                      onChange={(e) => setDraft((p) => ({ ...p, startDate: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40 focus:border-[#F28C28]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
                      Show Until Date
                    </label>
                    <input
                      type="date"
                      value={draft.endDate}
                      onChange={(e) => setDraft((p) => ({ ...p, endDate: e.target.value }))}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-semibold text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40 focus:border-[#F28C28]"
                    />
                  </div>
                </div>

                {/* Greeting Text Inputs */}
                {!draft.showImageOnly && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
                          Small Top Line
                        </label>
                        <input
                          type="text"
                          value={draft.title}
                          onChange={(e) => setDraft((p) => ({ ...p, title: e.target.value }))}
                          placeholder="e.g. Happy New Year"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40 focus:border-[#F28C28]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
                          Big Highlight Text
                        </label>
                        <input
                          type="text"
                          value={draft.highlightText}
                          onChange={(e) =>
                            setDraft((p) => ({ ...p, highlightText: e.target.value }))
                          }
                          placeholder="e.g. 2027 or Sankranti"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40 focus:border-[#F28C28]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
                        Top Badge Text
                      </label>
                      <input
                        type="text"
                        value={draft.badge}
                        onChange={(e) => setDraft((p) => ({ ...p, badge: e.target.value }))}
                        placeholder="e.g. Warm Wishes From Register Hub"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40 focus:border-[#F28C28]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
                        Wishes Message
                      </label>
                      <textarea
                        rows={3}
                        value={draft.message}
                        onChange={(e) => setDraft((p) => ({ ...p, message: e.target.value }))}
                        placeholder="Write a warm festive message for your customers..."
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40 focus:border-[#F28C28]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
                        Offer / Business Highlight Strip
                      </label>
                      <input
                        type="text"
                        value={draft.offerText}
                        onChange={(e) => setDraft((p) => ({ ...p, offerText: e.target.value }))}
                        placeholder="e.g. Fast GST, MSME & ITR help this festive season."
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40 focus:border-[#F28C28]"
                      />
                    </div>
                  </div>
                )}

                {/* Button & WhatsApp Text */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
                      Button Text
                    </label>
                    <input
                      type="text"
                      value={draft.buttonLabel}
                      onChange={(e) => setDraft((p) => ({ ...p, buttonLabel: e.target.value }))}
                      placeholder="Enquire Now"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40 focus:border-[#F28C28]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
                      Small Floating Pill Name
                    </label>
                    <input
                      type="text"
                      value={draft.shortLabel}
                      onChange={(e) => setDraft((p) => ({ ...p, shortLabel: e.target.value }))}
                      placeholder="e.g. Festive Offer"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40 focus:border-[#F28C28]"
                    />
                  </div>
                </div>

                {/* Enable Switch */}
                <label className="flex items-center gap-3 cursor-pointer select-none bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3">
                  <input
                    type="checkbox"
                    checked={draft.enabled}
                    onChange={(e) => setDraft((p) => ({ ...p, enabled: e.target.checked }))}
                    className="w-4 h-4 accent-[#F28C28]"
                  />
                  <div>
                    <div className="text-sm font-extrabold text-[#17365D]">
                      Publish Active Immediately
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Automatically pops up between your chosen Start and End dates.
                    </div>
                  </div>
                </label>

                {/* Form Actions */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSaving || isUploading}
                    className="flex-1 min-w-[200px] bg-gradient-to-r from-[#17365D] to-[#1E3A8A] hover:from-[#10243E] hover:to-[#17365D] text-white font-extrabold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-60"
                  >
                    <Plus className="w-4 h-4 text-amber-300" />
                    <span>
                      {isSaving
                        ? 'Publishing to Firebase...'
                        : editingId
                        ? 'Save Poster Changes'
                        : 'Publish Poster Live'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewPoster(draft)}
                    className="inline-flex items-center justify-center gap-2 bg-orange-50 hover:bg-orange-100 text-[#C2410C] border border-orange-200 font-extrabold py-3.5 px-5 rounded-xl text-sm transition-all"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Fullscreen Preview</span>
                  </button>
                </div>
              </form>

              {/* Live Preview Column */}
              <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black uppercase tracking-wider text-[#17365D]">
                      Live Poster Preview
                    </h3>
                    <span className="text-[11px] font-bold text-slate-500">
                      {draft.showImageOnly ? 'Image Only' : 'Card + Text'}
                    </span>
                  </div>

                  {/* Inline Compact Preview */}
                  <div className="rounded-2xl overflow-hidden border-2 border-amber-300/80 bg-[#0E223F] shadow-xl">
                    {draft.showImageOnly ? (
                      <div>
                        <img
                          src={draft.imageUrl}
                          alt="Uploaded poster preview"
                          className="w-full h-auto max-h-[360px] object-contain bg-[#091524]"
                        />
                        <div className="p-3 bg-[#10243E] flex gap-2">
                          <div className="flex-1 bg-[#F28C28] text-white text-center text-xs font-extrabold py-2 rounded-lg">
                            {draft.buttonLabel || 'Enquire Now'}
                          </div>
                          <div className="px-4 bg-[#25D366] text-white text-xs font-extrabold py-2 rounded-lg">
                            WhatsApp
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="relative p-6 text-center text-white space-y-3">
                        <img
                          src={draft.imageUrl}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#081526]/48 via-[#0A182D]/70 to-[#081322]/90" />
                        <div className="relative z-10 space-y-2.5">
                          {draft.badge && (
                            <div className="inline-block bg-[#091524]/70 border border-amber-300/60 text-amber-200 px-3 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-widest">
                              {draft.badge}
                            </div>
                          )}
                          <div>
                            <div className="text-lg font-extrabold">{draft.title}</div>
                            <div className="text-4xl font-black bg-gradient-to-b from-[#FFF3C4] via-[#E6B44A] to-[#F28C28] bg-clip-text text-transparent">
                              {draft.highlightText}
                            </div>
                          </div>
                          <p className="text-[11px] text-slate-100 leading-relaxed line-clamp-3">
                            {draft.message}
                          </p>
                          {draft.offerText && (
                            <div className="bg-white/12 border border-amber-300/40 rounded-xl px-3 py-1.5 text-[10px] font-bold text-amber-100">
                              {draft.offerText}
                            </div>
                          )}
                          <div className="grid grid-cols-2 gap-2 pt-1">
                            <div className="bg-[#F28C28] text-white text-[11px] font-extrabold py-2 rounded-lg">
                              {draft.buttonLabel || 'Enquire Now'}
                            </div>
                            <div className="bg-[#25D366] text-white text-[11px] font-extrabold py-2 rounded-lg">
                              WhatsApp
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-500 text-center">
                    Dates: <strong>{formatDisplayDate(draft.startDate)}</strong> to{' '}
                    <strong>{formatDisplayDate(draft.endDate)}</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Saved Custom Uploaded Posters List */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-5 sm:p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-xl font-black text-[#17365D]">
                    Your Uploaded Posters ({customPosters.length})
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Custom posters override the automatic Indian calendar when active on the same date.
                  </p>
                </div>
              </div>

              {isLoadingCloud ? (
                <div className="text-center py-10 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-sm font-bold text-slate-500">
                  Loading posters from Firebase...
                </div>
              ) : customPosters.length === 0 ? (
                <div className="text-center py-10 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                  <ImageIcon className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                  <p className="text-sm font-bold text-slate-600">
                    No custom posters uploaded yet.
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Your website is running smoothly on the automatic Indian festival calendar!
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {customPosters.map((poster) => {
                    const status = getCustomPosterStatus(poster);
                    return (
                      <div
                        key={poster.id}
                        className="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm hover:shadow-md transition-all flex flex-col"
                      >
                        <div className="relative h-44 bg-[#0E223F]">
                          <img
                            src={poster.imageUrl}
                            alt={`${poster.title} ${poster.highlightText}`}
                            className="w-full h-full object-cover"
                          />
                          <span
                            className={`absolute top-2.5 right-2.5 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${status.cls}`}
                          >
                            {status.label}
                          </span>
                        </div>
                        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                          <div>
                            <div className="font-black text-[#17365D] text-base leading-snug">
                              {poster.showImageOnly
                                ? poster.shortLabel || 'Custom Image Poster'
                                : `${poster.title} ${poster.highlightText}`}
                            </div>
                            <p className="text-xs text-slate-500 mt-1">
                              {formatDisplayDate(poster.startDate)} –{' '}
                              {formatDisplayDate(poster.endDate)}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => setPreviewPoster(poster)}
                              className="flex-1 inline-flex items-center justify-center gap-1 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-[#17365D] py-2 rounded-lg"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Preview</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEditCustom(poster)}
                              aria-label="Edit poster"
                              className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleToggleCustom(poster.id)}
                              aria-label="Toggle active status"
                              className={`p-2 rounded-lg ${
                                poster.enabled
                                  ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700'
                                  : 'bg-slate-100 hover:bg-slate-200 text-slate-500'
                              }`}
                            >
                              <Power className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteCustom(poster.id)}
                              aria-label="Delete poster"
                              className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: AUTOMATIC INDIAN FESTIVAL CALENDAR ==================== */}
        {activeTab === 'calendar' && (
          <div className="space-y-6">
            {/* Test Date Simulator Bar */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-black text-[#17365D] flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#F28C28]" />
                  <span>Test Any Date on the Indian Calendar</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pick any festival date (e.g. 15 Jan 2027, 7 Apr 2027, 29 Oct 2027) to see which
                  popup will appear automatically.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                <input
                  type="date"
                  value={simulatedDate}
                  onChange={(e) => setSimulatedDate(e.target.value)}
                  className="rounded-xl border border-slate-300 px-3.5 py-2 text-sm font-bold text-[#17365D] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/40"
                />
                {simulatedPoster ? (
                  <button
                    type="button"
                    onClick={() => setPreviewPoster(simulatedPoster)}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F28C28] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white text-xs sm:text-sm font-extrabold px-4 py-2.5 rounded-xl shadow-md"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Preview: {simulatedPoster.highlightText}</span>
                  </button>
                ) : (
                  <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3.5 py-2 rounded-xl">
                    No popup on this date
                  </span>
                )}
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'all', label: 'All Festivals' },
                  { id: '2027', label: '2027' },
                  { id: '2028', label: '2028' },
                  { id: 'telangana', label: 'Telangana Special' },
                  { id: 'national', label: 'National Days' },
                  { id: 'major', label: 'Major Indian' },
                  { id: 'seasonal', label: 'New Year & Christmas' },
                ] as { id: CalendarFilter; label: string }[]
              ).map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setCalendarFilter(chip.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                    calendarFilter === chip.id
                      ? 'bg-[#17365D] text-amber-300 border-[#17365D] shadow-md'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#17365D]/40'
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Festival Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredFestivals.map((festival) => {
                const isDisabled = disabledFestivalIds.includes(festival.id);
                const isLiveNow =
                  !isDisabled && todayStr >= festival.startDate && todayStr <= festival.endDate;
                const daysUntil = getDaysDifference(festival.festivalDate, todayStr);
                const art = FESTIVAL_ARTWORK_MAP[festival.artworkKey];

                return (
                  <div
                    key={festival.id}
                    className={`rounded-3xl border overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all flex flex-col ${
                      isLiveNow
                        ? 'border-emerald-400 ring-2 ring-emerald-200'
                        : isDisabled
                        ? 'border-slate-200 opacity-65'
                        : 'border-slate-200'
                    }`}
                  >
                    {/* Artwork Preview Header */}
                    <div className="relative h-44 bg-[#0E223F] overflow-hidden">
                      <img
                        src={art.url}
                        alt={festival.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#081526]/90 via-[#081526]/35 to-transparent" />

                      {/* Status Badge */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="bg-[#091524]/75 backdrop-blur-xs text-amber-200 border border-amber-300/40 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                          {formatDisplayDate(festival.festivalDate)}
                        </span>

                        {isLiveNow ? (
                          <span className="bg-emerald-500 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full shadow">
                            Live Today
                          </span>
                        ) : isDisabled ? (
                          <span className="bg-slate-700 text-slate-200 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
                            Auto Off
                          </span>
                        ) : daysUntil > 0 ? (
                          <span className="bg-white/90 text-[#17365D] text-[10px] font-black px-2.5 py-0.5 rounded-full">
                            In {daysUntil}d
                          </span>
                        ) : (
                          <span className="bg-white/25 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                            Completed
                          </span>
                        )}
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 text-white">
                        <div className="text-[10px] uppercase tracking-widest text-amber-300 font-bold">
                          {festival.title}
                        </div>
                        <div className="text-xl font-black leading-tight drop-shadow">
                          {festival.highlightText}
                        </div>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="font-extrabold text-sm text-[#17365D]">
                          {festival.name}
                        </div>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {festival.message}
                        </p>
                        <div className="text-[11px] text-slate-500 pt-1">
                          Auto-shows:{' '}
                          <strong className="text-slate-700">
                            {formatDisplayDate(festival.startDate)} –{' '}
                            {formatDisplayDate(festival.endDate)}
                          </strong>
                          {festival.tentativeMoon && (
                            <span className="block text-[10px] text-amber-700 font-semibold mt-0.5">
                              * Lunar date — subject to moon sighting
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setPreviewPoster(festivalToPosterConfig(festival))}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-extrabold bg-[#17365D] hover:bg-[#10243E] text-white py-2 rounded-xl transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5 text-amber-300" />
                          <span>Preview</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCustomizeFestival(festival)}
                          className="inline-flex items-center justify-center gap-1 text-xs font-extrabold bg-orange-50 hover:bg-orange-100 text-[#C2410C] border border-orange-200 px-3 py-2 rounded-xl transition-colors"
                          title="Customize or upload your own poster for this festival"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Replace</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => void handleToggleAutoFestival(festival.id)}
                          aria-label={isDisabled ? 'Enable auto popup' : 'Disable auto popup'}
                          title={isDisabled ? 'Turn Auto-Show ON' : 'Turn Auto-Show OFF'}
                          className={`p-2 rounded-xl border transition-colors ${
                            isDisabled
                              ? 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-emerald-50 hover:text-emerald-700'
                              : 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-slate-100 hover:text-slate-600'
                          }`}
                        >
                          <Power className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== TAB 3: OWNER CUSTOMER ENQUIRIES ==================== */}
        {activeTab === 'enquiries' && authReady && isAdmin && (
          <OwnerDataPanel mode="enquiries" />
        )}

        {/* ==================== TAB 4: OWNER APPLICATION TRACKER ==================== */}
        {activeTab === 'applications' && authReady && isAdmin && (
          <OwnerDataPanel mode="applications" />
        )}
      </div>

      {/* Real Fullscreen Popup Preview */}
      {previewPoster && (
        <PosterPopupModal
          config={previewPoster}
          isPreview
          onClose={() => setPreviewPoster(null)}
          onPrimaryAction={() => {
            const label = `${previewPoster.title} ${previewPoster.highlightText} Enquiry`.trim();
            setPreviewPoster(null);
            onOpenEnquiry(label);
          }}
        />
      )}
    </div>
  );
}
