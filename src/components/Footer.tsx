import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Youtube, Linkedin, ShieldAlert } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-gradient-to-b from-[#10243E] to-[#0A182B] text-slate-300 pt-14 sm:pt-16 pb-8 border-t-4 border-[#F28C28]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

        {/* Col 1: Brand & Bio */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-3 group w-fit">
            {!logoError ? (
              <img
                src="/assets/aistudio/LOGO-FINAL_-234_5f725db2.png"
                alt="Register Hub Logo"
                className="w-12 h-12 object-contain rounded-xl bg-white p-1 shadow-md"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F28C28] to-[#D97706] text-white font-black text-lg flex items-center justify-center shadow-md border border-white/30">
                RH
              </div>
            )}
            <div>
              <div className="flex items-center gap-1 leading-none">
                <span className="text-xl font-extrabold text-white">REGISTER</span>
                <span className="text-xl font-extrabold text-[#F28C28]">HUB</span>
              </div>
              <span className="block mt-1 text-[10px] font-bold text-amber-300 uppercase tracking-widest">
                All Business Services Under One Roof
              </span>
            </div>
          </Link>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Your trusted destination for GST registration, business registration, tax consultancy, licensing, and financial documentation—explained simply and handled cleanly.
          </p>
          <div className="pt-1 flex items-center gap-2.5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 bg-white/10 hover:bg-[#F28C28] rounded-full flex items-center justify-center text-white transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="w-9 h-9 bg-white/10 hover:bg-[#F28C28] rounded-full flex items-center justify-center text-white transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 bg-white/10 hover:bg-[#F28C28] rounded-full flex items-center justify-center text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h3 className="text-white font-bold text-sm sm:text-base mb-4 border-l-4 border-[#F28C28] pl-3 uppercase tracking-wider">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> About Us
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> Our Services
              </Link>
            </li>
            <li>
              <Link to="/services/gst-services" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> GST Services
              </Link>
            </li>
            <li>
              <Link to="/services/business-registration" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> Business Registration
              </Link>
            </li>
            <li>
              <Link to="/track" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> Track Application Status
              </Link>
            </li>
            <li>
              <Link to="/wishes" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> Festival Wishes &amp; Upload
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Legal Links */}
        <div>
          <h3 className="text-white font-bold text-sm sm:text-base mb-4 border-l-4 border-[#F28C28] pl-3 uppercase tracking-wider">
            Legal & Compliance
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/privacy-policy" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> Terms & Conditions
              </Link>
            </li>
            <li>
              <Link to="/disclaimer" className="hover:text-[#F28C28] transition-colors flex items-center gap-1.5">
                <span className="text-[#F28C28]">›</span> Disclaimer
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 4: Contact Details */}
        <div>
          <h3 className="text-white font-bold text-sm sm:text-base mb-4 border-l-4 border-[#F28C28] pl-3 uppercase tracking-wider">
            Contact Us
          </h3>
          <ul className="space-y-3.5 text-sm">
            <li>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="flex items-start gap-2.5 hover:text-amber-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F28C28] mt-1 shrink-0" />
                <span className="font-semibold text-white">{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-start gap-2.5 hover:text-amber-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#F28C28] mt-1 shrink-0" />
                <span className="break-all">{COMPANY_INFO.email}</span>
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#F28C28] mt-1 shrink-0" />
              <span>{COMPANY_INFO.location}</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom Legal & Disclaimer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <p className="font-medium text-slate-300">© 2026 REGISTER HUB. All Rights Reserved.</p>
        <div className="flex items-center gap-2 text-center md:text-right max-w-2xl">
          <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 hidden sm:block" />
          <p className="leading-relaxed">
            Disclaimer: REGISTER HUB is a private business service provider and is not a government department. Government approvals and certificate issuance are subject to the relevant authorities and applicable rules.
          </p>
        </div>
      </div>
    </footer>
  );
}
