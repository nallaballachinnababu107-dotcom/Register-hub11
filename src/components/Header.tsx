import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Youtube,
  Linkedin,
  ChevronDown,
  Menu,
  X,
  Search,
  MessageCircle,
  ArrowRight,
  FileText,
  Building2,
  ShieldCheck,
  Briefcase,
  Utensils,
  Calculator,
  TrendingUp,
  FolderKanban,
  Home as HomeIcon,
  Info,
  HelpCircle,
  PhoneCall,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES_LIST } from '../data/mockData';
import { SERVICE_THEMES, DEFAULT_SERVICE_THEME } from '../data/serviceThemes';

interface HeaderProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

const getServiceIcon = (iconName: string, className = 'w-4 h-4 text-white') => {
  switch (iconName) {
    case 'FileText': return <FileText className={className} />;
    case 'Building2': return <Building2 className={className} />;
    case 'ShieldCheck': return <ShieldCheck className={className} />;
    case 'Briefcase': return <Briefcase className={className} />;
    case 'Utensils': return <Utensils className={className} />;
    case 'Calculator': return <Calculator className={className} />;
    case 'TrendingUp': return <TrendingUp className={className} />;
    case 'FolderKanban': return <FolderKanban className={className} />;
    default: return <FileText className={className} />;
  }
};

