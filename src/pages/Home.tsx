import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, Building2, ShieldCheck, Briefcase, Utensils, Calculator, TrendingUp, FolderKanban,
  CheckCircle, ArrowRight, Phone, Mail, MapPin, Award, Check, HelpCircle
} from 'lucide-react';
import { SERVICES_LIST, FAQS, SERVICE_STEPS, COMPANY_INFO } from '../data/mockData';
import { SERVICE_THEME_LIST, DEFAULT_SERVICE_THEME } from '../data/serviceThemes';
import { DEFAULT_SERVICE_VISUAL, SERVICE_VISUAL_MAP } from '../data/serviceVisuals';
import ThreeHeroBackground from '../components/ThreeHeroBackground';
import Hero3DSlider from '../components/Hero3DSlider';
import Tilt3DCard from '../components/Tilt3DCard';
import UnderOneRoofSlider from '../components/UnderOneRoofSlider';

interface HomeProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export default function Home({ onOpenEnquiry }: HomeProps) {
  const [colorShift, setColorShift] = useState(0);
  const [isGridPaused, setIsGridPaused] = useState(false);

  useEffect(() => {
    if (isGridPaused) return;
    const timer = setInterval(() => {
      setColorShift((prev) => (prev + 1) % SERVICE_THEME_LIST.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isGridPaused]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText': return <FileText className="w-8 h-8 text-white drop-shadow-sm" />;
      case 'Building2': return <Building2 className="w-8 h-8 text-white drop-shadow-sm" />;
      case 'ShieldCheck': return <ShieldCheck className="w-8 h-8 text-white drop-shadow-sm" />;
      case 'Briefcase': return <Briefcase className="w-8 h-8 text-white drop-shadow-sm" />;
      case 'Utensils': return <Utensils className="w-8 h-8 text-white drop-shadow-sm" />;
      case 'Calculator': return <Calculator className="w-8 h-8 text-white drop-shadow-sm" />;
      case 'TrendingUp': return <TrendingUp className="w-8 h-8 text-white drop-shadow-sm" />;
      case 'FolderKanban': return <FolderKanban className="w-8 h-8 text-white drop-shadow-sm" />;
      default: return <FileText className="w-8 h-8 text-white drop-shadow-sm" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247] font-sans">
      
      {/* Hero Section */}
      <section className="relative gradient-bg-animated text-white overflow-hidden py-16 lg:py-24">
        <Hero3DSlider />
        <ThreeHeroBackground variant="hero" />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-3d-white">
              WELCOME TO <span className="text-[#F28C28] text-3d-gold">REGISTER HUB</span>
            </h1>
            <p className="text-xl sm:text-3xl font-extrabold text-amber-300 text-3d-white">
              Start Your Business Journey With Confidence!
            </p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Welcome to <strong className="text-white">REGISTER HUB</strong>, your trusted destination for GST registration, business registration, tax consultancy, licensing, and documentation services.
            </p>
            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              We provide professional assistance to individuals, startups, entrepreneurs, traders, small businesses, and business organisations. Our aim is to simplify business registration and taxation processes through reliable, transparent, and affordable services.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <Link
                to="/services"
                className="w-full sm:w-auto btn-3d-orange text-white font-black px-8 py-4 rounded-xl text-center flex items-center justify-center gap-2 uppercase tracking-wider text-sm"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button
                onClick={() => onOpenEnquiry()}
                className="w-full sm:w-auto btn-3d-navy text-white border border-amber-300/35 font-black px-8 py-4 rounded-xl text-center uppercase tracking-wider text-sm"
              >
                CONTACT US
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <UnderOneRoofSlider onOpenEnquiry={onOpenEnquiry} />
          </div>

        </div>
      </section>

      {/* "OUR MAIN SERVICES" Section with 3D Color-Coded High-Visibility Cards */}
      <section className="py-20 bg-gradient-to-b from-[#EEF2F9] via-[#F5F7FA] to-[#EDF1F8] bg-grid-light-3d relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <div className="inline-block pill-3d bg-gradient-to-r from-[#17365D] via-[#1E40AF] to-[#17365D] text-white px-9 py-2.5 rounded-full text-sm sm:text-base font-black tracking-widest uppercase border border-amber-300/60">
              OUR MAIN SERVICES
            </div>
            <p className="text-slate-700 text-sm sm:text-base font-semibold">
              Explore our comprehensive range of business registration and tax consultancy services.
            </p>
          </div>

          {/* Continuous Left-to-Right Auto-Sliding Visual Service Strip */}
          <div className="marquee-wrapper relative overflow-hidden -mx-4 px-4 mb-12">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#EEF2F9] to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#EEF2F9] to-transparent z-10" />
            <div className="animate-marquee-ltr gap-4 pr-4">
              {[...SERVICES_LIST, ...SERVICES_LIST].map((srv, idx) => {
                const visual = SERVICE_VISUAL_MAP[srv.id] || DEFAULT_SERVICE_VISUAL;
                return (
                  <Link
                    key={`${srv.id}-${idx}`}
                    to={srv.path}
                    className="group relative w-[290px] sm:w-[320px] shrink-0 rounded-2xl overflow-hidden border border-amber-300/35 border-b-4 border-b-[#0A182B] shadow-[0_12px_24px_-8px_rgba(16,36,62,0.35)] bg-[#0E223F] transition-transform duration-300 hover:-translate-y-1"
                  >
                    <img
                      src={visual.image}
                      alt={visual.alt}
                      className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#081526]/92 via-[#0A1A30]/76 to-[#0A1A30]/35" />
                    <div className="relative z-10 p-4 pr-6 text-white space-y-1.5">
                      <div className="text-sm font-black text-amber-300 leading-snug">
                        {srv.title}
                      </div>
                      <p className="text-[11px] text-slate-100 leading-snug line-clamp-2">
                        {visual.howWeHelp}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-white/95 pt-0.5 group-hover:text-amber-300 transition-colors">
                        <span>See details</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div
            className="services-3d-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7"
            onMouseEnter={() => setIsGridPaused(true)}
            onMouseLeave={() => setIsGridPaused(false)}
          >
            {SERVICES_LIST.map((srv, index) => {
              const theme =
                SERVICE_THEME_LIST[(index + colorShift) % SERVICE_THEME_LIST.length] ||
                DEFAULT_SERVICE_THEME;
              const visual = SERVICE_VISUAL_MAP[srv.id] || DEFAULT_SERVICE_VISUAL;
              return (
                <div
                  key={srv.id}
                  className={`service-card-3d bg-white rounded-3xl p-6 border-2 border-b-[7px] border-slate-200 group-hover:border-[#F28C28] shadow-[0_14px_28px_-10px_rgba(16,36,62,0.18)] hover:shadow-2xl flex flex-col justify-between group relative overflow-hidden transition-all duration-300`}
                >
                  {/* Subtle artwork background representing this service with strong white mask for crystal clear text */}
                  <img
                    src={visual.image}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-right-bottom opacity-[0.08] group-hover:opacity-[0.18] transition-opacity duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-white/95" />

                  {/* Glossy 3D top gradient bar */}
                  <div className={`absolute top-0 left-0 w-full h-2.5 bg-gradient-to-r ${theme.headerBar} z-10`}></div>

                  {/* Soft corner 3D glow */}
                  <div className={`pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl ${theme.glowBlob}`}></div>

                  {/* Subtle service number watermark */}
                  <span className={`pointer-events-none select-none absolute top-4 right-5 text-4xl font-black tracking-tighter z-10 ${theme.numberText}`}>
                    0{index + 1}
                  </span>

                  <div className="space-y-4 relative z-10 pt-1">
                    <div className="flex items-start justify-between">
                      <div className={`service-icon-3d w-16 h-16 rounded-2xl bg-gradient-to-br ${theme.iconBg} ${theme.iconShadow} flex items-center justify-center border border-white/30`}>
                        {getIcon(srv.iconName)}
                      </div>
                      {srv.isPopular && (
                        <span className={`mt-10 ${theme.badgeBg} ${theme.badgeText} text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md`}>
                          Popular
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className={`text-lg sm:text-xl font-black leading-snug ${theme.titleText} ${theme.hoverTitle} transition-colors`}>
                        {srv.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-700 mt-1.5 leading-relaxed font-medium">
                        {srv.shortDescription}
                      </p>
                      {srv.whoNeedsIt && (
                        <p className="text-[11px] sm:text-xs text-slate-800 mt-2.5 bg-white/80 border border-slate-900/10 rounded-xl px-2.5 py-2 leading-snug">
                          <span className={`font-black ${theme.titleText}`}>Best for: </span>
                          {srv.whoNeedsIt}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5 pt-1">
                      {srv.features.slice(0, 4).map((feat, idx) => (
                        <div
                          key={idx}
                          className={`flex items-center gap-2 text-xs text-slate-800 font-semibold px-2.5 py-1.5 rounded-lg border ${theme.featureBg} shadow-[0_1px_2px_rgba(16,36,62,0.05)]`}
                        >
                          <CheckCircle className={`w-3.5 h-3.5 shrink-0 ${theme.checkColor}`} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-900/10 flex items-center gap-2.5 relative z-10">
                    <Link
                      to={srv.path}
                      className={`service-btn-3d flex-1 text-xs font-extrabold ${theme.primaryBtn} ${theme.primaryBtnShadow} px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-1.5 whitespace-nowrap`}
                    >
                      <span>{srv.id === 'gst-services' ? 'GST Details' : 'View Details'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => onOpenEnquiry(srv.title)}
                      className={`service-btn-3d text-xs font-extrabold border-2 ${theme.secondaryBtn} px-3.5 py-2 rounded-xl shadow-[0_3px_0_rgba(16,36,62,0.12)] active:shadow-none whitespace-nowrap`}
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About & Why Choose Register Hub Section (Matching Reference 01 layout) */}
      <section className="bg-white py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* About Register Hub */}
          <Tilt3DCard maxTilt={5} className="lg:col-span-6 card-3d-surface p-8 sm:p-10 rounded-3xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-block pill-3d bg-gradient-to-r from-[#17365D] to-[#1E40AF] text-white px-5 py-1.5 rounded-full text-xs font-black tracking-wider uppercase border border-amber-300/40">
                ABOUT REGISTER HUB
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#17365D]">
                Your Trusted Business Registration & Tax Consultancy Partner
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                <strong className="text-[#17365D]">REGISTER HUB</strong> provides a wide range of business registration, government application assistance, taxation consultancy, and documentation services.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                We help customers with registration applications, compliance documentation, business licensing, and professional consultancy coordination. Whether you are starting a new business or managing an existing business, REGISTER HUB is here to assist you.
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs text-slate-500">Need professional support?</p>
                <p className="text-sm font-bold text-[#17365D]">Talk to our experts today</p>
              </div>
              <button
                onClick={() => onOpenEnquiry()}
                className="btn-3d-navy text-white font-bold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider shrink-0"
              >
                Contact Us
              </button>
            </div>
          </Tilt3DCard>

          {/* Why Choose Register Hub */}
          <Tilt3DCard maxTilt={5} className="lg:col-span-6 card-3d-dark text-white p-8 sm:p-10 rounded-3xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-block pill-3d bg-gradient-to-r from-[#F28C28] to-[#EA580C] text-white px-5 py-1.5 rounded-full text-xs font-black tracking-wider uppercase border border-amber-200/50">
                WHY CHOOSE REGISTER HUB?
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-amber-300 text-3d-white">
                Your Business. Our Professional Support.
              </h2>
              <ul className="space-y-3 text-xs sm:text-sm pt-2">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-400 text-[#10243E] flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <span>All Business Services Under One Roof</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-400 text-[#10243E] flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <span>Affordable Service Charges</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-400 text-[#10243E] flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <span>Professional Documentation Assistance</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-400 text-[#10243E] flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <span>Transparent Service Process</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-400 text-[#10243E] flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <span>Customer-Friendly Support</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-400 text-[#10243E] flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <span>Reliable Registration Assistance</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-amber-400 text-[#10243E] flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                  <span>Multiple Business & Taxation Services</span>
                </li>
              </ul>
            </div>
            <div className="pt-4 border-t border-white/20 text-center">
              <span className="inline-block orb-3d bg-gradient-to-r from-amber-300 to-[#F28C28] text-[#10243E] font-black text-xs px-5 py-2 rounded-full uppercase tracking-widest border border-white/40">
                ★ TRUST &amp; RELIABILITY ★
              </span>
            </div>
          </Tilt3DCard>

        </div>
      </section>

      {/* How Our Service Process Works Section */}
      <section className="py-20 bg-grid-light-3d">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-block pill-3d bg-gradient-to-r from-[#17365D] via-[#1E40AF] to-[#17365D] text-white px-8 py-2.5 rounded-full text-sm sm:text-base font-black tracking-widest uppercase border border-amber-400/50">
              HOW OUR SERVICE PROCESS WORKS
            </div>
            <p className="text-slate-600 text-sm font-medium">
              5 simple steps from enquiry to service completion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {SERVICE_STEPS.map((s) => (
              <Tilt3DCard key={s.step} maxTilt={8} className="card-3d-surface p-6 rounded-3xl text-center">
                <div className="orb-3d w-14 h-14 bg-gradient-to-br from-[#1E4475] to-[#10243E] text-amber-300 font-black text-xl rounded-2xl flex items-center justify-center mx-auto mb-4 border-2 border-amber-400/80">
                  {s.step}
                </div>
                <h3 className="text-base font-black text-[#17365D] mb-2">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions & Contact Section */}
      <section id="faqs" className="bg-slate-100 py-20 border-t border-slate-200 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* FAQs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block pill-3d bg-gradient-to-r from-[#17365D] to-[#1E40AF] text-white px-6 py-2 rounded-full font-black text-sm uppercase tracking-widest border border-amber-300/40">
              FREQUENTLY ASKED QUESTIONS
            </div>
            <div className="space-y-4 pt-2">
              {FAQS.map((faq, idx) => (
                <div key={idx} className="card-3d-surface p-6 rounded-2xl">
                  <h3 className="text-sm sm:text-base font-bold text-[#17365D] flex items-center gap-2.5 mb-2">
                    <span className="orb-3d bg-gradient-to-br from-[#1E4475] to-[#10243E] text-amber-300 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black shrink-0 border border-amber-300/40">
                      Q{idx + 1}
                    </span>
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 pl-9 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Register Hub Card */}
          <Tilt3DCard maxTilt={6} className="lg:col-span-5 card-3d-dark text-white p-8 sm:p-10 rounded-3xl flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <h3 className="text-2xl font-black text-amber-300 text-3d-white border-b border-white/20 pb-4">
                CONTACT REGISTER HUB
              </h3>
              <p className="text-sm font-bold">
                LET&apos;S START YOUR BUSINESS REGISTRATION TODAY!
              </p>
              <div className="space-y-4 text-sm bg-black/25 p-6 rounded-2xl border border-white/15 shadow-inner">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#F28C28] shrink-0" />
                  <span className="font-bold">{COMPANY_INFO.phoneDisplay}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#F28C28] shrink-0" />
                  <span className="font-bold break-all">{COMPANY_INFO.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#F28C28] shrink-0" />
                  <span className="font-bold">{COMPANY_INFO.location}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => onOpenEnquiry()}
              className="w-full btn-3d-orange text-white font-black py-4 rounded-xl uppercase tracking-wider text-sm"
            >
              Get In Touch Now →
            </button>
          </Tilt3DCard>

        </div>
      </section>

    </div>
  );
}
