import { CheckCircle, ShieldCheck, FileText, Users } from 'lucide-react';
import { SERVICE_STEPS } from '../data/mockData';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import Tilt3DCard from '../components/Tilt3DCard';

interface GstServicesProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export default function GstServices({ onOpenEnquiry }: GstServicesProps) {
  const gstServicesList = [
    {
      title: "New GST Registration",
      desc: "Get your 15-digit GST number so you can legally charge GST, issue proper tax bills, and sell across India or on online apps."
    },
    {
      title: "Monthly & Quarterly GST Return Filing",
      desc: "We report your sales and purchases on time every month or quarter so you never face late fees or blocked GST numbers."
    },
    {
      title: "GST Details Update (Amendments)",
      desc: "Changed your shop address, phone number, email, or added a new business activity? We update it quickly on the GST portal."
    },
    {
      title: "GST Cancellation & Reactivation",
      desc: "Closing your business or need to reopen a suspended GST number? We handle the full application and follow-up."
    },
    {
      title: "GST Notice Reply Assistance",
      desc: "Received a message or notice from the GST department? We read it calmly, explain what it means in plain words, and help prepare the reply."
    },
    {
      title: "GST Certificate Download & Help",
      desc: "Need a fresh copy of your GST registration certificate for a bank account or vendor? We help retrieve and verify it."
    }
  ];

  const gstImportance = [
    "Follow the law and avoid heavy penalties for operating without GST when required.",
    "Build trust with big buyers, companies, and banks who ask for a GST bill.",
    "Save money by claiming Input Tax Credit—meaning you can adjust tax paid on purchases against tax collected on sales (where eligible).",
    "Sell products or services easily to other states and on platforms like Amazon, Flipkart, or Zomato."
  ];

  const keyBenefits = [
    "Simple explanations—no confusing tax words",
    "Complete document checklist before we start",
    "Clear, upfront charges with no hidden surprises",
    "Timely reminders so you never miss a filing due date",
    "Friendly support on call and WhatsApp"
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 lg:py-20">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
              GST Registration &amp; Monthly Filing
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-3d-white">GST SERVICES</h1>
            <p className="text-lg sm:text-xl font-bold text-amber-200">
              Simple, Stress-Free GST Registration &amp; Return Filing.
            </p>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              GST (Goods and Services Tax) is a single tax number for businesses selling goods or services in India. Whether you need a brand-new GST number or help filing regular returns, we explain every step clearly and handle the online portal work for you.
            </p>
            <button
              onClick={() => onOpenEnquiry("GST Services - New GST Registration")}
              className="btn-3d-orange text-white font-black px-8 py-4 rounded-xl text-sm uppercase tracking-wider"
            >
              Get GST Help Now
            </button>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <Tilt3DCard maxTilt={9} className="card-3d-dark p-8 rounded-3xl space-y-4 max-w-sm w-full">
              <div className="flex items-center gap-3">
                <div className="orb-3d w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-[#F28C28] flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-[#10243E]" />
                </div>
                <h3 className="text-xl font-black text-white">Who Needs GST?</h3>
              </div>
              <ul className="text-xs sm:text-sm text-slate-200 space-y-2 leading-relaxed">
                <li>• Shops &amp; traders crossing annual sales limits</li>
                <li>• Online sellers (Amazon, Flipkart, Meesho, etc.)</li>
                <li>• Businesses selling goods to other states</li>
                <li>• Contractors, agencies &amp; service providers whose clients ask for GST bills</li>
              </ul>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* Services Include & Why GST is Important */}
      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Our GST Services Include */}
        <div className="lg:col-span-7 card-3d-surface p-8 rounded-3xl space-y-6">
          <div>
            <h2 className="text-2xl font-black text-[#17365D]">
              What We Help You With
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Clear, step-by-step help for every GST need—from registration to monthly returns.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {gstServicesList.map((srv, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-[#F5F7FA] p-4 rounded-xl border border-slate-200">
                <CheckCircle className="w-5 h-5 text-[#F28C28] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#17365D]">{srv.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{srv.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => onOpenEnquiry("GST Services")}
            className="w-full btn-3d-navy text-white font-black py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Ask About GST Registration
          </button>
        </div>

        {/* Why GST is Important */}
        <div className="lg:col-span-5 card-3d-dark text-white p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 border-b border-white/20 pb-4">
            <FileText className="w-7 h-7 text-amber-400 shrink-0" />
            <h2 className="text-2xl font-black">
              Why GST Matters
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            In simple terms, GST proves your business is properly registered for tax and helps you deal smoothly with bigger customers and suppliers:
          </p>
          <div className="space-y-3">
            {gstImportance.map((imp, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-white/10 p-3.5 rounded-xl border border-white/10">
                <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-medium leading-relaxed">{imp}</span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-amber-200 bg-black/20 p-3 rounded-xl">
            Not sure whether GST is mandatory for your sales? Just call us and we will tell you honestly before you apply.
          </p>
        </div>

      </section>

      {/* 5-Step Process */}
      <section className="bg-white py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F28C28] bg-orange-100 px-3 py-1 rounded-full">
              Easy 5-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#17365D]">
              How Our GST Service Works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {SERVICE_STEPS.map((s) => (
              <Tilt3DCard key={s.step} maxTilt={8} className="card-3d-surface p-6 rounded-2xl text-center">
                <div className="orb-3d w-12 h-12 bg-gradient-to-br from-[#1E4475] to-[#10243E] text-amber-300 font-black text-lg rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-300/60">
                  {s.step}
                </div>
                <h3 className="text-base font-black text-[#17365D] mb-2">{s.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits & Commitment */}
      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 space-y-6">
          <h3 className="text-2xl font-black text-[#17365D]">Why Customers Prefer REGISTER HUB</h3>
          <div className="space-y-3">
            {keyBenefits.map((ben, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-orange-100 text-[#F28C28] flex items-center justify-center font-bold text-xs shrink-0">✓</div>
                <span className="text-sm font-semibold text-slate-700">{ben}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-200 space-y-6">
          <h3 className="text-2xl font-black text-[#17365D]">Our Promise to You</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            At <strong className="text-[#17365D]">REGISTER HUB</strong>, we never leave you confused with technical jargon. We explain what papers are needed, how long processing usually takes, and what to do after your GST number is issued so your business stays safe and compliant.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onOpenEnquiry("GST Services")}
              className="bg-[#F28C28] hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider"
            >
              Talk to Our GST Team
            </button>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] py-16 text-white text-center">
        <Hero3DBackdrop variant="subtle" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-4">
          <h2 className="text-3xl font-black text-3d-white">Need Help With GST Registration or Returns?</h2>
          <p className="text-amber-200 font-medium">Tell us about your business and we will guide you step by step.</p>
          <div className="pt-2">
            <button
              onClick={() => onOpenEnquiry("GST Services")}
              className="btn-3d-orange text-white font-black px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider"
            >
              Contact Us Now
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