export default function Header({ onOpenEnquiry }: HeaderProps) {
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname, location.hash]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const isActive = (path: string) => location.pathname === path;
  const isServicesActive = location.pathname.startsWith('/services');

  const handleFaqClick = () => {
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('faqs');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('/#faqs');
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20Register%20Hub,%20I%20would%20like%20help%20with%20business%20registration%20or%20tax%20services.`;

  return (
    <>
      <header className="w-full sticky top-0 z-50">
        {/* Top Contact Strip */}
        <div className="bg-[#061220] text-white border-b border-amber-400/50 shadow-inner">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 h-9 sm:h-10 flex items-center justify-between gap-2 text-[11px] sm:text-xs">
            <div className="flex items-center gap-3 sm:gap-5 lg:gap-7 min-w-0 flex-wrap py-1">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-center gap-1.5 font-extrabold text-white hover:text-amber-300 transition-colors whitespace-nowrap bg-white/10 px-2 py-0.5 rounded-md border border-white/20 shadow-xs"
              >
                <Phone className="w-3.5 h-3.5 text-[#F28C28] shrink-0" />
                <span className="tabular-nums tracking-wide">{COMPANY_INFO.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-1.5 font-extrabold text-white hover:text-amber-300 transition-colors whitespace-nowrap bg-white/10 px-2 py-0.5 rounded-md border border-white/20 shadow-xs"
              >
                <Mail className="w-3.5 h-3.5 text-[#F28C28] shrink-0" />
                <span className="tracking-wide">{COMPANY_INFO.email}</span>
              </a>

              <div className="hidden sm:flex items-center gap-1.5 font-bold text-slate-100 whitespace-nowrap bg-white/10 px-2 py-0.5 rounded-md border border-white/20 shadow-xs">
                <MapPin className="w-3.5 h-3.5 text-[#F28C28] shrink-0" />
                <span>{COMPANY_INFO.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="sm:hidden inline-flex items-center gap-1 bg-[#25D366] text-white font-bold px-2.5 py-1 rounded-full text-[11px] shadow-sm"
              >
                <MessageCircle className="w-3 h-3 fill-white" />
                <span>WhatsApp</span>
              </a>

              <div className="hidden sm:flex items-center gap-1.5">
                <span className="hidden xl:inline text-[11px] font-bold text-amber-300 mr-1">
                  Follow Us:
                </span>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="w-6 h-6 rounded-full bg-white/15 hover:bg-[#F28C28] flex items-center justify-center text-white transition-colors shadow-xs"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="w-6 h-6 rounded-full bg-white/15 hover:bg-[#F28C28] flex items-center justify-center text-white transition-colors shadow-xs"
                >
                  <Youtube className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-6 h-6 rounded-full bg-white/15 hover:bg-[#F28C28] flex items-center justify-center text-white transition-colors shadow-xs"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Thick Rich Dark Navigation Bar */}
        <div
          className={`transition-all duration-300 border-b ${
            scrolled
              ? 'bg-[#0E223F]/95 backdrop-blur-lg shadow-[0_12px_32px_-12px_rgba(0,0,0,0.5)] border-amber-400/30'
              : 'bg-[#0E223F] shadow-lg border-amber-400/20'
          }`}
        >
          <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-[74px] flex items-center justify-between gap-3">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 sm:gap-3 shrink-0 group min-w-0">
              {!logoError ? (
                <img
                  src="/assets/aistudio/LOGO-FINAL_-234_5f725db2.png"
                  alt="Register Hub Logo"
                  className="w-10 h-10 sm:w-12 sm:h-12 object-contain rounded-xl bg-amber-50/90 p-0.5 border border-amber-300/80 shadow-md shrink-0 group-hover:scale-105 transition-transform"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#17365D] via-[#1E3A8A] to-[#F28C28] text-white font-black text-base sm:text-lg flex items-center justify-center shadow-md shrink-0 border border-white/40 group-hover:scale-105 transition-transform">
                  RH
                </div>
              )}

              <div className="flex flex-col leading-none min-w-0">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg sm:text-[22px] font-extrabold tracking-tight text-white drop-shadow-sm">
                    REGISTER
                  </span>
                  <span className="text-lg sm:text-[22px] font-extrabold tracking-tight text-[#F28C28] drop-shadow-sm">
                    HUB
                  </span>
                </div>
                <span className="mt-1 text-[9px] sm:text-[10px] font-bold tracking-wider text-slate-300 uppercase truncate max-w-[165px] sm:max-w-none">
                  <span className="text-amber-300">GST</span> •{' '}
                  <span className="text-white">Registrations</span> •{' '}
                  <span className="text-[#F28C28]">Tax</span>
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1.5 xl:gap-2">
              <Link
                to="/"
                className={`px-3.5 py-2 rounded-xl text-[13px] xl:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all ${
                  isActive('/')
                    ? 'bg-[#F28C28] text-white border border-amber-300/80 shadow-md'
                    : 'text-white hover:text-white hover:bg-[#F28C28] shadow-sm'
                }`}
              >
                Home
              </Link>

              <Link
                to="/about"
                className={`px-3.5 py-2 rounded-xl text-[13px] xl:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all ${
                  isActive('/about')
                    ? 'bg-[#F28C28] text-white border border-amber-300/80 shadow-md'
                    : 'text-white hover:text-white hover:bg-[#F28C28] shadow-sm'
                }`}
              >
                About Us
              </Link>

              {/* Services Mega-Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onMouseLeave={() => setServicesDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  aria-expanded={servicesDropdownOpen}
                  className={`flex items-center gap-1.5 px-3.5 xl:px-4 py-2 rounded-xl text-[13px] xl:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all ${
                    isServicesActive
                      ? 'bg-[#F28C28] text-white border border-amber-300/80 shadow-md'
                      : 'bg-white/20 text-amber-200 hover:bg-[#F28C28] hover:text-white border border-amber-400/50 shadow-sm'
                  }`}
                >
                  <span>Our Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      servicesDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {servicesDropdownOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2.5 w-[560px] xl:w-[600px] max-w-[calc(100vw-2rem)] z-50 animate-menu-down">
                    <div className="bg-white rounded-2xl shadow-[0_24px_55px_-12px_rgba(0,0,0,0.4)] border border-slate-200 overflow-hidden">
                      <div className="bg-gradient-to-r from-[#17365D] to-[#1E3A8A] px-5 py-3 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-extrabold text-amber-300 uppercase tracking-wider">
                            All Business Services Under One Roof
                          </p>
                          <p className="text-[11px] text-slate-200">
                            Pick a service to read simple, clear details
                          </p>
                        </div>
                        <Link
                          to="/services"
                          onClick={() => setServicesDropdownOpen(false)}
                          className="text-xs font-bold text-white bg-[#F28C28] hover:bg-orange-600 px-3 py-1.5 rounded-lg flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors shadow-sm"
                        >
                          <span>View All</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>

                      <div className="p-3 grid grid-cols-2 gap-1.5">
                        {SERVICES_LIST.map((srv) => {
                          const theme = SERVICE_THEMES[srv.id] || DEFAULT_SERVICE_THEME;
                          return (
                            <Link
                              key={srv.id}
                              to={srv.path}
                              onClick={() => setServicesDropdownOpen(false)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-colors group"
                            >
                              <div
                                className={`w-9 h-9 rounded-lg bg-gradient-to-br ${theme.iconBg} flex items-center justify-center shrink-0 shadow-sm`}
                              >
                                {getServiceIcon(srv.iconName)}
                              </div>
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-[#17365D] group-hover:text-[#F28C28] transition-colors truncate">
                                  {srv.title}
                                </p>
                                <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                  {srv.whoNeedsIt || srv.shortDescription}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/track"
                className={`px-3.5 py-2 rounded-xl text-[13px] xl:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all flex items-center gap-1.5 ${
                  isActive('/track')
                    ? 'bg-[#F28C28] text-white border border-amber-300/80 shadow-md'
                    : 'text-white hover:text-white hover:bg-[#F28C28] shadow-sm'
                }`}
              >
                <Search className="hidden xl:block w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>Track Status</span>
              </Link>

              <button
                type="button"
                onClick={handleFaqClick}
                className="px-3.5 py-2 rounded-xl text-[13px] xl:text-sm font-extrabold whitespace-nowrap shrink-0 text-white hover:text-white hover:bg-[#F28C28] transition-all shadow-sm"
              >
                FAQs
              </button>

              <Link
                to="/contact"
                className={`px-3.5 py-2 rounded-xl text-[13px] xl:text-sm font-extrabold whitespace-nowrap shrink-0 transition-all ${
                  isActive('/contact')
                    ? 'bg-[#F28C28] text-white border border-amber-300/80 shadow-md'
                    : 'text-white hover:text-white hover:bg-[#F28C28] shadow-sm'
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Right Action Area */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenEnquiry()}
                className="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-[#F28C28] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-extrabold px-4 xl:px-5 py-2.5 rounded-xl shadow-md transition-all transform hover:scale-105 text-xs xl:text-sm whitespace-nowrap shrink-0 border border-amber-300/40"
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`tel:${COMPANY_INFO.phone}`}
                aria-label="Call Register Hub"
                className="sm:hidden w-10 h-10 rounded-xl bg-white/10 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0 shadow-sm"
              >
                <PhoneCall className="w-4.5 h-4.5" />
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileMenuOpen}
                className="lg:hidden w-10 h-10 rounded-xl bg-[#F28C28] text-white flex items-center justify-center shadow-md shrink-0 border border-amber-300/60"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Down Drawer + Backdrop */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[101px] sm:top-[115px] z-40">
          <div
            className="absolute inset-0 bg-[#091524]/55 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />

          <nav
            aria-label="Mobile Navigation"
            className="relative bg-white max-h-[calc(100dvh-101px)] sm:max-h-[calc(100dvh-115px)] overflow-y-auto shadow-2xl rounded-b-3xl border-b-4 border-[#F28C28] animate-menu-down"
          >
            <div className="px-4 py-4 space-y-1.5">
              <Link
                to="/"
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-colors ${
                  isActive('/')
                    ? 'bg-blue-50 text-[#17365D]'
                    : 'text-[#253247] hover:bg-slate-50'
                }`}
              >
                <HomeIcon className="w-4 h-4 text-[#F28C28] shrink-0" />
                <span>Home</span>
              </Link>

              <Link
                to="/about"
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-colors ${
                  isActive('/about')
                    ? 'bg-blue-50 text-[#17365D]'
                    : 'text-[#253247] hover:bg-slate-50'
                }`}
              >
                <Info className="w-4 h-4 text-[#F28C28] shrink-0" />
                <span>About Us</span>
              </Link>

              {/* Expandable Services Accordion */}
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50/70">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3.5 py-3 text-sm font-extrabold text-[#17365D]"
                >
                  <span className="flex items-center gap-3">
                    <Briefcase className="w-4 h-4 text-[#F28C28] shrink-0" />
                    <span>Our Services (All 8)</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#17365D] transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {mobileServicesOpen && (
                  <div className="px-2.5 pb-2.5 space-y-1.5 border-t border-slate-200/80 pt-2">
                    <Link
                      to="/services"
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#17365D] text-white text-xs font-bold"
                    >
                      <span>View All Services Overview</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                    </Link>

                    {SERVICES_LIST.map((srv) => {
                      const theme = SERVICE_THEMES[srv.id] || DEFAULT_SERVICE_THEME;
                      return (
                        <Link
                          key={srv.id}
                          to={srv.path}
                          className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg bg-white border border-slate-100 hover:border-slate-300 transition-colors"
                        >
                          <div
                            className={`w-7 h-7 rounded-lg bg-gradient-to-br ${theme.iconBg} flex items-center justify-center shrink-0`}
                          >
                            {getServiceIcon(srv.iconName, 'w-3.5 h-3.5 text-white')}
                          </div>
                          <span className="text-xs font-bold text-[#17365D] truncate">
                            {srv.title}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>

              <Link
                to="/track"
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-colors ${
                  isActive('/track')
                    ? 'bg-blue-50 text-[#17365D]'
                    : 'text-[#253247] hover:bg-slate-50'
                }`}
              >
                <Search className="w-4 h-4 text-[#F28C28] shrink-0" />
                <span>Track Application Status</span>
              </Link>

              <button
                type="button"
                onClick={handleFaqClick}
                className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold text-[#253247] hover:bg-slate-50 text-left"
              >
                <HelpCircle className="w-4 h-4 text-[#F28C28] shrink-0" />
                <span>FAQs</span>
              </button>

              <Link
                to="/contact"
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-bold transition-colors ${
                  isActive('/contact')
                    ? 'bg-blue-50 text-[#17365D]'
                    : 'text-[#253247] hover:bg-slate-50'
                }`}
              >
                <Phone className="w-4 h-4 text-[#F28C28] shrink-0" />
                <span>Contact Us</span>
              </Link>

              <div className="mt-3 p-3.5 rounded-2xl bg-[#F5F7FA] border border-slate-200 space-y-2 text-xs text-slate-600">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-2 font-semibold text-[#17365D] break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#F28C28] shrink-0" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#F28C28] shrink-0" />
                  <span>{COMPANY_INFO.location}</span>
                </div>
              </div>

              <div className="pt-3 grid grid-cols-2 gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 bg-[#25D366] text-white font-extrabold py-3 rounded-xl text-xs shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenEnquiry();
                  }}
                  className="flex items-center justify-center gap-1.5 bg-gradient-to-r from-[#F28C28] to-[#EA580C] text-white font-extrabold py-3 rounded-xl text-xs shadow-sm"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
