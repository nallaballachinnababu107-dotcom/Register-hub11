import { CheckCircle, Utensils, ShieldCheck, Users } from 'lucide-react';
import { SERVICE_STEPS } from '../data/mockData';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import Tilt3DCard from '../components/Tilt3DCard';

interface FssaiProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export default function FssaiRegistration({ onOpenEnquiry }: FssaiProps) {
  const services = [
    {
      title: "FSSAI Basic Registration",
      desc: "For small food businesses, home kitchens, petty retailers, and stalls with yearly sales up to ₹12 lakh."
    },
    {
      title: "FSSAI State Licence",
      desc: "For medium restaurants, bakeries, caterers, distributors, and food units operating within one state (generally yearly sales above ₹12 lakh)."
    },
    {
      title: "FSSAI Central Licence",
      desc: "For large food manufacturers, importers/exporters, e-commerce food sellers, or businesses operating across multiple states."
    },
    {
      title: "New Application Filing",
      desc: "We help pick the right licence category, organize your documents, and submit the online application accurately."
    },
    {
      title: "FSSAI Renewal",
      desc: "Renew your food licence on time before expiry so your shop, restaurant, or delivery listing stays active."
    },
    {
      title: "Licence Modification",
      desc: "Update your kitchen address, food product categories, or business name whenever your setup changes."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 lg:py-20">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
              Food Safety Licence Made Easy
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-3d-white">FSSAI REGISTRATION</h1>
            <p className="text-lg sm:text-xl font-bold text-amber-200">
              The Required Licence to Make, Pack, or Sell Food.
            </p>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Every food business in India needs a 14-digit FSSAI number—also called a Food Licence. It shows customers that you follow food safety standards and is required to list your food business on apps like Swiggy and Zomato.
            </p>
            <button
              onClick={() => onOpenEnquiry("FSSAI Registration")}
              className="btn-3d-orange text-white font-black px-8 py-4 rounded-xl text-sm uppercase tracking-wider"
            >
              Get FSSAI Licence Help
            </button>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <Tilt3DCard maxTilt={9} className="card-3d-dark p-8 rounded-3xl space-y-4 max-w-sm w-full">
              <div className="flex items-center gap-3">
                <div className="orb-3d w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-[#F28C28] flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-[#10243E]" />
                </div>
                <h3 className="text-xl font-black text-white">Who Needs FSSAI?</h3>
              </div>
              <ul className="text-xs sm:text-sm text-slate-200 space-y-2 leading-relaxed">
                <li>• Restaurants, cafés, hotels &amp; tiffin centres</li>
                <li>• Cloud kitchens &amp; home-based bakers</li>
                <li>• Grocery shops, supermarkets &amp; dairy units</li>
                <li>• Food packers, wholesalers &amp; manufacturers</li>
              </ul>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 card-3d-surface p-8 rounded-3xl space-y-6">
          <div>
            <h2 className="text-2xl font-black text-[#17365D]">
              Types of FSSAI Licences &amp; Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Which one you need depends on your food business size, activity, and annual turnover.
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
            onClick={() => onOpenEnquiry("FSSAI Registration")}
            className="w-full btn-3d-navy text-white font-black py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Apply Now
          </button>
        </div>

        <div className="lg:col-span-5 card-3d-dark text-white p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 border-b border-white/20 pb-4">
            <Utensils className="w-7 h-7 text-amber-400 shrink-0" />
            <h2 className="text-2xl font-black">
              Why Food Businesses Need It
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            Having your FSSAI number builds customer confidence in your hygiene and quality, helps avoid legal trouble during inspections, and allows you to partner with food delivery apps and supermarkets.
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-medium">Approval and timelines are always decided by the Food Safety department after verifying your application.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black text-[#17365D]">How Our FSSAI Service Works</h2>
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

      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] py-16 text-white text-center">
        <Hero3DBackdrop variant="subtle" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-4">
          <h2 className="text-3xl font-black text-3d-white">Starting or Growing a Food Business?</h2>
          <p className="text-amber-200 font-medium">We help you choose the right FSSAI category and apply cleanly.</p>
          <button
            onClick={() => onOpenEnquiry("FSSAI Registration")}
            className="btn-3d-orange text-white font-black px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Contact Us Now
          </button>
        </div>
      </section>
    </div>
  );
}
