import { FolderKanban, ArrowRight } from 'lucide-react';
import Hero3DBackdrop from '../components/Hero3DBackdrop';
import Tilt3DCard from '../components/Tilt3DCard';

interface DocProps {
  onOpenEnquiry: (serviceName?: string) => void;
}

export default function DocumentationServices({ onOpenEnquiry }: DocProps) {
  const list = [
    {
      title: "Net Worth Certificate Assistance",
      desc: "A simple summary of your assets (property, savings, investments) minus loans. Commonly requested for visas, bank loans, and tenders."
    },
    {
      title: "Turnover Certificate Assistance",
      desc: "An official summary of your business’s yearly total sales—needed when applying for tenders, loans, or large vendor contracts."
    },
    {
      title: "Balance Sheet Preparation",
      desc: "A yearly statement showing what your business owns and owes so banks, partners, and tax offices clearly see your financial strength."
    },
    {
      title: "Profit & Loss Statements",
      desc: "An easy-to-read report showing your total income, business expenses, and net profit over a year or quarter."
    },
    {
      title: "Project Reports for Loans",
      desc: "A clear business plan covering setup costs, expected income, and repayment capacity to help banks review your startup or expansion loan."
    },
    {
      title: "Data Entry Services",
      desc: "Accurate typing and organizing of invoices, bills, stock lists, and digital office records to save your team time."
    },
    {
      title: "Business Documentation",
      desc: "Drafting support for everyday business papers such as rental/office agreements, partnership notes, letters, and MOUs."
    },
    {
      title: "Financial Documentation",
      desc: "Complete loan-ready or visa-ready document files neatly arranged so nothing important is missing when you submit."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-20 text-center">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-4">
          <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
            Paperwork Made Simple
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-3d-white">DOCUMENTATION SERVICES</h1>
          <p className="text-slate-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Applying for a bank loan, visa, tender, or just organizing your business records? We prepare clean, easy-to-understand documents so you submit everything correctly the first time.
          </p>
        </div>
      </section>

      <section className="py-20 bg-grid-light-3d">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {list.map((item, idx) => (
            <Tilt3DCard key={idx} maxTilt={8} className="card-3d-surface p-6 rounded-3xl flex flex-col justify-between">
              <div className="space-y-3">
                <div className="orb-3d w-12 h-12 bg-gradient-to-br from-[#F28C28] to-[#EA580C] rounded-2xl flex items-center justify-center text-white border border-white/40">
                  <FolderKanban className="w-6 h-6" />
                </div>
                <h3 className="text-base font-black text-[#17365D]">{item.title}</h3>
                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
              <div className="pt-6 mt-4 border-t border-slate-100">
                <button
                  onClick={() => onOpenEnquiry(item.title)}
                  className="w-full btn-3d-navy text-white text-xs font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-1.5"
                >
                  <span>Ask About This Document</span>
                  <ArrowRight className="w-3.5 h-3.5 text-amber-300" />
                </button>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </section>
    </div>
  );
}
