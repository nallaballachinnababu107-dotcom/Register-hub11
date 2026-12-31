import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  FESTIVAL_ARTWORK_MAP,
  INDIAN_FESTIVALS,
  type FestivalArtworkKey,
  type IndianFestivalEntry,
} from './indianFestivals';

export interface PosterPopupConfig {
  id: string;
  enabled: boolean;
  source: 'custom' | 'auto-festival';
  badge: string;
  title: string;
  highlightText: string;
  shortLabel: string;
  message: string;
  offerText: string;
  imageSource?: 'preset' | 'upload';
  imageUrl: string;
  artworkKey: FestivalArtworkKey;
  showImageOnly: boolean;
  buttonLabel: string;
  whatsappText: string;
  startDate: string; // YYYY-MM-DD (inclusive)
  endDate: string; // YYYY-MM-DD (inclusive)
  delayMs: number;
  createdAt?: number;
  createdByUid?: string;
}

export const POSTERS_UPDATED_EVENT = 'rh-posters-updated';
export const MAX_UPLOAD_IMAGE_CHARS = 350000;
const CUSTOM_POSTERS_KEY = 'rh_custom_wishes_posters_v1';
const DISABLED_FESTIVALS_KEY = 'rh_disabled_festival_ids_v1';
const CUSTOM_POSTERS_COLLECTION = 'custom_posters';
const FESTIVAL_SETTINGS_DOC_PATH = 'festival_settings';
const FESTIVAL_SETTINGS_ID = 'global';

const VALID_ARTWORK_KEYS: readonly FestivalArtworkKey[] = [
  'new_year',
  'sankranti',
  'patriotic',
  'ugadi_dussehra',
  'holi',
  'eid',
  'diwali',
];

function isValidArtworkKey(value: unknown): value is FestivalArtworkKey {
  return typeof value === 'string' && VALID_ARTWORK_KEYS.includes(value as FestivalArtworkKey);
}

function hydratePosterFromDoc(docId: string, data: DocumentData): PosterPopupConfig {
  const artworkKey: FestivalArtworkKey = isValidArtworkKey(data.artworkKey)
    ? data.artworkKey
    : 'new_year';
  const imageSource: 'preset' | 'upload' = data.imageSource === 'upload' ? 'upload' : 'preset';
  const rawImageUrl = typeof data.imageUrl === 'string' ? data.imageUrl : '';
  const imageUrl =
    imageSource === 'upload' && rawImageUrl
      ? rawImageUrl
      : FESTIVAL_ARTWORK_MAP[artworkKey].url;

  return {
    id: typeof data.id === 'string' && data.id ? data.id : docId,
    enabled: Boolean(data.enabled),
    source: 'custom',
    badge: typeof data.badge === 'string' ? data.badge : '',
    title: typeof data.title === 'string' ? data.title : '',
    highlightText: typeof data.highlightText === 'string' ? data.highlightText : '',
    shortLabel: typeof data.shortLabel === 'string' ? data.shortLabel : '',
    message: typeof data.message === 'string' ? data.message : '',
    offerText: typeof data.offerText === 'string' ? data.offerText : '',
    imageSource,
    imageUrl,
    artworkKey,
    showImageOnly: Boolean(data.showImageOnly),
    buttonLabel: typeof data.buttonLabel === 'string' ? data.buttonLabel : 'Enquire Now',
    whatsappText: typeof data.whatsappText === 'string' ? data.whatsappText : '',
    startDate: typeof data.startDate === 'string' ? data.startDate : getTodayDateString(),
    endDate: typeof data.endDate === 'string' ? data.endDate : getTodayDateString(),
    delayMs: typeof data.delayMs === 'number' ? data.delayMs : 700,
    createdAt: typeof data.createdAtMs === 'number' ? data.createdAtMs : 0,
    createdByUid: typeof data.createdByUid === 'string' ? data.createdByUid : undefined,
  };
}

function isPresetArtworkUrl(url: string): boolean {
  return VALID_ARTWORK_KEYS.some((key) => FESTIVAL_ARTWORK_MAP[key].url === url);
}

