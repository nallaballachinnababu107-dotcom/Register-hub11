import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  Download,
  Mail,
  RefreshCw,
  Search,
  Send,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  ClipboardList,
  Inbox,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { COMPANY_INFO } from '../data/mockData';
import { useFirebaseAuth } from '../contexts/FirebaseContext';

export interface OwnerEnquiryRow {
  id: string;
  referenceNumber: string;
  customerName: string;
  mobileNumber: string;
  email: string;
  serviceCategory: string;
  selectedService: string;
  businessName: string;
  city: string;
  message: string;
  status: 'New' | 'In Progress' | 'Contacted' | 'Completed';
  createdAtMs: number;
}

export interface OwnerApplicationRow {
  id: string;
  applicationId: string;
  customerName: string;
  mobileNumber: string;
  email: string;
  serviceName: string;
  status: (typeof APPLICATION_STATUS_OPTIONS)[number];
  createdAtMs: number;
}

const ENQUIRY_STATUS_OPTIONS: Array<OwnerEnquiryRow['status']> = [
  'New',
  'In Progress',
  'Contacted',
  'Completed',
];

const APPLICATION_STATUS_OPTIONS = [
  'Enquiry Received',
  'Documents Pending',
  'Documents Verified',
  'Application In Preparation',
  'Application Submitted',
  'Under Government Processing',
  'Approved',
  'Completed',
] as const;

