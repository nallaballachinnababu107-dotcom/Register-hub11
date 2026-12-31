export default function AdminCustomers() {
  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-200">
        <h2 className="text-xl font-black text-[#17365D]">Customer Database</h2>
        <p className="text-xs text-slate-500">Registered customers and history.</p>
      </div>
      <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 text-center py-16">
        <p className="text-slate-500 font-medium">Customer directory synced with Firestore enquiries & applications.</p>
      </div>
    </div>
  );
}