function sanitizePosterPayload(poster: PosterPopupConfig, ownerUid: string, createdAtMs: number) {
  const artworkKey: FestivalArtworkKey = isValidArtworkKey(poster.artworkKey)
    ? poster.artworkKey
    : 'new_year';
  const isUpload =
    poster.imageUrl.startsWith('data:image/') && !isPresetArtworkUrl(poster.imageUrl);
  const imageSource: 'preset' | 'upload' = isUpload ? 'upload' : 'preset';
  const imageUrl = isUpload ? poster.imageUrl : '';

  if (isUpload && imageUrl.length > MAX_UPLOAD_IMAGE_CHARS) {
    throw new Error(
      'Uploaded image is still too large after compression. Please choose a smaller JPG or PNG image.'
    );
  }

  const startDate = poster.startDate || getTodayDateString();
  const endDate = poster.endDate || startDate;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
    throw new Error('Please choose valid Start and End dates.');
  }
  if (startDate > endDate) {
    throw new Error('End date must be on or after the start date.');
  }

  return {
    id: poster.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 128),
    enabled: Boolean(poster.enabled),
    source: 'custom' as const,
    badge: poster.badge.trim().slice(0, 120),
    title: poster.title.trim().slice(0, 120),
    highlightText: poster.highlightText.trim().slice(0, 120),
    shortLabel: (
      poster.shortLabel.trim() || `${poster.highlightText || poster.title} Wishes`
    ).slice(0, 40),
    message: poster.message.trim().slice(0, 600),
    offerText: poster.offerText.trim().slice(0, 240),
    imageSource,
    imageUrl,
    artworkKey,
    showImageOnly: Boolean(poster.showImageOnly),
    buttonLabel: (poster.buttonLabel.trim() || 'Enquire Now').slice(0, 60),
    whatsappText: poster.whatsappText.trim().slice(0, 400),
    startDate,
    endDate,
    delayMs: Math.max(0, Math.min(10000, Math.round(poster.delayMs || 700))),
    createdByUid: ownerUid,
    createdAtMs,
  };
}

