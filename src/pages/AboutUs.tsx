import { COMPANY_INFO } from '../data/mockData';
import { Award, ShieldCheck, CheckCircle } from 'lucide-react';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import Tilt3DCard from '../components/Tilt3DCard';

interface AboutProps {
  onOpenEnquiry: () => void;
}

export default function AboutUs({ onOpenEnquiry }: AboutProps) {
  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-20 text-center">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-4">
          <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
            About {COMPANY_INFO.name}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-3d-white">Your Trusted Business Registration &amp; Tax Consultancy Partner</h1>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-[#17365D]">
            All Business Services Under One Roof
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            {COMPANY_INFO.name} provides a wide range of business registration, government application assistance, taxation consultancy, and documentation services. We help customers with registration applications, compliance documentation, business licensing, and professional consultancy coordination.
          </p>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Whether you are starting a new business or managing an existing enterprise, {COMPANY_INFO.name} is here to assist you with transparent pricing, expert guidance, and prompt execution.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <Tilt3DCard maxTilt={6} className="card-3d-surface p-6 rounded-2xl">
              <h3 className="font-black text-[#17365D] text-lg mb-1">Our Mission</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                To simplify business registration and taxation for entrepreneurs and small businesses through transparent and affordable professional services.
              </p>
            </Tilt3DCard>
            <Tilt3DCard maxTilt={6} className="card-3d-surface p-6 rounded-2xl">
              <h3 className="font-black text-[#17365D] text-lg mb-1">Our Vision</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                To be the most trusted and reliable business consultancy partner across India, fostering business growth and compliance.
              </p>
            </Tilt3DCard>
          </div>
        </div>

        <Tilt3DCard maxTilt={7} className="lg:col-span-5 card-3d-dark text-white p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-black text-amber-300 text-3d-white border-b border-white/20 pb-4">Who We Serve</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
              <span>Startups &amp; Entrepreneurs</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
              <span>Small &amp; Medium Enterprises (SMEs)</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
              <span>Traders, Manufacturers &amp; Retailers</span>
            </li>
            <li className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-amber-400 shrink-0" />
              <span>Salaried Individuals &amp; Professionals</span>
            </li>
          </ul>
          <button
            onClick={onOpenEnquiry}
            className="w-full btn-3d-orange text-white font-black py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Get In Touch
          </button>
        </Tilt3DCard>
      </section>
    </div>
  );
}
