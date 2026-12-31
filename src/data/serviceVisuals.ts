import serviceTaxGstImg from '../assets/images/service_tax_gst_1798701390614.jpg';
import serviceBusinessSetupImg from '../assets/images/service_business_setup_1798701391044.jpg';
import serviceLicencesFoodImg from '../assets/images/service_licences_food_1798701392189.jpg';
import serviceCaDocsImg from '../assets/images/service_ca_docs_1798701394524.jpg';

export interface ServiceVisualMeta {
  image: string;
  alt: string;
  howWeHelp: string;
  scrimClass: string;
}

export const SERVICE_VISUAL_MAP: Record<string, ServiceVisualMeta> = {
  'gst-services': {
    image: serviceTaxGstImg,
    alt: '3D tax calculator, rupee coins, and verified GST shield',
    howWeHelp: 'Register GST, file timely returns & reply to notices hassle-free.',
    scrimClass: 'from-[#081526]/92 via-[#0A1A30]/72 to-[#0A1A30]/28',
  },
  'udyam-msme': {
    image: serviceBusinessSetupImg,
    alt: '3D business towers, briefcase, and growth key for MSME certification',
    howWeHelp: 'Get official MSME status for loans, subsidies & government tenders.',
    scrimClass: 'from-[#09182D]/92 via-[#0F2747]/72 to-[#0F2747]/28',
  },
  'labour-licence': {
    image: serviceLicencesFoodImg,
    alt: '3D storefront, emerald shield, and compliance seal for labour licence',
    howWeHelp: 'Register your shop or office legally and avoid compliance fines.',
    scrimClass: 'from-[#071828]/92 via-[#0C2338]/72 to-[#0C2338]/28',
  },
  'business-registration': {
    image: serviceBusinessSetupImg,
    alt: '3D company towers and startup growth illustration',
    howWeHelp: 'Pick the right business type and launch from paperwork to certificate.',
    scrimClass: 'from-[#09182D]/92 via-[#0F2747]/72 to-[#0F2747]/28',
  },
  'fssai-registration': {
    image: serviceLicencesFoodImg,
    alt: '3D food safety dome and verified green shield for FSSAI registration',
    howWeHelp: 'Get your 14-digit food safety licence to sell or deliver food legally.',
    scrimClass: 'from-[#071828]/92 via-[#0C2338]/72 to-[#0C2338]/28',
  },
  'income-tax': {
    image: serviceTaxGstImg,
    alt: '3D calculator, receipt ledger, and golden coin stack for Income Tax',
    howWeHelp: 'File accurate ITRs, claim eligible savings & handle PAN/TAN smoothly.',
    scrimClass: 'from-[#081526]/92 via-[#0A1A30]/72 to-[#0A1A30]/28',
  },
  'ca-consultancy': {
    image: serviceCaDocsImg,
    alt: '3D financial growth bars, ledger folder, and lens for CA consultancy',
    howWeHelp: 'Clean accounts, balance sheets & certified reports ready for banks.',
    scrimClass: 'from-[#0A142C]/92 via-[#111E3C]/72 to-[#111E3C]/28',
  },
  documentation: {
    image: serviceCaDocsImg,
    alt: '3D wax-sealed business ledger and report graphics for documentation',
    howWeHelp: 'Ready-to-submit loan, tender, visa & business documentation.',
    scrimClass: 'from-[#0A142C]/92 via-[#111E3C]/72 to-[#111E3C]/28',
  },
};

export const DEFAULT_SERVICE_VISUAL: ServiceVisualMeta = SERVICE_VISUAL_MAP['gst-services'];
