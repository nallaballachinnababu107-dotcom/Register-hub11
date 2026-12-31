import { useState, useEffect } from 'react';
import { Search, Download, CheckCircle, Phone, Mail, Building } from 'lucide-react';
import { collection, getDocs, query, orderBy, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Enquiry } from '../../types';

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEnquiries() {
      try {
        const snap = await getDocs(query(collection(db, 'enquiries'), orderBy('createdAt', 'desc')));
        const list: Enquiry[] = [];
        snap.forEach(d => list.push({ id: d.id, ...d.data() } as Enquiry));
        setEnquiries(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchEnquiries();
  }, []);

  const handleStatusChange = async (id: string, newStatus: any) => {
    try {
      await updateDoc(doc(db, 'enquiries', id), { status: newStatus });
      setEnquiries(enquiries.map(e => e.id === id ? { ...e, status: newStatus } : e));
    } catch (err) {
      console.error(err);
    }
  };

  const exportCSV = () => {
    const headers = "Reference,Customer Name,Mobile,Email,Service Category,Selected Service,Status,Date\n";
    const rows = enquiries.map(e => `"${e.referenceNumber}","${e.customerName}","${e.mobileNumber}","${e.email}","${e.serviceCategory}","${e.selectedService}","${e.status}"`).join("\n");
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `register_hub_enquiries_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
  };

  const filtered = enquiries.filter(e => 
    e.customerName.toLowerCase().includes(search.toLowerCase()) ||
    e.mobileNumber.includes(search) ||
    e.referenceNumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl shadow-md border border-slate-200">
        <div>
          <h2 className="text-xl font-black text-[#17365D]">Customer Enquiries</h2>
          <p className="text-xs text-slate-500">Manage and track all customer leads and service requests.</p>
        </div>
        <button
          onClick={exportCSV}
          className="bg-[#17365D] hover:bg-[#10243E] text-white font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider flex items-center gap-2 shadow-md"
        >
          <Download className="w-4 h-4 text-[#F28C28]" />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center gap-4">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by customer name, mobile or reference number..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-100 text-slate-700 uppercase font-bold text-xs border-b border-slate-200">
                <th className="p-4">Reference</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Service</th>
                <th className="p-4">City</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((enq) => (
                <tr key={enq.id} className="hover:bg-slate-50/80">
                  <td className="p-4 font-bold text-[#17365D]">{enq.referenceNumber}</td>
                  <td className="p-4">
                    <p className="font-bold">{enq.customerName}</p>
                    <p className="text-xs text-slate-500">{enq.mobileNumber} • {enq.email}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-semibold">{enq.serviceCategory}</p>
                    <p className="text-xs text-slate-500">{enq.selectedService}</p>
                  </td>
                  <td className="p-4 text-slate-600">{enq.city || 'Hyderabad'}</td>
                  <td className="p-4">
                    <select
                      value={enq.status}
                      onChange={(e) => handleStatusChange(enq.id!, e.target.value)}
                      className="px-2.5 py-1 text-xs font-bold rounded-lg border border-slate-300 bg-white"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <a
                      href={`https://wa.me/91${enq.mobileNumber}?text=Hello%20${enq.customerName},%20regarding%20your%20enquiry%20${enq.referenceNumber}%20at%20Register%20Hub:`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#25D366] text-white px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1"
                    >
                      WhatsApp
                    </a>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && !loading && (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-slate-500">No enquiries found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
