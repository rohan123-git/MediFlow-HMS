export type UserRole = 'admin' | 'doctor' | 'patient' | 'receptionist';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  refId?: string; // doctorId or patientId to link data
  avatar?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  address: string;
  bloodGroup: string;
  disease: string;
  assignedDoctorId: string;
  ward?: string;
  bedNumber?: string;
  admittedOn?: string;
  dischargedOn?: string;
  status: 'Admitted' | 'Outpatient' | 'Discharged';
  emergencyContact: string;
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: number;
  contact: string;
  email: string;
  qualification: string;
  department: string;
  schedule: string; // e.g. "Mon-Fri, 09:00-17:00"
  consultationFee: number;
  rating: number;
}

export interface Receptionist {
  id: string;
  name: string;
  email: string;
  contact: string;
  shift: 'Morning' | 'Evening' | 'Night';
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  notes?: string;
  type: 'Consultation' | 'Follow-up' | 'Emergency';
}

export interface Bill {
  id: string;
  patientId: string;
  consultationFee: number;
  medicineFee: number;
  labFee: number;
  roomFee: number;
  totalAmount: number;
  paidAmount: number;
  date: string;
  status: 'Paid' | 'Pending' | 'Partial';
  paymentMode?: 'Cash' | 'Card' | 'UPI' | 'Insurance';
}

export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  medicines: { name: string; dosage: string; duration: string; instructions: string }[];
  notes: string;
  followUpDate?: string;
}

export interface LabReport {
  id: string;
  patientId: string;
  doctorId: string;
  testName: string;
  date: string;
  result: string;
  status: 'Pending' | 'Completed' | 'Critical';
  reportUrl?: string;
  technicianName: string;
}

export interface Ward {
  id: string;
  name: string;
  type: 'General' | 'ICU' | 'Private' | 'Semi-Private' | 'Emergency';
  totalBeds: number;
  occupiedBeds: number;
  floor: number;
  incharge: string;
}

export interface Feedback {
  id: string;
  userName: string;
  userRole: string;
  comment: string;
  rating: number;
  imageUrl: string;
  date: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'success' | 'error';
  time: string;
  read: boolean;
  targetRole: UserRole | 'all';
}
