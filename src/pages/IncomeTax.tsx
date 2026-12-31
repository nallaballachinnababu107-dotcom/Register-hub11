import { CheckCircle, Calculator, ShieldCheck, Users } from 'lucide-react';
import { SERVICE_STEPS } from '../data/mockData';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import Tilt3DCard from '../components/Tilt3DCard';

interface IncomeTaxProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export default function IncomeTax({ onOpenEnquiry }: IncomeTaxProps) {
  const services = [
    {
      title: "Personal Income Tax Return (ITR)",
      desc: "Yearly tax return filing for individuals with salary, rent, bank interest, or investment income."
    },
    {
      title: "Business & Freelancer ITR",
      desc: "Prepare income and expense summaries and file accurate returns for shops, traders, professionals, and companies."
    },
    {
      title: "Salaried Employee Filing",
      desc: "Easy Form-16 review so you claim eligible deductions and receive any due tax refund smoothly."
    },
    {
      title: "TDS Filing & Support",
      desc: "Help for businesses that deduct tax from salaries, rent, or contractor payments and need to deposit and report it on time."
    },
    {
      title: "PAN & TAN Card Services",
      desc: "Apply for a new PAN or TAN number, or fix name, spelling, or address mistakes on existing cards."
    },
    {
      title: "Tax Calculation & Planning",
      desc: "Clear estimate of how much tax you owe and legal ways to reduce your tax burden before the financial year ends."
    },
    {
      title: "Income Tax Notice Assistance",
      desc: "Got an email or notice from the tax department? We explain the reason simply and help prepare the proper response."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 lg:py-20">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
              Easy Tax Filing &amp; Advice
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-3d-white">INCOME TAX SERVICES</h1>
            <p className="text-lg sm:text-xl font-bold text-amber-200">
              Accurate ITR Filing, Tax Savings &amp; Notice Help—Explained Simply.
            </p>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Filing your Income Tax Return (ITR) once a year isn’t just about following the law—it is also required when you apply for home loans, business loans, or foreign visas. We review your numbers carefully and file cleanly so you stay worry-free.
            </p>
            <button
              onClick={() => onOpenEnquiry("Income Tax Services")}
              className="btn-3d-orange text-white font-black px-8 py-4 rounded-xl text-sm uppercase tracking-wider"
            >
              Talk to a Tax Expert
            </button>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <Tilt3DCard maxTilt={9} className="card-3d-dark p-8 rounded-3xl space-y-4 max-w-sm w-full">
              <div className="flex items-center gap-3">
                <div className="orb-3d w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-[#F28C28] flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-[#10243E]" />
                </div>
                <h3 className="text-xl font-black text-white">Who Should File ITR?</h3>
              </div>
              <ul className="text-xs sm:text-sm text-slate-200 space-y-2 leading-relaxed">
                <li>• Salaried employees (with Form-16 or tax refund due)</li>
                <li>• Shop owners, traders &amp; business owners</li>
                <li>• Freelancers, doctors &amp; self-employed professionals</li>
                <li>• Anyone planning to apply for a loan or visa</li>
              </ul>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 card-3d-surface p-8 rounded-3xl space-y-6">
          <div>
            <h2 className="text-2xl font-black text-[#17365D]">
              Our Income Tax Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Every filing checked carefully before submission to avoid mistakes or notices.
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
            onClick={() => onOpenEnquiry("Income Tax Services")}
            className="w-full btn-3d-navy text-white font-black py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            File My Return Now
          </button>
        </div>

        <div className="lg:col-span-5 card-3d-dark text-white p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 border-b border-white/20 pb-4">
            <Calculator className="w-7 h-7 text-amber-400 shrink-0" />
            <h2 className="text-2xl font-black">
              Why Get Help Filing?
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            Small mistakes—like picking the wrong ITR form, missing bank interest, or skipping deductions—can cause delayed refunds, penalties, or unwanted tax notices. We double-check your details and explain your tax summary clearly before filing.
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-medium">Keep clean 3-year ITR proof ready for bank loans & visas</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black text-[#17365D]">How Our Tax Service Works</h2>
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
          <h2 className="text-3xl font-black text-3d-white">File Your Income Tax Return Without Confusion!</h2>
          <p className="text-amber-200 font-medium">Share your Form-16 or business details and we will handle the rest.</p>
          <button
            onClick={() => onOpenEnquiry("Income Tax Services")}
            className="btn-3d-orange text-white font-black px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Contact Us Now
          </button>
        </div>
      </section>
    </div>
  );
}
