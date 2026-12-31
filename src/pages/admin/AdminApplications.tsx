import { useState, useEffect } from 'react';
import { Search, CheckSquare } from 'lucide-react';
import { collection, getDocs, query, orderBy, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Application } from '../../types';

export default function AdminApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchApps() {
      try {
        const snap = await getDocs(query(collection(db, 'applications'), orderBy('createdAt', 'desc')));
        const list: Application[] = [];
        snap.forEach(d => list.push({ id: d.id, ...d.data() } as Application));
        setApplications(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchApps();
  }, []);

  const handleStatusChange = async (id: string, newStatus: any) => {
    try {
      await updateDoc(doc(db, 'applications', id), { status: newStatus });
      setApplications(applications.map(a => a.id === id ? { ...a, status: newStatus } : a));
    } catch (err) {
      console.error(err);
    }
  };

  const statusOptions = [
    'Enquiry Received',
    'Documents Pending',
    'Documents Verified',
    'Application In Preparation',
    'Application Submitted',
    'Under Government Processing',
    'Additional Information Required',
    'Approved',
    'Rejected',
    'Completed'
  ];

  const filtered = applications.filter(a =>
    a.customerName.toLowerCase().includes(search.toLowerCase()) ||
    a.applicationId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
        <h2 className="text-xl font-black text-[#17365D]">Application Status Management</h2>
        <p className="text-xs text-slate-500">Update live 10-stage milestone statuses for client tracking.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center gap-4">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by application ID or customer name..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-700 uppercase font-bold text-xs border-b border-slate-200">
                <th className="p-4">Application ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Service</th>
                <th className="p-4">Current Milestone Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-[#17365D]">{app.applicationId}</td>
                  <td className="p-4">
                    <p className="font-bold">{app.customerName}</p>
                    <p className="text-xs text-slate-500">{app.mobileNumber}</p>
                  </td>
                  <td className="p-4 font-semibold text-slate-700">{app.serviceName}</td>
                  <td className="p-4">
                    <select
                      value={app.status}
                      onChange={(e) => handleStatusChange(app.id!, e.target.value as any)}
                      className="px-3 py-1.5 text-xs font-bold rounded-lg border border-slate-300 bg-white"
                    >
                      {statusOptions.map(st => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && !loading && (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-slate-500">No applications found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
