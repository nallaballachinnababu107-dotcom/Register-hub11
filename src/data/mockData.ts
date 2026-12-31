import { ServiceItem } from '../types';

export const COMPANY_INFO = {
  name: "REGISTER HUB",
  tagline: "ALL BUSINESS SERVICES UNDER ONE ROOF.",
  category: "GST | BUSINESS REGISTRATION | TAX CONSULTANCY",
  phone: "8125035352",
  phoneDisplay: "+91 8125035352",
  email: "incometaxserviceshyd@gmail.com",
  location: "Hyderabad, Telangana, India",
  whatsapp: "918125035352",
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'gst-services',
    title: 'GST Services',
    category: 'GST Services',
    shortDescription: 'We help you get your GST number, file monthly or quarterly tax returns on time, and reply to GST notices without stress.',
    whoNeedsIt: 'Shops, traders, online sellers, contractors & service businesses.',
    iconName: 'FileText',
    path: '/services/gst-services',
    features: ['New GST Registration', 'Monthly & Quarterly Returns', 'Address / Detail Updates', 'GST Notice Help', 'Cancellation & Reactivation', 'Certificate Download Help'],
    isPopular: true
  },
  {
    id: 'udyam-msme',
    title: 'Udyam / MSME Registration',
    category: 'Udyam / MSME',
    shortDescription: 'Get official government recognition as a small or micro business so you can apply for bank loans, subsidies, and government tenders.',
    whoNeedsIt: 'Small shops, factories, wholesalers, startups & service providers.',
    iconName: 'Building2',
    path: '/services/udyam-msme-registration',
    features: ['New Udyam Certificate', 'MSME Registration Help', 'Certificate Download', 'Update Business Details', 'Turnover / Category Update'],
    isPopular: true
  },
  {
    id: 'labour-licence',
    title: 'Labour Licence Services',
    category: 'Labour Licence',
    shortDescription: 'Register your shop, office, or workplace with the Labour Department so your business follows state rules and avoids fines.',
    whoNeedsIt: 'Retail shops, offices, salons, clinics, hotels & establishments with staff.',
    iconName: 'ShieldCheck',
    path: '/services/labour-licence',
    features: ['Shop & Establishment Licence', 'New Labour Licence Help', 'Yearly Renewal Support', 'Name / Address Changes', 'Workplace Rule Guidance'],
    isPopular: true
  },
  {
    id: 'business-registration',
    title: 'Business Registration',
    category: 'Business Registration',
    shortDescription: 'Start your business the right way. We explain which business type suits you best and handle the paperwork from start to finish.',
    whoNeedsIt: 'New founders, solo owners, partners & growing startups.',
    iconName: 'Briefcase',
    path: '/services/business-registration',
    features: ['Sole Proprietorship Setup', 'Partnership Firm Registration', 'LLP Registration', 'Private Limited Company', 'One Person Company (OPC)', 'Digital Signature (DSC)'],
    isPopular: true
  },
  {
    id: 'fssai-registration',
    title: 'FSSAI Registration',
    category: 'FSSAI Registration',
    shortDescription: 'Get the required 14-digit food safety number to legally make, pack, store, deliver, or sell food and drinks to customers.',
    whoNeedsIt: 'Restaurants, bakeries, tiffin centres, grocery stores & cloud kitchens.',
    iconName: 'Utensils',
    path: '/services/fssai-registration',
    features: ['Basic Food Registration', 'State Food Licence', 'Central Food Licence', 'New Application Help', 'Licence Renewal', 'Details Modification'],
    isPopular: false
  },
  {
    id: 'income-tax',
    title: 'Income Tax Services',
    category: 'Income Tax',
    shortDescription: 'File your yearly Income Tax Return (ITR) accurately, claim eligible tax savings, get PAN/TAN help, and resolve tax notices easily.',
    whoNeedsIt: 'Salaried employees, freelancers, shop owners & companies.',
    iconName: 'Calculator',
    path: '/services/income-tax',
    features: ['Personal ITR Filing Help', 'Business ITR Filing Help', 'Salaried Employee Returns', 'TDS Filing Assistance', 'PAN & TAN Card Services', 'Tax Notice Reply Help'],
    isPopular: true
  },
  {
    id: 'ca-consultancy',
    title: 'CA Consultant Services',
    category: 'CA Consultant',
    shortDescription: 'Keep your business accounts clear and ready for banks, investors, and tax filing—with certified reports coordinated through qualified CAs.',
    whoNeedsIt: 'Businesses needing bank loans, tenders, audits, or yearly accounts.',
    iconName: 'TrendingUp',
    path: '/services/ca-consultancy',
    features: ['Audit Coordination', 'Balance Sheet Preparation', 'Profit & Loss Statements', 'Net Worth Certificate Help', 'Turnover Certificate Help', 'Loan Project Reports'],
    isPopular: true
  },
  {
    id: 'documentation',
    title: 'Documentation Services',
    category: 'Documentation',
    shortDescription: 'Clean, ready-to-submit business and financial documents prepared for bank loans, visa applications, tenders, and office records.',
    whoNeedsIt: 'Anyone applying for loans, visas, government tenders, or contracts.',
    iconName: 'FolderKanban',
    path: '/services/documentation',
    features: ['Net Worth Certificate Help', 'Turnover Certificate Help', 'Balance Sheet Preparation', 'Profit & Loss Statements', 'Bankable Project Reports', 'Data Entry & Agreements'],
    isPopular: false
  }
];

export const FAQS = [
  {
    question: "What services does REGISTER HUB provide?",
    answer: "We help with GST registration & monthly filing, Udyam/MSME registration, Shop & Labour licences, starting a new business (Proprietorship, Partnership, LLP, Pvt Ltd), FSSAI food licence, Income Tax (ITR) filing, CA account coordination, and loan/visa documentation—all in one place."
  },
  {
    question: "I am starting a brand-new business. Can you guide me on what I need?",
    answer: "Yes! You don't need to know the rules beforehand. Just call or message us about what business you plan to start, and we will clearly explain which registrations are actually required for you—with no unnecessary extras."
  },
  {
    question: "Do you handle monthly or quarterly GST return filing after registration?",
    answer: "Yes. After your GST registration is complete, we can take care of your regular monthly, quarterly, and yearly GST returns, update your business details whenever needed, and help you respond to any GST notices."
  },
  {
    question: "Do you help customers outside Hyderabad?",
    answer: "Yes! While our office is in Hyderabad, Telangana, you can send documents safely online from anywhere in Telangana or across India—no need to visit in person."
  },
  {
    question: "How can I contact REGISTER HUB?",
    answer: "Call or WhatsApp us on +91 8125035352, email incometaxserviceshyd@gmail.com, or tap 'Enquire' on any service card and our team will call you back to explain the steps and required documents."
  }
];

export const SERVICE_STEPS = [
  { step: 1, title: "Contact Us", desc: "Call, WhatsApp, or send an enquiry and tell us what you need." },
  { step: 2, title: "Share Documents", desc: "We give you a simple checklist so you only send the exact papers required." },
  { step: 3, title: "We Prepare & File", desc: "Our team prepares your application carefully and submits it for you." },
  { step: 4, title: "Track Your Status", desc: "Follow live progress anytime using your reference number on our website." },
  { step: 5, title: "Receive Your Certificate", desc: "Once approved by the department, your certificate is shared directly with you." }
];
