import { MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export default function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=Hello%20Register%20Hub,%20I%20would%20like%20to%20inquire%20about%20your%20business%20registration%20and%20tax%20services.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 bg-[#25D366] hover:bg-[#1ebe5b] text-white p-3.5 rounded-full shadow-[0_10px_25px_-5px_rgba(37,211,102,0.6)] flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 group border-2 border-white/80"
    >
      <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 fill-white" />
      <span className="hidden sm:inline-block max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[160px] transition-all duration-300 ease-in-out text-sm font-bold pl-0 group-hover:pl-2">
        Chat on WhatsApp
      </span>
    </a>
  );
}
