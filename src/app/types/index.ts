// User Roles
export type UserRole = 'sales' | 'admin' | 'teknisi' | 'superadmin';

// User Type (matches API response)
export interface User {
  id: number;
  username: string;
  email: string;
  nama_lengkap: string;
  status: 'active' | 'inactive';
  roles: string[];
  permissions: string[];
  // Legacy field for backward compatibility in UI
  name?: string;
  role?: UserRole;
  avatar?: string;
  last_login_at?: string;
  last_login_ip?: string;
}

// API Request/Response Types
export interface LoginRequest {
  login: string;
  password: string;
  remember?: boolean;
}

export interface LoginResponse {
  message: string;
  token: string;
  token_type: string;
  expires_in: number;
  user: User;
}

export interface MeResponse {
  user: User;
}

export interface ApiErrorResponse {
  message: string;
  errors?: Record<string, string[]>;
}

// Submission Status
export type SubmissionStatus =
  | 'draft'
  | 'submitted'
  | 'pending_validation'
  | 'in_review'
  | 'approved'
  | 'rejected'
  | 'provisioning'
  | 'provisioned'
  | 'scheduling'
  | 'scheduled'
  | 'in_progress'
  | 'completed'
  | 'cancelled';

// Package Type
export interface Package {
  id: string;
  name: string;
  speed: string;
  price: number;
  installationFee: number;
  description: string;
  popular?: boolean;
}

// Customer Data
export interface Customer {
  ktp: string;
  name: string;
  phone: string;
  whatsapp: boolean;
  email?: string;
}

// Address Data
export interface Address {
  ktpAddress: string;
  installAddress: string;
  sameAsKtp: boolean;
  province: string;
  city: string;
  district: string;
  subDistrict: string;
  postalCode: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

// Documents
export interface Documents {
  ktp?: File | string;
  housePhotos: {
    front?: File | string;
    side?: File | string;
    inside?: File | string;
  };
}

// Submission
export interface Submission {
  id: string;
  submissionNumber: string;
  status: SubmissionStatus;
  customer: Customer;
  address: Address;
  documents: Documents;
  package: Package;
  promoCode?: string;
  discount: number;
  totalPrice: number;
  salesId: string;
  salesName: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
  timeline: TimelineEvent[];
}

// Timeline Event
export interface TimelineEvent {
  id: string;
  type: string;
  description: string;
  user: string;
  timestamp: string;
  metadata?: any;
}

// BFASS Account
export interface BfassAccount {
  id: string;
  submissionId: string;
  username: string;
  password: string;
  nasServer: string;
  ipPool: string;
  serviceType: 'pppoe' | 'static';
  bandwidthUp: number;
  bandwidthDown: number;
  status: 'active' | 'suspended' | 'terminated';
  createdAt: string;
  createdBy: string;
}

// Installation Task
export interface InstallationTask {
  id: string;
  taskNumber: string;
  submissionId: string;
  submissionNumber: string;
  customer: Customer;
  address: Address;
  package: Package;
  bfassAccount?: BfassAccount;
  status: 'assigned' | 'on_way' | 'in_progress' | 'completed' | 'failed';
  assignedTo: string;
  technicianName: string;
  scheduledDate: string;
  scheduledTime: string;
  startTime?: string;
  endTime?: string;
  checklist: ChecklistItem[];
  photos: TaskPhotos;
  notes?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

// Checklist Item
export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

// Task Photos
export interface TaskPhotos {
  before: (File | string)[];
  during: (File | string)[];
  after: (File | string)[];
}

// Stats
export interface Stats {
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
  icon: string;
  color?: string;
}
