import { CheckCircle, Building2, ShieldCheck, Users } from 'lucide-react';
import { SERVICE_STEPS } from '../data/mockData';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import Tilt3DCard from '../components/Tilt3DCard';

interface UdyamMsmeProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export default function UdyamMsme({ onOpenEnquiry }: UdyamMsmeProps) {
  const udyamServices = [
    {
      title: "New Udyam Registration",
      desc: "Get your official Udyam certificate number recognizing your business as a Micro, Small, or Medium Enterprise."
    },
    {
      title: "MSME Registration Guidance",
      desc: "Not sure which business activity code or category fits you? We select the right details so there are no mistakes."
    },
    {
      title: "Udyam Certificate Download",
      desc: "Lost your old certificate or need a fresh copy for a bank loan or tender? We help you download it easily."
    },
    {
      title: "Business Details Update",
      desc: "Update your shop name, address, bank account number, mobile number, or added business activities anytime."
    },
    {
      title: "Investment & Turnover Update",
      desc: "Keep your enterprise size (Micro, Small, or Medium) accurate as your business grows."
    }
  ];

  const udyamBenefits = [
    { title: "Easier Business Loans", desc: "Banks often give better priority and government-backed loan options to Udyam-registered businesses (subject to eligibility)." },
    { title: "Government Schemes & Subsidies", desc: "Become eligible to apply for central and state subsidies, grants, and support schemes." },
    { title: "Protection Against Late Payments", desc: "Legal support is available to help registered small businesses recover delayed payments from buyers, where applicable." },
    { title: "Government Tender Support", desc: "Many government tenders offer special preferences or fee relaxations to MSME certificate holders." },
    { title: "Current Bank Account Proof", desc: "Helpful supporting document when opening a business bank account." },
    { title: "Stronger Business Identity", desc: "Gives small shops, startups, and freelancers official government recognition." }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 lg:py-20">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
              Official Small Business Certificate
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-3d-white">UDYAM / MSME REGISTRATION</h1>
            <p className="text-lg sm:text-xl font-bold text-amber-200">
              Official Recognition to Help Your Small Business Grow.
            </p>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Udyam Registration is the Government of India’s official ID for small and micro businesses. It is like an Aadhaar card for your business—helping you apply for loans, subsidies, tenders, and stronger payment protection.
            </p>
            <button
              onClick={() => onOpenEnquiry("Udyam / MSME Registration")}
              className="btn-3d-orange text-white font-black px-8 py-4 rounded-xl text-sm uppercase tracking-wider"
            >
              Get Udyam Registration Help
            </button>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <Tilt3DCard maxTilt={9} className="card-3d-dark p-8 rounded-3xl space-y-4 max-w-sm w-full">
              <div className="flex items-center gap-3">
                <div className="orb-3d w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-[#F28C28] flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-[#10243E]" />
                </div>
                <h3 className="text-xl font-black text-white">Who Can Apply?</h3>
              </div>
              <ul className="text-xs sm:text-sm text-slate-200 space-y-2 leading-relaxed">
                <li>• Retail shops, wholesalers &amp; distributors</li>
                <li>• Small factories, workshops &amp; manufacturers</li>
                <li>• Service providers, agencies &amp; freelancers</li>
                <li>• New startups &amp; home-based businesses</li>
              </ul>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 card-3d-surface p-8 rounded-3xl space-y-6">
          <div>
            <h2 className="text-2xl font-black text-[#17365D]">
              Our Udyam / MSME Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              We take care of the correct activity codes, forms, and updates for you.
            </p>
          </div>
          <div className="space-y-3">
            {udyamServices.map((srv, idx) => (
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
            onClick={() => onOpenEnquiry("Udyam / MSME Registration")}
            className="w-full btn-3d-navy text-white font-black py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Apply Now
          </button>
        </div>

        <div className="lg:col-span-5 card-3d-dark text-white p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 border-b border-white/20 pb-4">
            <Building2 className="w-7 h-7 text-amber-400 shrink-0" />
            <h2 className="text-2xl font-black">
              In Simple Words
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            Earlier, small business registration was called Udyog Aadhaar or SSI. Today it is called <strong className="text-amber-300">Udyam Registration</strong>. It gives your business a lifetime certificate (no yearly renewal required for most details) that confirms you are a registered MSME.
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-medium">Simple online process using Aadhaar & PAN details</span>
            </div>
            <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-medium">Useful for bank loans, subsidies & tender applications</span>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits grid */}
      <section className="bg-white py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F28C28] bg-orange-100 px-3 py-1 rounded-full">
              How It Helps You
            </span>
            <h2 className="text-3xl font-black text-[#17365D]">Benefits of Udyam Registration</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {udyamBenefits.map((b, idx) => (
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
          <h2 className="text-3xl font-black text-[#17365D]">How We Get Your Udyam Certificate</h2>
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
          <h2 className="text-3xl font-black text-3d-white">Get Your Udyam / MSME Certificate Today!</h2>
          <p className="text-amber-200 font-medium">Simple paperwork. Clear guidance from start to finish.</p>
          <button
            onClick={() => onOpenEnquiry("Udyam / MSME Registration")}
            className="btn-3d-orange text-white font-black px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Contact Us Now
          </button>
        </div>
      </section>
    </div>
  );
}
