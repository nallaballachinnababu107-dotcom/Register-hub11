import { CheckCircle, TrendingUp, ShieldCheck, Users } from 'lucide-react';
import { SERVICE_STEPS } from '../data/mockData';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import Tilt3DCard from '../components/Tilt3DCard';

interface CaProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export default function CaConsultancy({ onOpenEnquiry }: CaProps) {
  const services = [
    {
      title: "Audit & Assurance Coordination",
      desc: "Help organizing your books, bills, and bank statements so statutory or tax audits coordinated with a qualified CA finish smoothly."
    },
    {
      title: "Balance Sheet Preparation",
      desc: "A clear yearly snapshot showing what your business owns (assets) and what it owes (loans/dues)—needed for banks and taxes."
    },
    {
      title: "Profit & Loss Statements",
      desc: "Easy-to-read report of total sales, expenses, and actual profit made during the year."
    },
    {
      title: "Net Worth Certificate Assistance",
      desc: "Summary of personal or business property, savings, and loans—commonly asked for visas, bank loans, and tenders."
    },
    {
      title: "Turnover Certificate Assistance",
      desc: "Proof of your business’s yearly total sales, often required for government tenders and vendor registrations."
    },
    {
      title: "Project Reports for Bank Loans",
      desc: "Detailed business plan with expected costs, sales, and profits to support your bank loan or MUDRA application."
    },
    {
      title: "Financial Statements",
      desc: "Complete, neatly formatted yearly account packages ready for investors, banks, and tax filing."
    },
    {
      title: "Accounting & Bookkeeping Support",
      desc: "Regular tracking of income, expenses, and invoices so your business finances stay clear every month."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 lg:py-20">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
              Clear Accounts &amp; Financial Reports
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-3d-white">CA CONSULTANT SERVICES</h1>
            <p className="text-lg sm:text-xl font-bold text-amber-200">
              Clean Accounts, Loan Reports &amp; Certified Financial Statements.
            </p>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              Need a balance sheet for a bank loan, a net worth certificate for a visa, or yearly audit help? We organize your records clearly and coordinate certified work through qualified Chartered Accountants.
            </p>
            <button
              onClick={() => onOpenEnquiry("CA Consultant Services")}
              className="btn-3d-orange text-white font-black px-8 py-4 rounded-xl text-sm uppercase tracking-wider"
            >
              Ask About CA Support
            </button>
          </div>
          <div className="lg:col-span-5 flex justify-center">
            <Tilt3DCard maxTilt={9} className="card-3d-dark p-8 rounded-3xl space-y-4 max-w-sm w-full">
              <div className="flex items-center gap-3">
                <div className="orb-3d w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-300 to-[#F28C28] flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-[#10243E]" />
                </div>
                <h3 className="text-xl font-black text-white">When Do You Need This?</h3>
              </div>
              <ul className="text-xs sm:text-sm text-slate-200 space-y-2 leading-relaxed">
                <li>• Applying for a business or home loan</li>
                <li>• Submitting bids for government tenders</li>
                <li>• Applying for a student or travel visa</li>
                <li>• Preparing yearly audited accounts &amp; tax filings</li>
              </ul>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 card-3d-surface p-8 rounded-3xl space-y-6">
          <div>
            <h2 className="text-2xl font-black text-[#17365D]">
              Our Accounting &amp; CA Coordination Services
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Each report explained in simple terms so you know exactly what banks and authorities ask for.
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
            onClick={() => onOpenEnquiry("CA Consultant Services")}
            className="w-full btn-3d-navy text-white font-black py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Request Financial Support
          </button>
        </div>

        <div className="lg:col-span-5 card-3d-dark text-white p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 border-b border-white/20 pb-4">
            <TrendingUp className="w-7 h-7 text-amber-400 shrink-0" />
            <h2 className="text-2xl font-black">
              Professional Coordination
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            To keep everything transparent: REGISTER HUB helps collect, prepare, and organize your accounting files and documents. Regulated work—such as statutory audits and official CA-signed certificates—is performed and certified by appropriately qualified Chartered Accountants.
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-white/10 p-3.5 rounded-xl border border-white/10">
              <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <span className="text-xs sm:text-sm font-medium">Clear, accurate numbers ready for banks, tenders & taxes</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-black text-[#17365D]">How Our Process Works</h2>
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
          <h2 className="text-3xl font-black text-3d-white">Need Accounts or Financial Certificates?</h2>
          <p className="text-amber-200 font-medium">Tell us what the bank or office asked for and we will prepare it cleanly.</p>
          <button
            onClick={() => onOpenEnquiry("CA Consultant Services")}
            className="btn-3d-orange text-white font-black px-8 py-3.5 rounded-xl text-sm uppercase tracking-wider"
          >
            Contact Us Now
          </button>
        </div>
      </section>
    </div>
  );
}
