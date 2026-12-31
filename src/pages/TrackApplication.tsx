import React, { useState } from 'react';
import {
  Search,
  AlertCircle,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { COMPANY_INFO } from '../data/mockData';
import Hero3DBackdrop from '../components/Hero3DBackdrop';

interface StatusLookupRecord {
  id: string;
  applicationId: string;
  serviceName: string;
  status: string;
}

export default function TrackApplication() {
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [applications, setApplications] = useState<StatusLookupRecord[]>([]);
  const [searched, setSearched] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);

  // Send status request / full details to incometaxserviceshyd@gmail.com
  const [reqName, setReqName] = useState('');
  const [reqMobile, setReqMobile] = useState('');
  const [reqEmail, setReqEmail] = useState('');
  const [reqMessage, setReqMessage] = useState('');
  const [sendingReq, setSendingReq] = useState(false);
  const [reqStatus, setReqStatus] = useState<{
    sent: boolean;
    emailDelivered: boolean;
    text: string;
  } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const refId = searchQuery.trim().toUpperCase();
    if (!refId) return;

    setLoading(true);
    setSearched(true);
    setLookupError(null);
    setReqStatus(null);

    if (!/^RH-\d{4}-\d{4,6}$/.test(refId)) {
      setApplications([]);
      setLookupError('Please enter a valid reference number (for example: RH-2026-1234).');
      setLoading(false);
      return;
    }

    const docPath = `application_status/${refId}`;
    try {
      const snap = await getDoc(doc(db, 'application_status', refId));
      if (snap.exists()) {
        const data = snap.data();
        setApplications([
          {
            id: snap.id,
            applicationId: typeof data.applicationId === 'string' ? data.applicationId : snap.id,
            serviceName:
              typeof data.serviceName === 'string' ? data.serviceName : 'Business Service',
            status: typeof data.status === 'string' ? data.status : 'Enquiry Received',
          },
        ]);
      } else {
        setApplications([]);
      }
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.GET, docPath);
      } catch {
        setLookupError(
          'Unable to check status right now. Please try again or send a status request below.'
        );
      }
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  const activeRecord = applications[0];
  const refValue = activeRecord?.applicationId || searchQuery.trim().toUpperCase() || 'Not provided';

  const handleSendStatusRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqMobile.trim() && !reqEmail.trim() && !searchQuery.trim()) return;

    setSendingReq(true);
    setReqStatus(null);
    try {
      const resp = await fetch('/api/status-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          referenceNumber: refValue,
          customerName: reqName.trim(),
          mobileNumber: reqMobile.trim(),
          email: reqEmail.trim(),
          currentStatus: activeRecord?.status || 'Lookup / Pending Confirmation',
          serviceName: activeRecord?.serviceName || 'Not specified',
          message:
            reqMessage.trim() ||
            'Please share the latest status and full update for my application.',
        }),
      });
      const data = (await resp.json()) as { success?: boolean; emailSent?: boolean };
      if (resp.ok && data.success) {
        setReqStatus({
          sent: true,
          emailDelivered: Boolean(data.emailSent),
          text: data.emailSent
            ? `Status request sent directly to ${COMPANY_INFO.email}!`
            : `Request logged. Tap "Open Email" or "WhatsApp" below to send full details immediately to ${COMPANY_INFO.email}.`,
        });
      } else {
        setReqStatus({
          sent: false,
          emailDelivered: false,
          text: 'Could not send request right now. Please use Email or WhatsApp below.',
        });
      }
    } catch {
      setReqStatus({
        sent: false,
        emailDelivered: false,
        text: 'Network error. Please use Email or WhatsApp below.',
      });
    } finally {
      setSendingReq(false);
    }
  };

  const statusSummaryBody = `Reference / Application ID: ${refValue}\nRecorded Status: ${
    activeRecord?.status || 'Not found / Requesting update'
  }\nService: ${activeRecord?.serviceName || 'Not specified'}\nCustomer Name: ${
    reqName || 'N/A'
  }\nMobile: ${reqMobile || 'N/A'}\nEmail: ${reqEmail || 'N/A'}\nMessage: ${
    reqMessage || 'Please share the full application status update.'
  }`;

  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `[Register Hub] Application Status Request - ${refValue}`
  )}&body=${encodeURIComponent(statusSummaryBody)}`;

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    `Hello Register Hub, I need an application status update.\n${statusSummaryBody}`
  )}`;

  const statusSteps = [
    'Enquiry Received',
    'Documents Pending',
    'Documents Verified',
    'Application In Preparation',
    'Application Submitted',
    'Under Government Processing',
    'Approved',
    'Completed',
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-20 text-center">
        <Hero3DBackdrop variant="banner" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-4">
          <span className="inline-block pill-3d bg-amber-400/20 border border-amber-300/50 text-amber-300 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
            Live Status Tracker
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-3d-white">
            Track Your Application Status
          </h1>
          <p className="text-slate-200 text-sm">
            Enter your reference number (e.g. RH-2026-1234) to track your application progress or
            send a status request to <strong>{COMPANY_INFO.email}</strong>.
          </p>
        </div>
      </section>

      <section className="py-16 max-w-4xl mx-auto px-4 bg-grid-light-3d space-y-8">
        <div className="card-3d-surface p-6 sm:p-8 rounded-3xl">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                required
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter Reference Number (e.g. RH-2026-1234)..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#17365D] text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-3d-orange text-white font-black px-8 py-3 rounded-xl text-sm uppercase tracking-wider"
            >
              {loading ? 'Searching...' : 'Track Status'}
            </button>
          </form>

          {searched && (
            <div className="mt-8 pt-8 border-t border-slate-200 space-y-6">
              {lookupError ? (
                <div className="text-center py-8 text-red-600">
                  <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-2" />
                  <p className="font-bold text-base text-[#17365D]">Unable to Look Up Status</p>
                  <p className="text-xs">{lookupError}</p>
                </div>
              ) : applications.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <AlertCircle className="w-12 h-12 text-amber-500 mx-auto mb-2" />
                  <p className="font-bold text-base text-[#17365D]">No Application Found</p>
                  <p className="text-xs">
                    Please check your reference number or send a status update request below.
                  </p>
                </div>
              ) : (
                applications.map((app) => (
                  <div
                    key={app.id}
                    className="bg-[#F5F7FA] p-6 rounded-2xl border border-slate-200 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-200 pb-4">
                      <div>
                        <span className="text-xs font-bold bg-[#17365D] text-amber-300 px-2.5 py-1 rounded">
                          {app.applicationId}
                        </span>
                        <h3 className="text-lg font-bold text-[#17365D] mt-2">{app.serviceName}</h3>
                      </div>
                      <div className="bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold">
                        Status: {app.status}
                      </div>
                    </div>

                    <div className="pt-2">
                      <p className="text-xs font-bold text-slate-500 uppercase mb-3">
                        Milestone Progress
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {statusSteps.map((st, idx) => {
                          const isCurrent = app.status === st;
                          return (
                            <div
                              key={idx}
                              className={`text-xs px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1 ${
                                isCurrent
                                  ? 'bg-[#17365D] text-amber-300 shadow-md ring-2 ring-[#F28C28]'
                                  : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              <span>{idx + 1}.</span>
                              <span>{st}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Send full status inquiry directly to incometaxserviceshyd@gmail.com */}
        <div className="card-3d-surface p-6 sm:p-8 rounded-3xl space-y-5">
          <div>
            <h2 className="text-xl font-black text-[#17365D]">
              Request Complete Status Update via Email
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Send your reference number and contact details directly to{' '}
              <strong className="text-[#17365D]">{COMPANY_INFO.email}</strong> for a full update
              from our team.
            </p>
          </div>

          {reqStatus && (
            <div
              className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-bold flex items-start gap-2 border ${
                reqStatus.sent
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-red-50 border-red-200 text-red-700'
              }`}
            >
              {reqStatus.sent ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              )}
              <span>{reqStatus.text}</span>
            </div>
          )}

          <form onSubmit={(e) => void handleSendStatusRequest(e)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={reqName}
                onChange={(e) => setReqName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#17365D]"
              />
              <input
                type="tel"
                value={reqMobile}
                onChange={(e) => setReqMobile(e.target.value)}
                maxLength={10}
                placeholder="Mobile Number"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#17365D]"
              />
              <input
                type="email"
                value={reqEmail}
                onChange={(e) => setReqEmail(e.target.value)}
                placeholder="Your Email (optional)"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#17365D]"
              />
            </div>

            <textarea
              rows={2}
              value={reqMessage}
              onChange={(e) => setReqMessage(e.target.value)}
              placeholder="Write your question or mention your service / business name..."
              className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#17365D] resize-none"
            />

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={sendingReq}
                className="btn-3d-navy text-white font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 disabled:opacity-60"
              >
                <Send className="w-4 h-4 text-[#F28C28]" />
                <span>{sendingReq ? 'Sending...' : 'Send Request to Office'}</span>
              </button>

              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 bg-orange-50 hover:bg-orange-100 text-[#C2410C] border border-orange-200 font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>Open Email to {COMPANY_INFO.email}</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm shadow-md"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span>WhatsApp Support</span>
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