function toMs(value: unknown): number {
  if (typeof value === 'object' && value !== null && 'toMillis' in value) {
    const fn = (value as { toMillis?: () => number }).toMillis;
    if (typeof fn === 'function') return fn();
  }
  return 0;
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

function downloadCsv(filename: string, headers: string[], rows: string[][]) {
  const content = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((r) => r.map(escapeCsvCell).join(',')),
  ].join('\n');
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

interface OwnerDataPanelProps {
  mode: 'enquiries' | 'applications';
}

export default function OwnerDataPanel({ mode }: OwnerDataPanelProps) {
  const { user, isAdmin } = useFirebaseAuth();
  const [enquiries, setEnquiries] = useState<OwnerEnquiryRow[]>([]);
  const [applications, setApplications] = useState<OwnerApplicationRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [sendingReport, setSendingReport] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showNotice = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((curr) => (curr?.text === text ? null : curr));
    }, 5000);
  };

  const loadAllData = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    try {
      const [enqSnap, appSnap] = await Promise.all([
        getDocs(query(collection(db, 'enquiries'), limit(100))),
        getDocs(query(collection(db, 'applications'), limit(100))),
      ]);

      const enqRows: OwnerEnquiryRow[] = enqSnap.docs
        .map((snap) => {
          const d = snap.data();
          return {
            id: snap.id,
            referenceNumber: String(d.referenceNumber || ''),
            customerName: String(d.customerName || ''),
            mobileNumber: String(d.mobileNumber || ''),
            email: String(d.email || ''),
            serviceCategory: String(d.serviceCategory || ''),
            selectedService: String(d.selectedService || ''),
            businessName: String(d.businessName || ''),
            city: String(d.city || ''),
            message: String(d.message || ''),
            status: (ENQUIRY_STATUS_OPTIONS.includes(d.status)
              ? d.status
              : 'New') as OwnerEnquiryRow['status'],
            createdAtMs: toMs(d.createdAt),
          };
        })
        .sort((a, b) => b.createdAtMs - a.createdAtMs);

      const appRows: OwnerApplicationRow[] = appSnap.docs
        .map((snap) => {
          const d = snap.data();
          const st = APPLICATION_STATUS_OPTIONS.includes(d.status)
            ? d.status
            : 'Enquiry Received';
          return {
            id: snap.id,
            applicationId: String(d.applicationId || ''),
            customerName: String(d.customerName || ''),
            mobileNumber: String(d.mobileNumber || ''),
            email: String(d.email || ''),
            serviceName: String(d.serviceName || ''),
            status: st,
            createdAtMs: toMs(d.createdAt),
          };
        })
        .sort((a, b) => b.createdAtMs - a.createdAtMs);

      setEnquiries(enqRows);
      setApplications(appRows);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.LIST, mode);
      } catch {
        showNotice('error', 'Could not load records from Firebase. Please click Refresh.');
      }
    } finally {
      setLoading(false);
    }
  }, [isAdmin, mode]);

  useEffect(() => {
    void loadAllData();
  }, [loadAllData]);

  const filteredEnquiries = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return enquiries;
    return enquiries.filter((e) =>
      [e.referenceNumber, e.customerName, e.mobileNumber, e.email, e.serviceCategory, e.city, e.message]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [enquiries, search]);

  const filteredApplications = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return applications;
    return applications.filter((a) =>
      [a.applicationId, a.customerName, a.mobileNumber, a.email, a.serviceName, a.status]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [applications, search]);

  const handleUpdateEnquiryStatus = async (row: OwnerEnquiryRow, nextStatus: OwnerEnquiryRow['status']) => {
    try {
      await updateDoc(doc(db, 'enquiries', row.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setEnquiries((prev) =>
        prev.map((item) => (item.id === row.id ? { ...item, status: nextStatus } : item))
      );
      showNotice('success', `Updated ${row.referenceNumber} status to ${nextStatus}.`);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `enquiries/${row.id}`);
      } catch {
        showNotice('error', 'Could not update enquiry status.');
      }
    }
  };

  const handleUpdateApplicationStatus = async (
    row: OwnerApplicationRow,
    nextStatus: OwnerApplicationRow['status']
  ) => {
    try {
      // Update both full application record and public non-PII tracking status atomically
      const batch = writeBatch(db);
      batch.update(doc(db, 'applications', row.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      if (/^RH-\d{4}-\d{4,6}$/.test(row.applicationId)) {
        const statusRef = doc(db, 'application_status', row.applicationId);
        const statusSnap = await getDoc(statusRef);
        if (statusSnap.exists()) {
          batch.update(statusRef, {
            status: nextStatus,
            updatedAt: serverTimestamp(),
          });
        } else {
          batch.set(statusRef, {
            applicationId: row.applicationId,
            serviceName: row.serviceName.slice(0, 200),
            status: nextStatus,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
      }
      await batch.commit();

      setApplications((prev) =>
        prev.map((item) => (item.id === row.id ? { ...item, status: nextStatus } : item))
      );
      showNotice(
        'success',
        `${row.applicationId} updated to "${nextStatus}" — live on /track immediately!`
      );
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `applications/${row.id}`);
      } catch {
        showNotice('error', 'Could not update application status.');
      }
    }
  };

  const handleSendFullReport = async () => {
    if (!user) return;
    setSendingReport(true);
    try {
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/send-owner-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ enquiries, applications }),
      });
      const data = (await resp.json()) as {
        success?: boolean;
        emailSent?: boolean;
        reason?: string;
        error?: string;
      };
      if (!resp.ok || !data.success) {
        showNotice('error', data.error || 'Could not send report email.');
        return;
      }
      if (data.emailSent) {
        showNotice(
          'success',
          `Entire data (${enquiries.length} enquiries, ${applications.length} applications) emailed to ${COMPANY_INFO.email}!`
        );
      } else {
        showNotice(
          'error',
          `SMTP password is not added in Secrets yet. Use "Export CSV" or "Open Email" below to send the entire data to ${COMPANY_INFO.email}.`
        );
      }
    } catch {
      showNotice('error', 'Network error sending report. You can still export CSV or use Open Email.');
    } finally {
      setSendingReport(false);
    }
  };

  const handleExportCsv = () => {
    if (mode === 'enquiries') {
      downloadCsv(
        `register-hub-enquiries-${new Date().toISOString().slice(0, 10)}.csv`,
        ['Ref ID', 'Name', 'Mobile', 'Email', 'Category', 'Service', 'Business', 'City', 'Status', 'Message'],
        enquiries.map((e) => [
          e.referenceNumber,
          e.customerName,
          e.mobileNumber,
          e.email,
          e.serviceCategory,
          e.selectedService,
          e.businessName,
          e.city,
          e.status,
          e.message,
        ])
      );
      showNotice('success', 'Enquiries CSV downloaded!');
    } else {
      downloadCsv(
        `register-hub-applications-${new Date().toISOString().slice(0, 10)}.csv`,
        ['Application ID', 'Customer', 'Mobile', 'Email', 'Service', 'Status'],
        applications.map((a) => [
          a.applicationId,
          a.customerName,
          a.mobileNumber,
          a.email,
          a.serviceName,
          a.status,
        ])
      );
      showNotice('success', 'Applications CSV downloaded!');
    }
  };

  const reportMailtoBody = [
    `REGISTER HUB — ENTIRE DATA SUMMARY`,
    `Enquiries (${enquiries.length}):`,
    ...enquiries.slice(0, 20).map(
      (e) =>
        `- ${e.referenceNumber} | ${e.customerName} | ${e.mobileNumber} | ${e.email} | ${e.serviceCategory} | ${e.status}`
    ),
    '',
    `Applications (${applications.length}):`,
    ...applications.slice(0, 20).map(
      (a) => `- ${a.applicationId} | ${a.customerName} | ${a.mobileNumber} | ${a.serviceName} | ${a.status}`
    ),
  ].join('\n');

  const mailtoAllUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `[Register Hub] Entire Data Report (${enquiries.length} Enquiries, ${applications.length} Applications)`
  )}&body=${encodeURIComponent(reportMailtoBody)}`;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-5 sm:p-7 space-y-5">
      {/* Header & Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-xl font-black text-[#17365D] flex items-center gap-2">
            {mode === 'enquiries' ? (
              <Inbox className="w-5 h-5 text-[#F28C28]" />
            ) : (
              <ClipboardList className="w-5 h-5 text-[#F28C28]" />
            )}
            <span>
              {mode === 'enquiries'
                ? `Customer Enquiries (${enquiries.length})`
                : `Application Tracker (${applications.length})`}
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {mode === 'enquiries'
              ? `Every customer enquiry saved in Firebase — send full reports anytime to ${COMPANY_INFO.email}.`
              : `Update milestone status here and customers see it live on /track immediately.`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void loadAllData()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-[#17365D] text-xs font-extrabold px-3.5 py-2.5 rounded-xl"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-extrabold px-3.5 py-2.5 rounded-xl"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
          <a
            href={mailtoAllUrl}
            className="inline-flex items-center gap-1.5 bg-orange-50 hover:bg-orange-100 text-[#C2410C] border border-orange-200 text-xs font-extrabold px-3.5 py-2.5 rounded-xl"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Open Email</span>
          </a>
          <button
            type="button"
            disabled={sendingReport}
            onClick={() => void handleSendFullReport()}
            className="inline-flex items-center gap-1.5 btn-3d-orange text-white text-xs font-extrabold px-4 py-2.5 rounded-xl disabled:opacity-60"
          >
            <Send className="w-3.5 h-3.5" />
            <span>
              {sendingReport
                ? 'Sending Report...'
                : `Email Entire Data to ${COMPANY_INFO.email}`}
            </span>
          </button>
        </div>
      </div>

      {/* Feedback */}
      {toast && (
        <div
          className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-bold flex items-center gap-2 border ${
            toast.type === 'success'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-amber-50 border-amber-300 text-amber-900'
          }`}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
          )}
          <span>{toast.text}</span>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by Reference ID, Name, Mobile, Email, Service, or City..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-[#17365D]"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="py-12 text-center text-sm font-bold text-slate-500">
          Loading records from Firebase...
        </div>
      ) : mode === 'enquiries' ? (
        filteredEnquiries.length === 0 ? (
          <div className="py-12 text-center text-sm font-bold text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
            No customer enquiries found yet.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredEnquiries.map((row) => (
              <div
                key={row.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-black bg-[#17365D] text-amber-300 px-2.5 py-0.5 rounded">
                      {row.referenceNumber}
                    </span>
                    <span className="font-black text-[#17365D] text-sm">{row.customerName}</span>
                    <span className="text-xs text-slate-500">
                      • {row.serviceCategory} ({row.selectedService})
                    </span>
                  </div>
                  <div className="text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                    <span>Phone: <strong>{row.mobileNumber}</strong></span>
                    <span>Email: <strong>{row.email}</strong></span>
                    <span>Business: <strong>{row.businessName || 'N/A'}</strong></span>
                    <span>City: <strong>{row.city || 'Hyderabad'}</strong></span>
                  </div>
                  {row.message && (
                    <p className="text-xs text-slate-700 bg-white border border-slate-200 rounded-lg px-3 py-1.5 mt-1">
                      {row.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    value={row.status}
                    onChange={(e) =>
                      void handleUpdateEnquiryStatus(
                        row,
                        e.target.value as OwnerEnquiryRow['status']
                      )
                    }
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs font-bold text-[#17365D]"
                  >
                    {ENQUIRY_STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <a
                    href={`tel:${row.mobileNumber}`}
                    aria-label="Call customer"
                    className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <a
                    href={`https://wa.me/91${row.mobileNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="WhatsApp customer"
                    className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${row.email}?subject=${encodeURIComponent(
                      `Register Hub Enquiry ${row.referenceNumber}`
                    )}`}
                    aria-label="Email customer"
                    className="p-2 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#C2410C]"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )
      ) : filteredApplications.length === 0 ? (
        <div className="py-12 text-center text-sm font-bold text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
          No applications found yet.
        </div>
      ) : (
        <div className="space-y-3">
          {filteredApplications.map((row) => (
            <div
              key={row.id}
              className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-black bg-[#17365D] text-amber-300 px-2.5 py-0.5 rounded">
                    {row.applicationId}
                  </span>
                  <span className="font-black text-[#17365D] text-sm">{row.serviceName}</span>
                </div>
                <div className="text-xs text-slate-600 flex flex-wrap gap-x-4 gap-y-1">
                  <span>Customer: <strong>{row.customerName}</strong></span>
                  <span>Phone: <strong>{row.mobileNumber}</strong></span>
                  <span>Email: <strong>{row.email}</strong></span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <select
                  value={row.status}
                  onChange={(e) =>
                    void handleUpdateApplicationStatus(
                      row,
                      e.target.value as OwnerApplicationRow['status']
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#17365D]"
                >
                  {APPLICATION_STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <a
                  href={`https://wa.me/91${row.mobileNumber}?text=${encodeURIComponent(
                    `Hello ${row.customerName}, your Register Hub application ${row.applicationId} status is now: ${row.status}.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Send WhatsApp status update"
                  className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${row.email}?subject=${encodeURIComponent(
                    `Register Hub Application ${row.applicationId} Status Update`
                  )}&body=${encodeURIComponent(
                    `Hello ${row.customerName},\n\nYour application ${row.applicationId} (${row.serviceName}) status is now: ${row.status}.\n\nThank you,\nREGISTER HUB`
                  )}`}
                  aria-label="Email status update"
                  className="p-2 rounded-lg bg-orange-50 hover:bg-orange-100 text-[#C2410C]"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
