import { CheckCircle, Briefcase, ShieldCheck, Users } from 'lucide-react';
import { SERVICE_STEPS } from '../data/mockData';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import Tilt3DCard from '../components/Tilt3DCard';

interface BusinessRegistrationProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export default function BusinessRegistration({ onOpenEnquiry }: BusinessRegistrationProps) {
  const services = [
    {
      title: "Sole Proprietorship Setup",
      desc: "Best for one owner starting a shop, service, or small business. Lowest paperwork and easiest to manage."
    },
    {
      title: "Partnership Firm Registration",
      desc: "Best when two or more people (friends or family) want to run a business together with a clear written agreement."
    },
    {
      title: "LLP (Limited Liability Partnership)",
      desc: "Good for partners who want to keep personal assets separate from business risks, with simpler rules than a Pvt Ltd company."
    },
    {
      title: "Private Limited Company (Pvt Ltd)",
      desc: "Best for growing startups planning to raise funds, build a strong brand, or add shareholders easily."
    },
    {
      title: "One Person Company (OPC)",
      desc: "Gives a single founder the benefits and legal identity of a registered company without needing a second partner."
    },
    {
      title: "Digital Signature Certificate (DSC)",
      desc: "A secure electronic signature used to sign and submit company, LLP, tender, and tax documents online."
    }
  ];

  const benefits = [
    { title: "Official Legal Identity", desc: "Your business gets recognized separately so you can sign contracts and issue bills in your brand name." },
    { title: "Stronger Customer Trust", desc: "Clients, vendors, and corporate buyers prefer working with a properly registered business." },
    { title: "Business Bank Account", desc: "Makes opening a current account in your company or firm name much simpler." },
    { title: "Easier Loan & Funding Access", desc: "Registered entities can apply more easily for bank loans, schemes, or investors (subject to eligibility)." },
    { title: "Clear Ownership Rules", desc: "Avoids future confusion between partners or co-founders about profits and responsibilities." },
    { title: "Guidance From Day One", desc: "We explain which option fits your budget and future plans before you spend on registration." }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 lg:py-20">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
              Company &amp; Firm Setup Made Simple
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-3d-white">BUSINESS REGISTRATION</h1>
            <p className="text-lg sm:text-xl font-bold text-amber-200">
              Start, Register &amp; Grow With the Right Structure.
            </p>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Confused between Proprietorship, Partnership, LLP, OPC, or Private Limited? Don’t worry! Tell us about your business idea and budget—we explain the differences in plain English and handle the registration smoothly.
            </p>
            <button
              onClick={() => onOpenEnquiry("Business Registration")}
              className="btn-3d-orange text-white font-black px-8 py-4 rounded-xl text-sm uppercase tracking-wider"
            >
              Get Free Structure Guidance
            </button>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <Tilt3DCard maxTilt={9} className="card-3d-dark p-8 rounded-3xl space-y-4 max-w-sm w-full">
              <div className="flex items-center gap-3">
                <div className="orb-3d w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-[#F28C28] flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-[#10243E]" />
                </div>
                <h3 className="text-xl font-black text-white">Quick Comparison</h3>
              </div>
              <ul className="text-xs sm:text-sm text-slate-200 space-y-2 leading-relaxed">
                <li>• <strong>Solo &amp; simple:</strong> Proprietorship or OPC</li>
                <li>• <strong>2+ partners:</strong> Partnership Firm or LLP</li>
                <li>• <strong>Scaling &amp; investors:</strong> Private Limited Company</li>
                <li>• <strong>Online signing:</strong> Digital Signature (DSC)</li>
              </ul>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 card-3d-surface p-8 rounded-3xl space-y-6">
          <div>
            <h2 className="text-2xl font-black text-[#17365D]">
              Types of Business Registrations We Offer
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Each option explained simply so you can choose what matches your goals.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {services.map((srv, idx) => (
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
            onClick={() => onOpenEnquiry("Business Registration")}
            className="w-full btn-3d-navy text-white font-black py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Start My Registration
          </button>
        </div>

        <div className="lg:col-span-5 card-3d-dark text-white p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 border-b border-white/20 pb-4">
            <Briefcase className="w-7 h-7 text-amber-400 shrink-0" />
            <h2 className="text-2xl font-black">
              Why Choosing Right Matters
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            Picking the right business type saves you money and headache later. A small local shop usually doesn’t need heavy company paperwork, while a growing tech startup benefits from a Private Limited structure.
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-medium">We explain costs, ongoing yearly filings, and pros/cons before you decide.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits grid */}
      <section className="bg-white py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F28C28] bg-orange-100 px-3 py-1 rounded-full">
              Advantages
            </span>
            <h2 className="text-3xl font-black text-[#17365D]">Benefits of Registering Your Business</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, idx) => (
              <div key={idx} className="bg-[#F5F7FA] p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#F28C28] flex items-center justify-center font-bold shrink-0">✓</div>
                <div>
                  <h3 className="text-sm font-bold text-[#17365D]">{b.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-14 space-y-3">
          <h2 className="text-3xl font-black text-[#17365D]">How Our Business Registration Works</h2>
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
      </section>

      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] py-16 text-white text-center">
        <Hero3DBackdrop variant="subtle" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-4">
          <h2 className="text-3xl font-black text-3d-white">Ready to Launch Your Business?</h2>
          <p className="text-amber-200 font-medium">Share your idea and we will help you register it the right way.</p>
          <button
            onClick={() => onOpenEnquiry("Business Registration")}
            className="btn-3d-orange text-white font-black px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Contact Us Now
          </button>
        </div>
      </section>
    </div>
  );
}
