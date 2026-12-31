import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import EnquiryModal from './components/EnquiryModal';
import FestivalPosterPopup from './components/FestivalPosterPopup';
import ErrorBoundary from './components/ErrorBoundary';
import { FirebaseProvider } from './contexts/FirebaseContext';

import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import OurServices from './pages/OurServices';
import GstServices from './pages/GstServices';
import UdyamMsme from './pages/UdyamMsme';
import LabourLicence from './pages/LabourLicence';
import BusinessRegistration from './pages/BusinessRegistration';
import FssaiRegistration from './pages/FssaiRegistration';
import IncomeTax from './pages/IncomeTax';
import CaConsultancy from './pages/CaConsultancy';
import DocumentationServices from './pages/DocumentationServices';
import ContactUs from './pages/ContactUs';
import TrackApplication from './pages/TrackApplication';
import OwnerWishes from './pages/OwnerWishes';
import { PrivacyPolicy, TermsConditions, DisclaimerPage } from './pages/PrivacyPolicy';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleOpenEnquiry = (serviceName?: string) => {
    setSelectedService(serviceName);
    setEnquiryModalOpen(true);
  };

  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <BrowserRouter>
        <ScrollManager />
        <div className="min-h-screen flex flex-col bg-[#F5F7FA] overflow-x-clip">
          <Header onOpenEnquiry={handleOpenEnquiry} />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/about" element={<AboutUs onOpenEnquiry={() => handleOpenEnquiry()} />} />
              <Route path="/services" element={<OurServices onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/services/gst-services" element={<GstServices onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/services/udyam-msme-registration" element={<UdyamMsme onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/services/labour-licence" element={<LabourLicence onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/services/business-registration" element={<BusinessRegistration onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/services/fssai-registration" element={<FssaiRegistration onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/services/income-tax" element={<IncomeTax onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/services/ca-consultancy" element={<CaConsultancy onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/services/documentation" element={<DocumentationServices onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/track" element={<TrackApplication />} />
              <Route path="/wishes" element={<OwnerWishes onOpenEnquiry={handleOpenEnquiry} />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsConditions />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
            </Routes>
          </main>

          <Footer />
          <WhatsAppButton />
          <FestivalPosterPopup onOpenEnquiry={handleOpenEnquiry} />
          <EnquiryModal
            isOpen={enquiryModalOpen}
            onClose={() => setEnquiryModalOpen(false)}
            initialService={selectedService}
          />
        </div>
        </BrowserRouter>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
