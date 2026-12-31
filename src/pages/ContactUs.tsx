import { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { collection, addDoc, doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { COMPANY_INFO, SERVICES_LIST } from '../data/mockData';
import Hero3DBackdrop from '../components/Hero3DBackdrop';

export default function ContactUs() {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [serviceCategory, setServiceCategory] = useState('GST Services');
  const [selectedService, setSelectedService] = useState('New Registration');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(true);

  const [loading, setLoading] = useState(false);
  const [successRef, setSuccessRef] = useState<string | null>(null);
  const [emailDelivered, setEmailDelivered] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!/^[6-9]\d{9}$/.test(mobileNumber.trim())) {
      setError("Please enter a valid 10-digit Indian mobile number starting with 6-9.");
      return;
    }

    setLoading(true);
    try {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const refNumber = `RH-${new Date().getFullYear()}-${randomNum}`;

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

      let sentViaServer = false;
      try {
        const resp = await fetch('/api/enquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...enquiryPayload,
            applicationStatus: 'Enquiry Received',
            source: 'Contact Us Page',
            createdAt: new Date().toISOString(),
          }),
        });
        if (resp.ok) {
          const data = (await resp.json()) as { emailSent?: boolean };
          sentViaServer = Boolean(data.emailSent);
        }
      } catch (err) {
        console.error('Email notification error:', err);
      }

      setEmailDelivered(sentViaServer);
      setSuccessRef(refNumber);
    } catch (err) {
      console.error(err);
      setError('Could not save your enquiry right now. Please try again or reach us on WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    `Hello Register Hub,\nRef ID: ${successRef}\nName: ${customerName}\nMobile: ${mobileNumber}\nEmail: ${email}\nService: ${serviceCategory} - ${selectedService}\nBusiness: ${businessName || 'N/A'}\nCity: ${city}\nMessage: ${message || 'N/A'}`
  )}`;
  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `[Register Hub] New Enquiry ${successRef || ''} - ${customerName}`
  )}&body=${encodeURIComponent(
    `Reference / Tracking ID: ${successRef || ''}\nCustomer Name: ${customerName}\nMobile: ${mobileNumber}\nEmail: ${email}\nService Category: ${serviceCategory}\nSelected Service: ${selectedService}\nBusiness Name: ${businessName || 'N/A'}\nCity: ${city}\nStatus: Enquiry Received\nMessage: ${message || 'No message provided'}`
  )}`;

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-20 text-center">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-4">
          <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-3d-white">Contact REGISTER HUB</h1>
          <p className="text-slate-200 text-sm sm:text-base">
            Reach out to our experts for fast registration and tax consultancy services.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left: Contact Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="card-3d-surface p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-[#17365D] border-b border-slate-100 pb-4">
              Contact Information
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#F28C28] mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-[#17365D]">Phone / WhatsApp</p>
                  <a href={`tel:${COMPANY_INFO.phone}`} className="text-slate-600 hover:text-[#F28C28]">
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#F28C28] mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-[#17365D]">Email Address</p>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="text-slate-600 hover:text-[#F28C28] break-all">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F28C28] mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold text-[#17365D]">Office Location</p>
                  <p className="text-slate-600">{COMPANY_INFO.location}</p>
                </div>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-100">
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-3.5 px-4 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm"
              >
                <MessageSquare className="w-5 h-5 fill-white" />
                <span>Chat on WhatsApp Instantly</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Enquiry Form */}
        <div className="lg:col-span-7 card-3d-surface p-8 sm:p-10 rounded-3xl">
          {successRef ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#17365D]">Enquiry Submitted Successfully!</h3>
              <p className="text-sm text-slate-600">Your reference number is:</p>
              <div className="bg-amber-50 border-2 border-amber-300 text-amber-900 font-black text-xl py-2 px-4 rounded-xl inline-block">
                {successRef}
              </div>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                {emailDelivered
                  ? `Your complete enquiry and tracking details have been emailed to ${COMPANY_INFO.email}.`
                  : `Your enquiry and tracking ID are saved in Register Hub. Tap below to send your full details directly to ${COMPANY_INFO.email} via email or WhatsApp.`}
              </p>
              <div className="pt-4 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold px-6 py-3 rounded-xl inline-flex items-center gap-2 shadow-lg"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Send on WhatsApp</span>
                </a>
                <a
                  href={mailtoUrl}
                  className="bg-[#17365D] hover:bg-[#10243E] text-white font-bold px-6 py-3 rounded-xl inline-flex items-center gap-2 shadow-lg"
                >
                  <Mail className="w-4 h-4 text-amber-300" />
                  <span>Email Full Details</span>
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-2xl font-bold text-[#17365D] mb-4">Send Us An Enquiry</h3>
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-3 text-xs rounded">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#17365D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit mobile"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#17365D]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@example.com"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:ring-2 focus:ring-[#17365D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Service Category</label>
                  <select
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    {SERVICES_LIST.map((srv) => (
                      <option key={srv.id} value={srv.title}>{srv.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Business Name</label>
                  <input
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Business Name (optional)"
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Message</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your requirements..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 resize-none"
                ></textarea>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="c2"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                <label htmlFor="c2" className="text-xs text-slate-600">
                  I agree to receive communications regarding my enquiry.
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-3d-navy text-white font-black py-3.5 rounded-xl uppercase text-sm tracking-wider flex items-center justify-center gap-2"
              >
                {loading ? "Submitting..." : <><span>Submit Enquiry</span><Send className="w-4 h-4 text-[#F28C28]" /></>}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
