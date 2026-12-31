import newYearPosterImg from '../assets/images/new_year_2027_poster_1798699577170.jpg';
import sankrantiPosterImg from '../assets/images/sankranti_poster_bg_1798699910844.jpg';
import diwaliPosterImg from '../assets/images/diwali_poster_bg_1798699910780.jpg';
import ugadiDussehraImg from '../assets/images/ugadi_dussehra_bg_1798699911149.jpg';
import patrioticIndiaImg from '../assets/images/patriotic_india_bg_1798699912354.jpg';
import holiPosterImg from '../assets/images/holi_poster_bg_1798699924445.jpg';
import eidPosterImg from '../assets/images/eid_poster_bg_1798699924267.jpg';

export type FestivalArtworkKey =
  | 'new_year'
  | 'sankranti'
  | 'patriotic'
  | 'ugadi_dussehra'
  | 'holi'
  | 'eid'
  | 'diwali';

export type FestivalCategory = 'major' | 'national' | 'telangana' | 'seasonal';

export interface FestivalAccentTheme {
  borderClass: string;
  badgeBgClass: string;
  badgeTextClass: string;
  highlightGradientClass: string;
  glowShadowClass: string;
  chipLabel: string;
}

export const FESTIVAL_ARTWORK_MAP: Record<FestivalArtworkKey, { url: string; label: string }> = {
  new_year: { url: newYearPosterImg, label: 'New Year Fireworks' },
  sankranti: { url: sankrantiPosterImg, label: 'Sankranti Kites & Sugarcane' },
  patriotic: { url: patrioticIndiaImg, label: 'Indian Tricolor Ribbons' },
  ugadi_dussehra: { url: ugadiDussehraImg, label: 'Mango Leaves & Temple Lamps' },
  holi: { url: holiPosterImg, label: 'Holi Colors & Sparkles' },
  eid: { url: eidPosterImg, label: 'Eid Lanterns & Crescent Moon' },
  diwali: { url: diwaliPosterImg, label: 'Diwali Diyas & Fireworks' },
};

export const FESTIVAL_ACCENT_THEMES: Record<FestivalArtworkKey, FestivalAccentTheme> = {
  new_year: {
    borderClass: 'border-amber-300/75',
    badgeBgClass: 'bg-[#091524]/75 border-amber-300/60',
    badgeTextClass: 'text-amber-200',
    highlightGradientClass: 'from-[#FFF3C4] via-[#E6B44A] to-[#F28C28]',
    glowShadowClass: 'shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85),0_0_45px_-10px_rgba(242,140,40,0.55)]',
    chipLabel: 'Navy & Gold',
  },
  sankranti: {
    borderClass: 'border-orange-300/80',
    badgeBgClass: 'bg-[#10243E]/80 border-amber-300/65',
    badgeTextClass: 'text-amber-200',
    highlightGradientClass: 'from-[#FEF08A] via-[#FDBA74] to-[#F97316]',
    glowShadowClass: 'shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85),0_0_45px_-10px_rgba(249,115,22,0.55)]',
    chipLabel: 'Sunset Amber',
  },
  patriotic: {
    borderClass: 'border-orange-300/75',
    badgeBgClass: 'bg-[#0B1D38]/80 border-emerald-300/60',
    badgeTextClass: 'text-amber-100',
    highlightGradientClass: 'from-[#FDBA74] via-[#FFFFFF] to-[#6EE7B7]',
    glowShadowClass: 'shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85),0_0_45px_-10px_rgba(16,185,129,0.45)]',
    chipLabel: 'Tricolor Glow',
  },
  ugadi_dussehra: {
    borderClass: 'border-amber-300/80',
    badgeBgClass: 'bg-[#052E16]/80 border-amber-300/65',
    badgeTextClass: 'text-amber-200',
    highlightGradientClass: 'from-[#FEF08A] via-[#F59E0B] to-[#EA580C]',
    glowShadowClass: 'shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85),0_0_45px_-10px_rgba(234,179,8,0.5)]',
    chipLabel: 'Emerald & Gold',
  },
  holi: {
    borderClass: 'border-pink-300/80',
    badgeBgClass: 'bg-[#1E1035]/80 border-pink-300/60',
    badgeTextClass: 'text-pink-100',
    highlightGradientClass: 'from-[#FDE047] via-[#F472B6] to-[#38BDF8]',
    glowShadowClass: 'shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85),0_0_45px_-10px_rgba(236,72,153,0.55)]',
    chipLabel: 'Gulal Spectrum',
  },
  eid: {
    borderClass: 'border-amber-300/80',
    badgeBgClass: 'bg-[#042F2E]/80 border-amber-300/65',
    badgeTextClass: 'text-amber-200',
    highlightGradientClass: 'from-[#FEF3C7] via-[#FCD34D] to-[#6EE7B7]',
    glowShadowClass: 'shadow-[0_30px_80px_-15px_rgba(0,0,0,0.85),0_0_45px_-10px_rgba(20,184,166,0.5)]',
    chipLabel: 'Royal Teal',
  },
  diwali: {
    borderClass: 'border-amber-300/85',
    badgeBgClass: 'bg-[#1F0F24]/80 border-amber-300/65',
    badgeTextClass: 'text-amber-200',
    highlightGradientClass: 'from-[#FFFBEB] via-[#FCD34D] to-[#F97316]',
    glowShadowClass: 'shadow-[0_30px_80px_-15px_rgba(0,0,0,0.88),0_0_50px_-8px_rgba(251,191,36,0.6)]',
    chipLabel: 'Diya Gold',
  },
};

