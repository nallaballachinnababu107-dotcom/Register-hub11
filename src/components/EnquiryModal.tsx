import React, { useState } from 'react';
import { X, CheckCircle2, Phone, Mail, Building, User, FileText, MessageSquare, Send } from 'lucide-react';
import { collection, addDoc, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { COMPANY_INFO, SERVICES_LIST } from '../data/mockData';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function EnquiryModal({ isOpen, onClose, initialService }: EnquiryModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [serviceCategory, setServiceCategory] = useState(initialService || 'GST Services');
  const [selectedService, setSelectedService] = useState('New Registration');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(true);

  const [loading, setLoading] = useState(false);
  const [successRef, setSuccessRef] = useState<string | null>(null);
  const [emailDelivered, setEmailDelivered] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate mobile
    if (!/^[6-9]\d{9}$/.test(mobileNumber.trim())) {
      setError("Please enter a valid 10-digit Indian mobile number starting with 6-9.");
      return;
    }

    if (!customerName.trim() || !email.trim()) {
      setError("Please fill in all required fields (Name, Email, Mobile).");
      return;
    }

    if (!consent) {
      setError("Please agree to receive communication regarding your enquiry.");
      return;
    }

    setLoading(true);
    try {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const refNumber = `RH-${new Date().getFullYear()}-${randomNum}`;

      // Save to Firestore
      const enquiryPayload = {
        referenceNumber: refNumber,
        customerName: customerName.trim().slice(0, 120),
        mobileNumber: mobileNumber.trim(),
        email: email.trim().slice(0, 160),
        serviceCategory: serviceCategory.slice(0, 120),
        selectedService: selectedService.slice(0, 160),
        businessName: (businessName.trim() || 'N/A').slice(0, 160),
        city: (city.trim() || 'Hyderabad').slice(0, 80),
        message: (message.trim() || 'No message provided').slice(0, 1000),
        status: 'New' as const,
      };

      const serviceName = `${serviceCategory} - ${selectedService}`.slice(0, 200);

      try {
        await addDoc(collection(db, 'enquiries'), {
          ...enquiryPayload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'enquiries');
      }

      try {
        await addDoc(collection(db, 'applications'), {
          applicationId: refNumber,
          customerName: enquiryPayload.customerName,
          mobileNumber: enquiryPayload.mobileNumber,
          email: enquiryPayload.email,
          serviceName,
          status: 'Enquiry Received',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'applications');
      }

      try {
        await setDoc(doc(db, 'application_status', refNumber), {
          applicationId: refNumber,
          serviceName,
          status: 'Enquiry Received',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `application_status/${refNumber}`);
      }

      // Send email notification with entire enquiry + tracking details to incometaxserviceshyd@gmail.com
      let sentViaServer = false;
      try {
        const resp = await fetch('/api/enquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...enquiryPayload,
            applicationStatus: 'Enquiry Received',
            source: 'Enquiry Popup Modal',
            createdAt: new Date().toISOString(),
          }),
        });
        if (resp.ok) {
          const data = (await resp.json()) as { emailSent?: boolean };
          sentViaServer = Boolean(data.emailSent);
        }
      } catch (emailErr) {
        console.error('Email notification dispatch error:', emailErr);
      }

      setEmailDelivered(sentViaServer);
      setSuccessRef(refNumber);
    } catch (err: unknown) {
      console.error('Error submitting enquiry:', err);
      setError('Could not save your enquiry right now. Please try again or contact us on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setCustomerName('');
    setMobileNumber('');
    setEmail('');
    setBusinessName('');
    setMessage('');
    setSuccessRef(null);
    setEmailDelivered(null);
    setError(null);
    onClose();
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Register Hub, I have submitted an enquiry.\nRef ID: ${successRef || 'RH-2026'}\nName: ${customerName}\nMobile: ${mobileNumber}\nEmail: ${email}\nService: ${serviceCategory} - ${selectedService}\nBusiness: ${businessName || 'N/A'}\nCity: ${city}\nMessage: ${message || 'N/A'}`
  );
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${whatsappMessage}`;
  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `[Register Hub] New Enquiry ${successRef || ''} - ${customerName}`
  )}&body=${encodeURIComponent(
    `Reference / Tracking ID: ${successRef || ''}\nCustomer Name: ${customerName}\nMobile: ${mobileNumber}\nEmail: ${email}\nService Category: ${serviceCategory}\nSelected Service: ${selectedService}\nBusiness Name: ${businessName || 'N/A'}\nCity: ${city}\nStatus: Enquiry Received\nMessage: ${message || 'No message provided'}`
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#17365D] text-white px-6 py-4 flex items-center justify-between relative">
          <div>
            <h2 className="text-lg sm:text-xl font-black">Get Professional Assistance</h2>
            <p className="text-xs text-amber-300 font-medium">All Business Services Under One Roof</p>
          </div>
          <button 
            onClick={resetForm}
            className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {successRef ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#17365D]">Enquiry Submitted Successfully!</h3>
              <p className="text-sm text-slate-600">
                Thank you for reaching out to <span className="font-bold text-[#17365D]">REGISTER HUB</span>. Your reference number is:
              </p>
              <div className="bg-amber-50 border-2 border-amber-300 text-amber-900 font-black text-xl py-2 px-4 rounded-xl inline-block tracking-wider">
                {successRef}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                {emailDelivered
                  ? `Your complete enquiry and tracking details were emailed to ${COMPANY_INFO.email}.`
                  : `Your enquiry and tracking ID are saved in Register Hub. You can also tap below to email or WhatsApp your full details directly to ${COMPANY_INFO.email}.`}
              </p>
              <div className="pt-2 flex flex-col gap-2.5 justify-center">
                <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg"
                  >
                    <MessageSquare className="w-4 h-4 fill-white" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <a
                    href={mailtoUrl}
                    className="flex-1 bg-[#17365D] hover:bg-[#10243E] text-white font-bold px-4 py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Mail className="w-4 h-4 text-amber-300" />
                    <span>Email Full Details</span>
                  </a>
                </div>
                <button
                  onClick={resetForm}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold px-5 py-2.5 rounded-xl text-sm"
                >
                  Close &amp; Return
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-3 text-xs rounded">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-[#F28C28]" /> Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#17365D] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#F28C28]" /> Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit mobile (e.g. 8125035352)"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#17365D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-[#F28C28]" /> Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@example.com"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#17365D] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-[#F28C28]" /> Service Category
                  </label>
                  <select
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#17365D] focus:outline-none bg-white"
                  >
                    {SERVICES_LIST.map((srv) => (
                      <option key={srv.id} value={srv.title}>{srv.title}</option>
                    ))}
                    <option value="Other Service">Other Business / Tax Service</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1 flex items-center gap-1">
                    <Building className="w-3.5 h-3.5 text-[#F28C28]" /> Business Name
                  </label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Optional (if started)"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#17365D] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    City / Location
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Hyderabad"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#17365D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Message / Requirements
                </label>
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your registration or taxation requirements..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#17365D] focus:outline-none resize-none"
                ></textarea>
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="consent"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded text-[#17365D] focus:ring-[#17365D]"
                />
                <label htmlFor="consent" className="text-xs text-slate-600 leading-tight">
                  I authorize REGISTER HUB to contact me via phone, email, and WhatsApp regarding business registration and tax services.
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#17365D] to-[#10243E] hover:from-[#10243E] hover:to-[#091524] text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
              >
                {loading ? (
                  <span>Processing Enquiry...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#F28C28]" />
                    <span>Submit Enquiry Now</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