export function getTodayDateString(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export function festivalToPosterConfig(festival: IndianFestivalEntry): PosterPopupConfig {
  return {
    id: festival.id,
    enabled: true,
    source: 'auto-festival',
    badge: festival.badge,
    title: festival.title,
    highlightText: festival.highlightText,
    shortLabel: festival.shortLabel,
    message: festival.message,
    offerText: festival.offerText,
    imageSource: 'preset',
    imageUrl: FESTIVAL_ARTWORK_MAP[festival.artworkKey].url,
    artworkKey: festival.artworkKey,
    showImageOnly: false,
    buttonLabel: festival.buttonLabel,
    whatsappText: festival.whatsappText,
    startDate: festival.startDate,
    endDate: festival.endDate,
    delayMs: 700,
  };
}

export function isPosterActive(config: PosterPopupConfig, dateStr?: string): boolean {
  if (!config.enabled) return false;
  const checkDate = dateStr || getTodayDateString();
  if (config.startDate && checkDate < config.startDate) return false;
  if (config.endDate && checkDate > config.endDate) return false;
  return true;
}

export function loadCustomPosters(): PosterPopupConfig[] {
  try {
    const raw = localStorage.getItem(CUSTOM_POSTERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomPosters(posters: PosterPopupConfig[]): { ok: boolean; error?: string } {
  try {
    localStorage.setItem(CUSTOM_POSTERS_KEY, JSON.stringify(posters));
    window.dispatchEvent(new CustomEvent(POSTERS_UPDATED_EVENT));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Local cache space is full. Your cloud posters are still safely saved in Firebase.',
    };
  }
}

export function loadDisabledFestivalIds(): string[] {
  try {
    const raw = localStorage.getItem(DISABLED_FESTIVALS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDisabledFestivalIds(ids: string[]): void {
  try {
    localStorage.setItem(DISABLED_FESTIVALS_KEY, JSON.stringify(ids));
    window.dispatchEvent(new CustomEvent(POSTERS_UPDATED_EVENT));
  } catch {
    // Ignore local storage quota issues cleanly
  }
}

/**
 * Subscribe all visitors to enabled custom posters in Firestore so
 * uploaded posters sync live across phones and computers.
 */
export function subscribeToPublicPosters(
  onUpdate?: (posters: PosterPopupConfig[]) => void
): () => void {
  const path = CUSTOM_POSTERS_COLLECTION;
  const q = query(collection(db, path), where('enabled', '==', true), limit(20));

  return onSnapshot(
    q,
    (snapshot) => {
      const posters = snapshot.docs
        .map((snap) => hydratePosterFromDoc(snap.id, snap.data()))
        .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

      saveCustomPosters(posters);
      onUpdate?.(posters);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Logged structured context; keep cached posters + auto calendar working
      }
    }
  );
}

/**
 * Admin-only fetch returning both active and paused custom posters.
 */
export async function fetchAllCustomPostersForAdmin(): Promise<PosterPopupConfig[]> {
  const path = CUSTOM_POSTERS_COLLECTION;
  try {
    const q = query(collection(db, path), limit(50));
    const snapshot = await getDocs(q);
    return snapshot.docs
      .map((snap) => hydratePosterFromDoc(snap.id, snap.data()))
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

/**
 * Create or update a custom poster in Firestore (admin only).
 */
export async function upsertCustomPosterInCloud(
  poster: PosterPopupConfig,
  ownerUid: string,
  isEditing: boolean
): Promise<PosterPopupConfig> {
  const createdAtMs = isEditing && poster.createdAt ? poster.createdAt : Date.now();
  const payload = sanitizePosterPayload(poster, ownerUid, createdAtMs);
  const docPath = `${CUSTOM_POSTERS_COLLECTION}/${payload.id}`;

  try {
    const docRef = doc(db, CUSTOM_POSTERS_COLLECTION, payload.id);
    if (isEditing) {
      await updateDoc(docRef, {
        enabled: payload.enabled,
        badge: payload.badge,
        title: payload.title,
        highlightText: payload.highlightText,
        shortLabel: payload.shortLabel,
        message: payload.message,
        offerText: payload.offerText,
        imageSource: payload.imageSource,
        imageUrl: payload.imageUrl,
        artworkKey: payload.artworkKey,
        showImageOnly: payload.showImageOnly,
        buttonLabel: payload.buttonLabel,
        whatsappText: payload.whatsappText,
        startDate: payload.startDate,
        endDate: payload.endDate,
        delayMs: payload.delayMs,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    return hydratePosterFromDoc(payload.id, payload);
  } catch (error) {
    handleFirestoreError(error, isEditing ? OperationType.UPDATE : OperationType.CREATE, docPath);
  }
}

export async function toggleCustomPosterInCloud(
  posterId: string,
  enabled: boolean
): Promise<void> {
  const docPath = `${CUSTOM_POSTERS_COLLECTION}/${posterId}`;
  try {
    await updateDoc(doc(db, CUSTOM_POSTERS_COLLECTION, posterId), {
      enabled,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteCustomPosterInCloud(posterId: string): Promise<void> {
  const docPath = `${CUSTOM_POSTERS_COLLECTION}/${posterId}`;
  try {
    await deleteDoc(doc(db, CUSTOM_POSTERS_COLLECTION, posterId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export async function fetchDisabledFestivalIdsFromCloud(): Promise<string[]> {
  const docPath = `${FESTIVAL_SETTINGS_DOC_PATH}/${FESTIVAL_SETTINGS_ID}`;
  try {
    const snap = await getDoc(doc(db, FESTIVAL_SETTINGS_DOC_PATH, FESTIVAL_SETTINGS_ID));
    if (!snap.exists()) return [];
    const data = snap.data();
    const list = Array.isArray(data.disabledFestivalIds)
      ? data.disabledFestivalIds.filter((item): item is string => typeof item === 'string')
      : [];
    saveDisabledFestivalIds(list);
    return list;
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.GET, docPath);
    } catch {
      return loadDisabledFestivalIds();
    }
  }
}

export async function saveDisabledFestivalIdsToCloud(
  ids: string[],
  ownerUid: string
): Promise<void> {
  const docPath = `${FESTIVAL_SETTINGS_DOC_PATH}/${FESTIVAL_SETTINGS_ID}`;
  const cleanIds = Array.from(new Set(ids.filter((id) => typeof id === 'string' && id.length <= 128))).slice(
    0,
    100
  );
  try {
    await setDoc(doc(db, FESTIVAL_SETTINGS_DOC_PATH, FESTIVAL_SETTINGS_ID), {
      disabledFestivalIds: cleanIds,
      updatedByUid: ownerUid,
      updatedAt: serverTimestamp(),
    });
    saveDisabledFestivalIds(cleanIds);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

/**
 * Resolves the poster to display on a given date (defaults to today):
 * 1. Most recently created enabled Custom Owner Poster matching the date
 * 2. Matching automatic Indian Calendar Festival (if not disabled by owner)
 */
export function resolveActivePoster(
  dateStr?: string,
  overrideCustomPosters?: PosterPopupConfig[],
  overrideDisabledIds?: string[]
): PosterPopupConfig | null {
  const checkDate = dateStr || getTodayDateString();
  const customSource = overrideCustomPosters ?? loadCustomPosters();
  const disabledSource = overrideDisabledIds ?? loadDisabledFestivalIds();

  // 1. Custom owner-uploaded posters take top priority
  const customPosters = customSource
    .filter((p) => isPosterActive(p, checkDate))
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  if (customPosters.length > 0) {
    return customPosters[0];
  }

  // 2. Automatic Indian calendar festival fallback
  const disabledIds = new Set(disabledSource);
  const matchingFestival = INDIAN_FESTIVALS.find(
    (fest) =>
      !disabledIds.has(fest.id) &&
      (!fest.startDate || checkDate >= fest.startDate) &&
      (!fest.endDate || checkDate <= fest.endDate)
  );

  if (matchingFestival) {
    return festivalToPosterConfig(matchingFestival);
  }

  return null;
}

/**
 * Format YYYY-MM-DD nicely (e.g., "15 Jan 2027")
 */
export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dateStr;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Days from today until a YYYY-MM-DD date (0 = today, negative = past)
 */
export function getDaysDifference(targetDateStr: string, fromDateStr?: string): number {
  const from = (fromDateStr || getTodayDateString()).split('-').map(Number);
  const to = targetDateStr.split('-').map(Number);
  const fromMs = Date.UTC(from[0], from[1] - 1, from[2]);
  const toMs = Date.UTC(to[0], to[1] - 1, to[2]);
  return Math.round((toMs - fromMs) / 86400000);
}

/**
 * Compresses an uploaded image file to a crisp, lightweight JPEG data URL
 * guaranteed to stay safely under Firestore document size limits.
 */
export function compressImageFile(
  file: File,
  maxDimension = 960,
  quality = 0.78
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () =>
        reject(new Error('Invalid image file. Please select a JPG, PNG, or WebP image.'));
      img.onload = () => {
        const attempts = [
          { dim: maxDimension, q: quality },
          { dim: 820, q: 0.7 },
          { dim: 720, q: 0.64 },
          { dim: 620, q: 0.56 },
          { dim: 520, q: 0.5 },
        ];

        for (const attempt of attempts) {
          const canvas = document.createElement('canvas');
          let { width, height } = img;
          if (width > attempt.dim || height > attempt.dim) {
            if (width >= height) {
              height = Math.round((height * attempt.dim) / width);
              width = attempt.dim;
            } else {
              width = Math.round((width * attempt.dim) / height);
              height = attempt.dim;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            reject(new Error('Image processing is not supported in this browser.'));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', attempt.q);
          if (dataUrl.length <= MAX_UPLOAD_IMAGE_CHARS - 20000) {
            resolve(dataUrl);
            return;
          }
        }

        reject(
          new Error('Image is too detailed to compress safely. Please choose a simpler or smaller JPG/PNG.')
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

// Re-export for convenience
export { INDIAN_FESTIVALS, FESTIVAL_ARTWORK_MAP };
