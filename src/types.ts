export type ServiceCategory = 
  | 'GST Services'
  | 'Udyam / MSME'
  | 'Labour Licence'
  | 'Business Registration'
  | 'FSSAI Registration'
  | 'Income Tax'
  | 'CA Consultant'
  | 'Documentation';

export interface Enquiry {
  id?: string;
  referenceNumber: string;
  customerName: string;
  mobileNumber: string;
  email: string;
  serviceCategory: ServiceCategory | string;
  selectedService: string;
  businessName?: string;
  city?: string;
  message?: string;
  status: 'New' | 'Contacted' | 'In Progress' | 'Completed' | 'Rejected';
  createdAt: any;
  updatedAt: any;
  notes?: string;
}

export interface Application {
  id?: string;
  applicationId: string;
  customerName: string;
  mobileNumber: string;
  email: string;
  serviceName: string;
  status: 
    | 'Enquiry Received'
    | 'Documents Pending'
    | 'Documents Verified'
    | 'Application In Preparation'
    | 'Application Submitted'
    | 'Under Government Processing'
    | 'Additional Information Required'
    | 'Approved'
    | 'Rejected'
    | 'Completed';
  assignedTo?: string;
  createdAt: any;
  updatedAt: any;
  notes?: string;
}

export interface Customer {
  id?: string;
  name: string;
  mobile: string;
  email: string;
  businessName?: string;
  city?: string;
  createdAt: any;
}

export interface ServiceItem {
  id: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  whoNeedsIt?: string;
  iconName: string;
  path: string;
  features: string[];
  isPopular?: boolean;
}
