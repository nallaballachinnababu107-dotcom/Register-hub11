import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, Building2, ShieldCheck, Briefcase, Utensils, Calculator, TrendingUp, 
  CheckCircle, ArrowRight, FolderKanban, Check, Phone, Mail, MapPin
} from 'lucide-react';
import { SERVICES_LIST, COMPANY_INFO } from '../data/mockData';
import { SERVICE_THEME_LIST, DEFAULT_SERVICE_THEME } from '../data/serviceThemes';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import Tilt3DCard from '../components/Tilt3DCard';

interface OurServicesProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export default function OurServices({ onOpenEnquiry }: OurServicesProps) {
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

  const documentationList = [
    "Net Worth Certificate Assistance",
    "Turnover Certificate Assistance",
    "Balance Sheet Preparation",
    "Profit & Loss Statements",
    "Project Reports",
    "Data Entry Services",
    "Business Documentation",
    "Financial Documentation"
  ];

  const whyChooseList = [
    "Reliable Support",
    "Affordable Charges",
    "Professional Team",
    "Fast & Efficient Service",
    "Transparent Process",
    "Customer-Friendly Support",
    "Trusted Partner"
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247] font-sans">
      
      {/* Hero Banner matching Reference 02 */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 lg:py-24">
        <Hero3DBackdrop variant="hero" />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-3d-white">
              OUR <span className="text-[#F28C28] text-3d-gold">SERVICES</span>
            </h1>
            <p className="text-xl sm:text-2xl font-extrabold text-amber-300 text-3d-white">
              All Business Services Under One Roof
            </p>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              REGISTER HUB offers a comprehensive range of business registration, government application assistance, taxation consultancy, and documentation services to help you grow your business with confidence.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onOpenEnquiry()}
                className="btn-3d-orange text-white font-black px-8 py-4 rounded-xl uppercase tracking-wider text-sm"
              >
                Contact Us Now
              </button>
            </div>
          </div>
          <div className="lg:col-span-4 flex justify-center">
            <Tilt3DCard maxTilt={11} className="card-3d-dark p-7 rounded-3xl text-center space-y-3 w-full max-w-xs">
              <div
                style={{ transform: 'translateZ(36px)' }}
                className="orb-3d w-16 h-16 bg-gradient-to-br from-amber-300 to-[#F28C28] text-[#10243E] rounded-2xl flex items-center justify-center mx-auto font-black text-2xl border border-white/40"
              >
                RH
              </div>
              <h3 style={{ transform: 'translateZ(20px)' }} className="text-lg font-black text-white">Scale &amp; Compliance</h3>
              <p className="text-xs text-slate-200">Professional advisory &amp; documentation in Hyderabad.</p>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* OUR MAIN SERVICES Section with 3D Color-Coded Cards */}
      <section className="py-20 bg-gradient-to-b from-[#EEF2F9] via-[#F5F7FA] to-[#EDF1F8] bg-grid-light-3d relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-block pill-3d bg-gradient-to-r from-[#17365D] via-[#1E40AF] to-[#17365D] text-white px-9 py-2.5 rounded-full text-sm sm:text-base font-black tracking-widest uppercase border border-amber-300/60">
              OUR 8 MAIN SERVICES
            </div>
            <p className="text-slate-700 text-sm sm:text-base font-semibold">
              Complete GST registration, MSME, labour licence, company formation, and tax solutions.
            </p>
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
              return (
                <div
                  key={srv.id}
                  className={`service-card-3d bg-gradient-to-br ${theme.cardBg} rounded-3xl p-6 border-2 border-b-[7px] ${theme.border} ${theme.bottomEdge} shadow-[0_14px_28px_-10px_rgba(16,36,62,0.18)] ${theme.hoverShadow} flex flex-col justify-between group relative overflow-hidden`}
                >
                  <div className={`absolute top-0 left-0 w-full h-2.5 bg-gradient-to-r ${theme.headerBar}`}></div>
                  <div className={`pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl ${theme.glowBlob}`}></div>
                  <span className={`pointer-events-none select-none absolute top-4 right-5 text-4xl font-black tracking-tighter ${theme.numberText}`}>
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
                      {srv.features.map((feat, idx) => (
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
                      <span>View Details</span>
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

      {/* DOCUMENTATION SERVICES Banner matching Reference 02 */}
      <section className="bg-white py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 space-y-10">
          <div className="text-center space-y-3">
            <div className="inline-block bg-[#17365D] text-white px-8 py-2 rounded-full shadow-lg text-sm sm:text-base font-black tracking-widest uppercase border-2 border-amber-400/40">
              DOCUMENTATION SERVICES
            </div>
            <p className="text-slate-600 text-sm font-semibold">
              We also provide professional documentation and business support services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {documentationList.map((doc, idx) => (
              <div key={idx} className="card-3d-surface p-5 rounded-2xl flex items-center gap-3">
                <div className="orb-3d w-10 h-10 rounded-xl bg-gradient-to-br from-[#F28C28] to-[#EA580C] text-white flex items-center justify-center shrink-0">
                  <FolderKanban className="w-5 h-5" />
                </div>
                <span className="text-xs font-extrabold text-[#17365D]">{doc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE REGISTER HUB Section */}
      <section className="py-20 bg-grid-light-3d">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center space-y-3 mb-16">
            <div className="inline-block pill-3d bg-gradient-to-r from-[#17365D] to-[#1E40AF] text-white px-8 py-2.5 rounded-full text-sm sm:text-base font-black tracking-widest uppercase border border-amber-400/50">
              WHY CHOOSE REGISTER HUB?
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {whyChooseList.map((item, idx) => (
              <Tilt3DCard key={idx} maxTilt={8} className="card-3d-surface p-5 rounded-2xl text-center space-y-3">
                <div className="orb-3d w-12 h-12 bg-gradient-to-br from-amber-300 to-[#F28C28] text-[#10243E] rounded-2xl flex items-center justify-center mx-auto font-black text-lg border border-white/40">
                  ✓
                </div>
                <h4 className="text-xs font-black text-[#17365D]">{item}</h4>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] py-20 text-white text-center">
        <Hero3DBackdrop variant="subtle" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-black text-3d-white">
            Get Professional Business Registration Assistance Today!
          </h2>
          <p className="text-amber-300 font-extrabold text-lg">
            Your Success is Our Priority.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenEnquiry()}
              className="btn-3d-orange text-white font-black px-10 py-4 rounded-xl uppercase tracking-wider text-sm"
            >
              Contact Us Now →
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
