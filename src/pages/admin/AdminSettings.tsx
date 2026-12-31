import { useState } from 'react';
import { COMPANY_INFO } from '../../data/mockData';
import { CheckCircle } from 'lucide-react';

export default function AdminSettings() {
  const [phone, setPhone] = useState(COMPANY_INFO.phone);
  const [email, setEmail] = useState(COMPANY_INFO.email);
  const [location, setLocation] = useState(COMPANY_INFO.location);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
        <h2 className="text-xl font-black text-[#17365D]">Website & Business Settings</h2>
        <p className="text-xs text-slate-500">Configure contact details and business branding.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200">
        {saved && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 text-green-700 p-3 text-xs rounded flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            <span>Settings updated successfully!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Business Phone / WhatsApp</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Official Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Office Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300"
            />
          </div>

          <button
            type="submit"
            className="bg-[#F28C28] hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-xl text-xs uppercase tracking-wider shadow-lg"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}
