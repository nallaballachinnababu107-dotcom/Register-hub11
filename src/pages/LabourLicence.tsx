import { CheckCircle, ShieldCheck, Users } from 'lucide-react';
import { SERVICE_STEPS } from '../data/mockData';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import Tilt3DCard from '../components/Tilt3DCard';

interface LabourLicenceProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export default function LabourLicence({ onOpenEnquiry }: LabourLicenceProps) {
  const services = [
    {
      title: "Shop & Establishment Registration",
      desc: "Official registration for your retail shop, office, salon, clinic, restaurant, or commercial workspace with the State Labour Department."
    },
    {
      title: "Labour Licence Registration",
      desc: "Assistance for businesses and contractors who engage workers and need a licence under applicable labour laws."
    },
    {
      title: "Licence Renewal Support",
      desc: "Keep your licence valid without gaps by renewing it before the due date to avoid late fees."
    },
    {
      title: "Amendments & Detail Updates",
      desc: "Changed your shop name, address, owner details, or employee count? We update your certificate accurately."
    },
    {
      title: "Compliance Guidance",
      desc: "Plain-language advice on basic records, working hours, and rules that apply to your type of establishment."
    }
  ];

  const benefits = [
    { title: "Follow Local Laws Safely", desc: "Operate your shop or office smoothly with the proper state registration in place." },
    { title: "Avoid Fines & Penalties", desc: "Reduce the risk of inspections turning into fines due to missing or expired paperwork." },
    { title: "Helps Open Bank Accounts", desc: "Many banks accept a Shop & Establishment certificate as proof that your business exists." },
    { title: "Build Customer & Staff Trust", desc: "Shows customers and employees that you run a genuine, properly registered workplace." },
    { title: "Clear Workplace Rules", desc: "Encourages fair, organized employee records, leaves, and working hours." },
    { title: "Smooth Business Expansion", desc: "Makes it easier when applying for loans, trade licences, or other approvals." }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 lg:py-20">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
              Shop &amp; Workplace Registration
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-3d-white">LABOUR LICENCE SERVICES</h1>
            <p className="text-lg sm:text-xl font-bold text-amber-200">
              Run Your Shop or Office Legally &amp; Stress-Free.
            </p>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Opening a shop, office, hotel, or employing staff? Depending on your state rules, business type, and number of workers, you may need a Shop &amp; Establishment certificate or Labour Licence. We check what applies to you and handle the paperwork simply.
            </p>
            <button
              onClick={() => onOpenEnquiry("Labour Licence Services")}
              className="btn-3d-orange text-white font-black px-8 py-4 rounded-xl text-sm uppercase tracking-wider"
            >
              Get Labour Licence Help
            </button>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <Tilt3DCard maxTilt={9} className="card-3d-dark p-8 rounded-3xl space-y-4 max-w-sm w-full">
              <div className="flex items-center gap-3">
                <div className="orb-3d w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-[#F28C28] flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-[#10243E]" />
                </div>
                <h3 className="text-xl font-black text-white">Who Commonly Needs It?</h3>
              </div>
              <ul className="text-xs sm:text-sm text-slate-200 space-y-2 leading-relaxed">
                <li>• Retail shops, showrooms &amp; supermarkets</li>
                <li>• Offices, IT firms &amp; consultancy spaces</li>
                <li>• Restaurants, hotels, salons &amp; clinics</li>
                <li>• Labour contractors &amp; units with workers</li>
              </ul>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 card-3d-surface p-8 rounded-3xl space-y-6">
          <div>
            <h2 className="text-2xl font-black text-[#17365D]">
              Our Labour Licence Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Clear help for new registrations, renewals, and updates to your existing licence.
            </p>
          </div>
          <div className="space-y-3">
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
            onClick={() => onOpenEnquiry("Labour Licence Services")}
            className="w-full btn-3d-navy text-white font-black py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Apply Now
          </button>
        </div>

        <div className="lg:col-span-5 card-3d-dark text-white p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 border-b border-white/20 pb-4">
            <ShieldCheck className="w-7 h-7 text-amber-400 shrink-0" />
            <h2 className="text-2xl font-black">
              What Is It & Does It Apply to Me?
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            A <strong className="text-amber-300">Shop & Establishment Registration</strong> records your business place with the state Labour Department. A separate <strong className="text-amber-300">Labour Licence</strong> may also apply to certain contractors or workplaces based on worker count and activity.
          </p>
          <p className="text-xs sm:text-sm text-amber-100 bg-black/20 p-4 rounded-xl leading-relaxed border border-white/10">
            Important note: Every business does not have identical licence requirements. Exact applicability depends on the relevant law, your state/jurisdiction, nature of business, and number of employees. We check this clearly with you first.
          </p>
        </div>
      </section>

      {/* Benefits grid */}
      <section className="bg-white py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F28C28] bg-orange-100 px-3 py-1 rounded-full">
              Advantages
            </span>
            <h2 className="text-3xl font-black text-[#17365D]">Why Keep Your Workplace Registered</h2>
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
          <h2 className="text-3xl font-black text-[#17365D]">How Our Labour Licence Service Works</h2>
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
          <h2 className="text-3xl font-black text-3d-white">Get Labour Licence Guidance Today!</h2>
          <p className="text-amber-200 font-medium">Tell us about your shop or team and we will guide you on the right registration.</p>
          <button
            onClick={() => onOpenEnquiry("Labour Licence Services")}
            className="btn-3d-orange text-white font-black px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Contact Us Now
          </button>
        </div>
      </section>
    </div>
  );
}