export interface IndianFestivalEntry {
  id: string;
  name: string;
  year: number;
  category: FestivalCategory;
  festivalDate: string; // YYYY-MM-DD (main day)
  startDate: string;    // YYYY-MM-DD (inclusive auto-popup start)
  endDate: string;      // YYYY-MM-DD (inclusive auto-popup end)
  badge: string;
  title: string;
  highlightText: string;
  shortLabel: string;   // Floating reopen button label
  message: string;
  offerText: string;
  buttonLabel: string;
  whatsappText: string;
  artworkKey: FestivalArtworkKey;
  tentativeMoon?: boolean;
}

/**
 * Built-in Indian & Telangana/Hyderabad calendar festival wishes (2026–2028).
 * Dates for lunar festivals follow published Indian panchang calendars;
 * Islamic festival dates are marked tentative (subject to moon sighting).
 */
export const INDIAN_FESTIVALS: IndianFestivalEntry[] = [
  // ---- End of 2026 / New Year 2027 ----
  {
    id: 'auto-new-year-2027',
    name: 'New Year 2027',
    year: 2027,
    category: 'seasonal',
    festivalDate: '2027-01-01',
    startDate: '2026-12-30',
    endDate: '2027-01-05',
    badge: 'Warm Wishes From Register Hub',
    title: 'Happy New Year',
    highlightText: '2027',
    shortLabel: '2027 Wishes',
    message:
      'Wishing you and your family a joyful, healthy, and prosperous New Year! May 2027 bring steady growth, success, and peace of mind to your business.',
    offerText: 'Start 2027 smoothly with simple GST, Business Registration & Tax support.',
    buttonLabel: 'Start With Us in 2027',
    whatsappText:
      'Happy New Year 2027! Hello Register Hub, I would like help with business registration or tax services.',
    artworkKey: 'new_year',
  },
  // ---- 2027 ----
  {
    id: 'auto-sankranti-2027',
    name: 'Bhogi & Makar Sankranti / Pongal',
    year: 2027,
    category: 'telangana',
    festivalDate: '2027-01-15',
    startDate: '2027-01-13',
    endDate: '2027-01-16',
    badge: 'Festive Greetings • Bhogi, Sankranti & Kanuma',
    title: 'Happy Makar',
    highlightText: 'Sankranti',
    shortLabel: 'Sankranti Wishes',
    message:
      'May the harvest festival of Bhogi, Sankranti, and Pongal fill your home and business with abundance, bright opportunities, and warm happiness.',
    offerText: 'Celebrating tradition while keeping your business filings worry-free.',
    buttonLabel: 'Enquire About Services',
    whatsappText:
      'Happy Sankranti! Hello Register Hub, I would like to enquire about your business services.',
    artworkKey: 'sankranti',
  },
  {
    id: 'auto-republic-day-2027',
    name: 'Republic Day',
    year: 2027,
    category: 'national',
    festivalDate: '2027-01-26',
    startDate: '2027-01-25',
    endDate: '2027-01-27',
    badge: '78th Republic Day of India',
    title: 'Happy',
    highlightText: 'Republic Day',
    shortLabel: 'Republic Day',
    message:
      'Saluting the spirit of our Constitution and the hardworking entrepreneurs, traders, and families who build a stronger India every day. Jai Hind!',
    offerText: 'Proudly supporting Indian small businesses, MSMEs & startups.',
    buttonLabel: 'Explore MSME Support',
    whatsappText:
      'Happy Republic Day! Hello Register Hub, I need guidance for my business registration.',
    artworkKey: 'patriotic',
  },
  {
    id: 'auto-maha-shivaratri-2027',
    name: 'Maha Shivaratri',
    year: 2027,
    category: 'major',
    festivalDate: '2027-03-06',
    startDate: '2027-03-05',
    endDate: '2027-03-07',
    badge: 'Divine Blessings From Register Hub',
    title: 'Happy Maha',
    highlightText: 'Shivaratri',
    shortLabel: 'Shivaratri Wishes',
    message:
      'May Lord Shiva bless you and your loved ones with inner peace, strength, wisdom, and prosperity in every step of your journey.',
    offerText: 'Warm wishes to all our valued clients and families across Hyderabad.',
    buttonLabel: 'Connect With Us',
    whatsappText:
      'Har Har Mahadev! Hello Register Hub, I would like to connect regarding your services.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-eid-fitr-2027',
    name: 'Eid-ul-Fitr (Ramzan)',
    year: 2027,
    category: 'major',
    festivalDate: '2027-03-10',
    startDate: '2027-03-09',
    endDate: '2027-03-11',
    badge: 'Warm Festive Wishes From Register Hub',
    title: 'Eid',
    highlightText: 'Mubarak',
    shortLabel: 'Eid Wishes',
    message:
      'Wishing you and your family peace, joy, good health, and endless prosperity on this blessed occasion of Eid-ul-Fitr.',
    offerText: 'May this festive season bring happiness and growth to your enterprise.',
    buttonLabel: 'Contact Register Hub',
    whatsappText:
      'Eid Mubarak! Hello Register Hub, I would like assistance with my business services.',
    artworkKey: 'eid',
    tentativeMoon: true,
  },
  {
    id: 'auto-holi-2027',
    name: 'Holi (Festival of Colors)',
    year: 2027,
    category: 'major',
    festivalDate: '2027-03-22',
    startDate: '2027-03-21',
    endDate: '2027-03-23',
    badge: 'Festival of Colors & Joy',
    title: 'Happy',
    highlightText: 'Holi',
    shortLabel: 'Holi Wishes',
    message:
      'May your life and business be splashed with vibrant colors of happiness, good health, success, and lasting prosperity. Have a safe and joyful Holi!',
    offerText: 'Adding clarity and ease to your GST, Tax & Registration needs.',
    buttonLabel: 'Talk to Our Team',
    whatsappText:
      'Happy Holi! Hello Register Hub, I would like guidance for my business needs.',
    artworkKey: 'holi',
  },
  {
    id: 'auto-ugadi-2027',
    name: 'Ugadi (Telugu New Year)',
    year: 2027,
    category: 'telangana',
    festivalDate: '2027-04-07',
    startDate: '2027-04-06',
    endDate: '2027-04-08',
    badge: 'Telugu New Year Greetings • Ugadi Subhakankshalu',
    title: 'Happy',
    highlightText: 'Ugadi',
    shortLabel: 'Ugadi Wishes',
    message:
      'May this Telugu New Year bring sweet moments, fresh beginnings, good fortune, and steady success for you, your family, and your business.',
    offerText: 'New financial year, new beginnings — get GST & ITR help made simple.',
    buttonLabel: 'New FY Help Desk',
    whatsappText:
      'Happy Ugadi! Hello Register Hub, I would like help with new financial year filings.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-rama-navami-2027',
    name: 'Sri Rama Navami',
    year: 2027,
    category: 'major',
    festivalDate: '2027-04-15',
    startDate: '2027-04-14',
    endDate: '2027-04-16',
    badge: 'Auspicious Festive Greetings',
    title: 'Happy Sri',
    highlightText: 'Rama Navami',
    shortLabel: 'Rama Navami',
    message:
      'May the blessings of Lord Sri Rama fill your home and workplace with harmony, integrity, courage, and lasting prosperity.',
    offerText: 'Wishing peace and growth to all businesses we proudly serve.',
    buttonLabel: 'Enquire Now',
    whatsappText:
      'Happy Sri Rama Navami! Hello Register Hub, I would like to enquire about a service.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-bakrid-2027',
    name: 'Bakrid (Eid-ul-Adha)',
    year: 2027,
    category: 'major',
    festivalDate: '2027-05-17',
    startDate: '2027-05-16',
    endDate: '2027-05-18',
    badge: 'Blessings From Register Hub',
    title: 'Eid-ul-Adha',
    highlightText: 'Mubarak',
    shortLabel: 'Bakrid Wishes',
    message:
      'May this Bakrid bring peace, compassion, good health, and prosperity to you, your family, and everyone around you.',
    offerText: 'Warm wishes to our clients and partners this festive season.',
    buttonLabel: 'Get In Touch',
    whatsappText:
      'Eid Mubarak! Hello Register Hub, I need guidance regarding my business registration.',
    artworkKey: 'eid',
    tentativeMoon: true,
  },
  {
    id: 'auto-telangana-day-2027',
    name: 'Telangana Formation Day',
    year: 2027,
    category: 'telangana',
    festivalDate: '2027-06-02',
    startDate: '2027-06-01',
    endDate: '2027-06-03',
    badge: 'Proudly Serving Hyderabad & Telangana',
    title: 'Telangana',
    highlightText: 'Formation Day',
    shortLabel: 'Telangana Day',
    message:
      'Warm greetings on Telangana Formation Day! Celebrating the spirit of enterprise, culture, and growth across our vibrant state.',
    offerText: 'Easy local support for GST, Trade Licence, Labour Licence & MSME.',
    buttonLabel: 'Explore Services',
    whatsappText:
      'Happy Telangana Formation Day! Hello Register Hub, I need help with business licences.',
    artworkKey: 'sankranti',
  },
  {
    id: 'auto-independence-day-2027',
    name: 'Independence Day',
    year: 2027,
    category: 'national',
    festivalDate: '2027-08-15',
    startDate: '2027-08-14',
    endDate: '2027-08-16',
    badge: 'Celebrating India’s Independence',
    title: 'Happy',
    highlightText: 'Independence Day',
    shortLabel: '15 Aug Wishes',
    message:
      'Wishing every Indian a proud and joyful Independence Day! May our nation and every local business keep rising with freedom and progress.',
    offerText: 'Trusted GST, Tax & Registration partner for growing Indian businesses.',
    buttonLabel: 'Register Your Business',
    whatsappText:
      'Happy Independence Day! Hello Register Hub, I would like to register my business.',
    artworkKey: 'patriotic',
  },
  {
    id: 'auto-raksha-bandhan-2027',
    name: 'Raksha Bandhan',
    year: 2027,
    category: 'major',
    festivalDate: '2027-08-17',
    startDate: '2027-08-17',
    endDate: '2027-08-18',
    badge: 'Celebrating Bonds of Trust',
    title: 'Happy Raksha',
    highlightText: 'Bandhan',
    shortLabel: 'Rakhi Wishes',
    message:
      'Warm wishes on Raksha Bandhan! Celebrating the timeless bond of care, trust, and protection that brings families together.',
    offerText: 'Reliable compliance care for your family business all year round.',
    buttonLabel: 'Connect With Us',
    whatsappText:
      'Happy Raksha Bandhan! Hello Register Hub, I would like to discuss my business services.',
    artworkKey: 'holi',
  },
  {
    id: 'auto-janmashtami-2027',
    name: 'Sri Krishna Janmashtami',
    year: 2027,
    category: 'major',
    festivalDate: '2027-08-25',
    startDate: '2027-08-24',
    endDate: '2027-08-26',
    badge: 'Joyful Festive Wishes',
    title: 'Happy',
    highlightText: 'Janmashtami',
    shortLabel: 'Janmashtami',
    message:
      'May Lord Krishna bless your family and business with joy, wisdom, positivity, and abundant prosperity.',
    offerText: 'Warm greetings from the entire Register Hub team.',
    buttonLabel: 'Enquire Now',
    whatsappText:
      'Happy Janmashtami! Hello Register Hub, I would like help with tax or registration services.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-ganesh-chaturthi-2027',
    name: 'Vinayaka Chavithi / Ganesh Chaturthi',
    year: 2027,
    category: 'telangana',
    festivalDate: '2027-09-04',
    startDate: '2027-09-03',
    endDate: '2027-09-06',
    badge: 'Ganpati Bappa Morya • Warm Wishes',
    title: 'Happy Ganesh',
    highlightText: 'Chaturthi',
    shortLabel: 'Ganesh Wishes',
    message:
      'May Lord Ganesha remove every obstacle on your path and bless your new ventures, family, and business with grand success.',
    offerText: 'A great season to start your business registration the right way.',
    buttonLabel: 'Start New Business',
    whatsappText:
      'Happy Ganesh Chaturthi! Hello Register Hub, I want to start a new business registration.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-bathukamma-2027',
    name: 'Bathukamma',
    year: 2027,
    category: 'telangana',
    festivalDate: '2027-10-07',
    startDate: '2027-09-30',
    endDate: '2027-10-07',
    badge: 'Floral Festival of Telangana',
    title: 'Happy',
    highlightText: 'Bathukamma',
    shortLabel: 'Bathukamma',
    message:
      'Celebrating the colorful spirit, grace, and unity of Bathukamma! Wishing joy, good health, and blooming prosperity to every family.',
    offerText: 'Warm festive wishes from Register Hub, Hyderabad.',
    buttonLabel: 'Explore Services',
    whatsappText:
      'Happy Bathukamma! Hello Register Hub, I would like to connect with your team.',
    artworkKey: 'sankranti',
  },
  {
    id: 'auto-dussehra-2027',
    name: 'Dussehra (Vijayadashami)',
    year: 2027,
    category: 'telangana',
    festivalDate: '2027-10-09',
    startDate: '2027-10-08',
    endDate: '2027-10-10',
    badge: 'Dasara Subhakankshalu • Victory of Good',
    title: 'Happy',
    highlightText: 'Dussehra',
    shortLabel: 'Dussehra Wishes',
    message:
      'May the auspicious festival of Vijayadashami mark victorious new beginnings, steady growth, and prosperity for your business and family.',
    offerText: 'Auspicious Muhurtham — get GST, MSME & Company Registration help today.',
    buttonLabel: 'Book Consultation',
    whatsappText:
      'Happy Dussehra! Hello Register Hub, I would like help starting my business registration.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-diwali-2027',
    name: 'Diwali (Deepavali)',
    year: 2027,
    category: 'major',
    festivalDate: '2027-10-29',
    startDate: '2027-10-27',
    endDate: '2027-10-31',
    badge: 'Festival of Lights • Register Hub',
    title: 'Happy',
    highlightText: 'Diwali',
    shortLabel: 'Diwali Wishes',
    message:
      'May the festival of lights brighten your home and enterprise with wealth, harmony, good health, and shining success all year long!',
    offerText: 'Wishing you a prosperous new Samvat & smooth business growth.',
    buttonLabel: 'Enquire Now',
    whatsappText:
      'Happy Diwali! Hello Register Hub, I would like assistance with my business services.',
    artworkKey: 'diwali',
  },
  {
    id: 'auto-christmas-2027',
    name: 'Christmas',
    year: 2027,
    category: 'seasonal',
    festivalDate: '2027-12-25',
    startDate: '2027-12-24',
    endDate: '2027-12-26',
    badge: 'Season’s Greetings From Register Hub',
    title: 'Merry',
    highlightText: 'Christmas',
    shortLabel: 'Christmas Wishes',
    message:
      'Wishing you warmth, laughter, peace, and blessings this Christmas season, along with a joyful start to the year ahead.',
    offerText: 'Thank you for trusting Register Hub throughout the year.',
    buttonLabel: 'Contact Us',
    whatsappText:
      'Merry Christmas! Hello Register Hub, I would like help with my business services.',
    artworkKey: 'new_year',
  },
  // ---- 2028 ----
  {
    id: 'auto-new-year-2028',
    name: 'New Year 2028',
    year: 2028,
    category: 'seasonal',
    festivalDate: '2028-01-01',
    startDate: '2027-12-30',
    endDate: '2028-01-05',
    badge: 'Warm Wishes From Register Hub',
    title: 'Happy New Year',
    highlightText: '2028',
    shortLabel: '2028 Wishes',
    message:
      'Wishing you and your family a healthy, joyful, and prosperous 2028 filled with fresh business milestones and peace of mind.',
    offerText: 'Simple GST, Business Registration & Tax support all year long.',
    buttonLabel: 'Start With Us in 2028',
    whatsappText:
      'Happy New Year 2028! Hello Register Hub, I would like guidance for my business.',
    artworkKey: 'new_year',
  },
  {
    id: 'auto-sankranti-2028',
    name: 'Bhogi & Makar Sankranti / Pongal',
    year: 2028,
    category: 'telangana',
    festivalDate: '2028-01-15',
    startDate: '2028-01-13',
    endDate: '2028-01-16',
    badge: 'Festive Greetings • Bhogi, Sankranti & Kanuma',
    title: 'Happy Makar',
    highlightText: 'Sankranti',
    shortLabel: 'Sankranti Wishes',
    message:
      'May the harvest festival of Bhogi, Sankranti, and Pongal bring abundance, bright opportunities, and warm joy to your family.',
    offerText: 'Celebrating tradition while keeping your business filings effortless.',
    buttonLabel: 'Enquire About Services',
    whatsappText:
      'Happy Sankranti! Hello Register Hub, I would like to enquire about your services.',
    artworkKey: 'sankranti',
  },
  {
    id: 'auto-republic-day-2028',
    name: 'Republic Day',
    year: 2028,
    category: 'national',
    festivalDate: '2028-01-26',
    startDate: '2028-01-25',
    endDate: '2028-01-27',
    badge: '79th Republic Day of India',
    title: 'Happy',
    highlightText: 'Republic Day',
    shortLabel: 'Republic Day',
    message:
      'Saluting the spirit of India and every entrepreneur contributing to a brighter tomorrow. Jai Hind!',
    offerText: 'Supporting Indian MSMEs, startups & family businesses.',
    buttonLabel: 'Explore Services',
    whatsappText:
      'Happy Republic Day! Hello Register Hub, I need guidance for my business.',
    artworkKey: 'patriotic',
  },
  {
    id: 'auto-maha-shivaratri-2028',
    name: 'Maha Shivaratri',
    year: 2028,
    category: 'major',
    festivalDate: '2028-02-23',
    startDate: '2028-02-22',
    endDate: '2028-02-24',
    badge: 'Divine Blessings From Register Hub',
    title: 'Happy Maha',
    highlightText: 'Shivaratri',
    shortLabel: 'Shivaratri Wishes',
    message:
      'May Lord Shiva bless you with peace, strength, wisdom, and prosperity throughout the year.',
    offerText: 'Warm greetings to all our clients and families.',
    buttonLabel: 'Connect With Us',
    whatsappText:
      'Har Har Mahadev! Hello Register Hub, I would like to enquire about your services.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-eid-fitr-2028',
    name: 'Eid-ul-Fitr (Ramzan)',
    year: 2028,
    category: 'major',
    festivalDate: '2028-02-28',
    startDate: '2028-02-27',
    endDate: '2028-02-29',
    badge: 'Warm Festive Wishes From Register Hub',
    title: 'Eid',
    highlightText: 'Mubarak',
    shortLabel: 'Eid Wishes',
    message:
      'Wishing you and your loved ones peace, joy, good health, and prosperity on Eid-ul-Fitr.',
    offerText: 'May this blessed festival bring happiness and growth to your business.',
    buttonLabel: 'Contact Register Hub',
    whatsappText:
      'Eid Mubarak! Hello Register Hub, I would like assistance with my business.',
    artworkKey: 'eid',
    tentativeMoon: true,
  },
  {
    id: 'auto-holi-2028',
    name: 'Holi (Festival of Colors)',
    year: 2028,
    category: 'major',
    festivalDate: '2028-03-11',
    startDate: '2028-03-10',
    endDate: '2028-03-12',
    badge: 'Festival of Colors & Joy',
    title: 'Happy',
    highlightText: 'Holi',
    shortLabel: 'Holi Wishes',
    message:
      'Wishing you a joyful, safe, and colorful Holi filled with positivity, health, and success!',
    offerText: 'Making GST, Tax & Registration colorful and stress-free.',
    buttonLabel: 'Talk to Our Team',
    whatsappText:
      'Happy Holi! Hello Register Hub, I would like guidance for my business.',
    artworkKey: 'holi',
  },
  {
    id: 'auto-ugadi-2028',
    name: 'Ugadi (Telugu New Year)',
    year: 2028,
    category: 'telangana',
    festivalDate: '2028-03-27',
    startDate: '2028-03-26',
    endDate: '2028-03-28',
    badge: 'Telugu New Year Greetings • Ugadi Subhakankshalu',
    title: 'Happy',
    highlightText: 'Ugadi',
    shortLabel: 'Ugadi Wishes',
    message:
      'May this Telugu New Year bring sweet moments, fresh beginnings, good fortune, and steady success for your family and business.',
    offerText: 'Simple support for your GST, Income Tax & registrations.',
    buttonLabel: 'New FY Help Desk',
    whatsappText:
      'Happy Ugadi! Hello Register Hub, I need help with business filings.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-rama-navami-2028',
    name: 'Sri Rama Navami',
    year: 2028,
    category: 'major',
    festivalDate: '2028-04-03',
    startDate: '2028-04-02',
    endDate: '2028-04-04',
    badge: 'Auspicious Festive Greetings',
    title: 'Happy Sri',
    highlightText: 'Rama Navami',
    shortLabel: 'Rama Navami',
    message:
      'May Lord Sri Rama bless your home and workplace with harmony, wisdom, and prosperity.',
    offerText: 'Warm wishes from Register Hub.',
    buttonLabel: 'Enquire Now',
    whatsappText:
      'Happy Sri Rama Navami! Hello Register Hub, I would like to enquire about a service.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-bakrid-2028',
    name: 'Bakrid (Eid-ul-Adha)',
    year: 2028,
    category: 'major',
    festivalDate: '2028-05-05',
    startDate: '2028-05-04',
    endDate: '2028-05-06',
    badge: 'Blessings From Register Hub',
    title: 'Eid-ul-Adha',
    highlightText: 'Mubarak',
    shortLabel: 'Bakrid Wishes',
    message:
      'Wishing peace, compassion, good health, and prosperity to you and your family this Bakrid.',
    offerText: 'Warm greetings to all our clients and partners.',
    buttonLabel: 'Get In Touch',
    whatsappText:
      'Eid Mubarak! Hello Register Hub, I need assistance with my business services.',
    artworkKey: 'eid',
    tentativeMoon: true,
  },
  {
    id: 'auto-telangana-day-2028',
    name: 'Telangana Formation Day',
    year: 2028,
    category: 'telangana',
    festivalDate: '2028-06-02',
    startDate: '2028-06-01',
    endDate: '2028-06-03',
    badge: 'Proudly Serving Hyderabad & Telangana',
    title: 'Telangana',
    highlightText: 'Formation Day',
    shortLabel: 'Telangana Day',
    message:
      'Warm greetings on Telangana Formation Day! Celebrating growth, culture, and enterprise across our state.',
    offerText: 'Easy local support for GST, Trade Licence & MSME.',
    buttonLabel: 'Explore Services',
    whatsappText:
      'Happy Telangana Formation Day! Hello Register Hub, I need help with business licences.',
    artworkKey: 'sankranti',
  },
  {
    id: 'auto-independence-day-2028',
    name: 'Independence Day',
    year: 2028,
    category: 'national',
    festivalDate: '2028-08-15',
    startDate: '2028-08-14',
    endDate: '2028-08-16',
    badge: 'Celebrating India’s Independence',
    title: 'Happy',
    highlightText: 'Independence Day',
    shortLabel: '15 Aug Wishes',
    message:
      'Wishing every Indian a proud and joyful Independence Day! May our nation and businesses keep progressing.',
    offerText: 'Trusted GST, Tax & Registration partner for growing businesses.',
    buttonLabel: 'Register Your Business',
    whatsappText:
      'Happy Independence Day! Hello Register Hub, I would like to register my business.',
    artworkKey: 'patriotic',
  },
  {
    id: 'auto-raksha-bandhan-2028',
    name: 'Raksha Bandhan',
    year: 2028,
    category: 'major',
    festivalDate: '2028-08-05',
    startDate: '2028-08-04',
    endDate: '2028-08-06',
    badge: 'Celebrating Bonds of Trust',
    title: 'Happy Raksha',
    highlightText: 'Bandhan',
    shortLabel: 'Rakhi Wishes',
    message:
      'Warm wishes on Raksha Bandhan! Celebrating the bond of care, trust, and togetherness.',
    offerText: 'Dependable compliance care for your business all year long.',
    buttonLabel: 'Connect With Us',
    whatsappText:
      'Happy Raksha Bandhan! Hello Register Hub, I would like to discuss your services.',
    artworkKey: 'holi',
  },
  {
    id: 'auto-janmashtami-2028',
    name: 'Sri Krishna Janmashtami',
    year: 2028,
    category: 'major',
    festivalDate: '2028-08-13',
    startDate: '2028-08-12',
    endDate: '2028-08-14',
    badge: 'Joyful Festive Wishes',
    title: 'Happy',
    highlightText: 'Janmashtami',
    shortLabel: 'Janmashtami',
    message:
      'May Lord Krishna bless your family and business with joy, wisdom, and abundant prosperity.',
    offerText: 'Warm greetings from Register Hub.',
    buttonLabel: 'Enquire Now',
    whatsappText:
      'Happy Janmashtami! Hello Register Hub, I need help with business services.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-ganesh-chaturthi-2028',
    name: 'Vinayaka Chavithi / Ganesh Chaturthi',
    year: 2028,
    category: 'telangana',
    festivalDate: '2028-08-23',
    startDate: '2028-08-22',
    endDate: '2028-08-25',
    badge: 'Ganpati Bappa Morya • Warm Wishes',
    title: 'Happy Ganesh',
    highlightText: 'Chaturthi',
    shortLabel: 'Ganesh Wishes',
    message:
      'May Lord Ganesha remove every obstacle and bless your ventures, family, and business with grand success.',
    offerText: 'An auspicious season to begin your business registration.',
    buttonLabel: 'Start New Business',
    whatsappText:
      'Happy Ganesh Chaturthi! Hello Register Hub, I want to start a business registration.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-bathukamma-2028',
    name: 'Bathukamma',
    year: 2028,
    category: 'telangana',
    festivalDate: '2028-10-02',
    startDate: '2028-09-25',
    endDate: '2028-10-02',
    badge: 'Floral Festival of Telangana',
    title: 'Happy',
    highlightText: 'Bathukamma',
    shortLabel: 'Bathukamma',
    message:
      'Celebrating the colorful spirit and unity of Bathukamma! Wishing joy and blooming prosperity to every family.',
    offerText: 'Warm festive wishes from Register Hub, Hyderabad.',
    buttonLabel: 'Explore Services',
    whatsappText:
      'Happy Bathukamma! Hello Register Hub, I would like to connect with your team.',
    artworkKey: 'sankranti',
  },
  {
    id: 'auto-dussehra-2028',
    name: 'Dussehra (Vijayadashami)',
    year: 2028,
    category: 'telangana',
    festivalDate: '2028-09-27',
    startDate: '2028-09-26',
    endDate: '2028-09-28',
    badge: 'Dasara Subhakankshalu • Victory of Good',
    title: 'Happy',
    highlightText: 'Dussehra',
    shortLabel: 'Dussehra Wishes',
    message:
      'May Vijayadashami mark victorious new beginnings, growth, and prosperity for your business and family.',
    offerText: 'Start strong with GST, MSME & Company Registration help.',
    buttonLabel: 'Book Consultation',
    whatsappText:
      'Happy Dussehra! Hello Register Hub, I need help with business registration.',
    artworkKey: 'ugadi_dussehra',
  },
  {
    id: 'auto-diwali-2028',
    name: 'Diwali (Deepavali)',
    year: 2028,
    category: 'major',
    festivalDate: '2028-10-17',
    startDate: '2028-10-15',
    endDate: '2028-10-19',
    badge: 'Festival of Lights • Register Hub',
    title: 'Happy',
    highlightText: 'Diwali',
    shortLabel: 'Diwali Wishes',
    message:
      'May the festival of lights brighten your home and enterprise with wealth, harmony, and success all year long!',
    offerText: 'Wishing you a prosperous year and smooth business growth.',
    buttonLabel: 'Enquire Now',
    whatsappText:
      'Happy Diwali! Hello Register Hub, I would like assistance with my business.',
    artworkKey: 'diwali',
  },
  {
    id: 'auto-christmas-2028',
    name: 'Christmas',
    year: 2028,
    category: 'seasonal',
    festivalDate: '2028-12-25',
    startDate: '2028-12-24',
    endDate: '2028-12-26',
    badge: 'Season’s Greetings From Register Hub',
    title: 'Merry',
    highlightText: 'Christmas',
    shortLabel: 'Christmas Wishes',
    message:
      'Wishing you warmth, laughter, peace, and blessings this Christmas season!',
    offerText: 'Thank you for trusting Register Hub throughout the year.',
    buttonLabel: 'Contact Us',
    whatsappText:
      'Merry Christmas! Hello Register Hub, I would like help with my business.',
    artworkKey: 'new_year',
  },
];
