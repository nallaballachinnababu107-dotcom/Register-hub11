import Hero3DBackdrop from '../components/Hero3DBackdrop';

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#EEF2F8] bg-grid-light-3d text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 text-center">
        <Hero3DBackdrop variant="subtle" />
        <h1 className="relative z-10 text-3xl sm:text-4xl font-black text-3d-white">Privacy Policy</h1>
      </section>
      <div className="max-w-4xl mx-auto px-4 -mt-8 pb-16 relative z-10">
        <div className="card-3d-surface p-8 sm:p-12 rounded-3xl space-y-6">
          <p className="text-xs text-slate-500 font-semibold">Last updated: January 2026</p>
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <p>
              At REGISTER HUB, we value your privacy and are committed to protecting your personal and business information. This Privacy Policy outlines how we collect, use, and safeguard your data.
            </p>
            <h3 className="font-bold text-base text-[#17365D]">1. Information We Collect</h3>
            <p>
              We collect personal information such as your name, mobile number, email address, business name, and necessary identity/tax documents required for government registrations and consultancy services.
            </p>
            <h3 className="font-bold text-base text-[#17365D]">2. Use of Information</h3>
            <p>
              Your information is used solely to process your registration applications, file taxes, communicate service updates, and provide customer support.
            </p>
            <h3 className="font-bold text-base text-[#17365D]">3. Security</h3>
            <p>
              We implement strict administrative and technical security measures to protect your documents and data against unauthorized access.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TermsConditions() {
  return (
    <div className="min-h-screen bg-[#EEF2F8] bg-grid-light-3d text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 text-center">
        <Hero3DBackdrop variant="subtle" />
        <h1 className="relative z-10 text-3xl sm:text-4xl font-black text-3d-white">Terms &amp; Conditions</h1>
      </section>
      <div className="max-w-4xl mx-auto px-4 -mt-8 pb-16 relative z-10">
        <div className="card-3d-surface p-8 sm:p-12 rounded-3xl space-y-6">
          <p className="text-xs text-slate-500 font-semibold">Last updated: January 2026</p>
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <p>
              By accessing or using REGISTER HUB services, you agree to comply with and be bound by these Terms &amp; Conditions.
            </p>
            <h3 className="font-bold text-base text-[#17365D]">1. Service Scope</h3>
            <p>
              REGISTER HUB provides professional assistance, documentation, and filing consultancy for GST, MSME, Labour Licence, and Business Registration.
            </p>
            <h3 className="font-bold text-base text-[#17365D]">2. Client Responsibilities</h3>
            <p>
              Clients must provide authentic and accurate documents. REGISTER HUB is not liable for rejections caused by false or incorrect documents supplied by the client.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-[#EEF2F8] bg-grid-light-3d text-[#253247]">
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0E223F] via-[#17365D] to-[#0A182B] text-white py-16 text-center">
        <Hero3DBackdrop variant="subtle" />
        <h1 className="relative z-10 text-3xl sm:text-4xl font-black text-3d-white">Disclaimer</h1>
      </section>
      <div className="max-w-4xl mx-auto px-4 -mt-8 pb-16 relative z-10">
        <div className="card-3d-surface p-8 sm:p-12 rounded-3xl space-y-6">
          <p className="text-xs text-slate-500 font-semibold">Last updated: January 2026</p>
          <div className="space-y-4 text-sm text-slate-700 leading-relaxed">
            <p>
              REGISTER HUB is a private business service provider and is not affiliated with any government department or agency.
            </p>
            <p>
              Government approvals, certificate issuance, and processing timelines are strictly subject to the respective government authorities, statutory laws, and applicable rules.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
