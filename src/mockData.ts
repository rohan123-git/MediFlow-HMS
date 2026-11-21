import { Patient, Doctor, Appointment, Feedback, Bill, AuthUser, Receptionist, Prescription, LabReport, Ward, Notification } from './types';

// ─── LOGIN CREDENTIALS ────────────────────────────────────────────────────────
// Each user has a unique password. Passwords are stored here and matched in
// AuthContext using constant-time comparison.
//
// ADMIN
//   admin@mediflow.in            → MediFlow@Admin9
//
// DOCTORS
//   rajesh.kumar@mediflow.in     → Cardio@Raj21
//   priya.sharma@mediflow.in     → Neuro@Pri45
//   amit.patel@mediflow.in       → Peds@Amit78
//   sunita.gupta@mediflow.in     → Ortho@Sun33
//   vikram.singh@mediflow.in     → Derm@Vik66
//   meera.iyer@mediflow.in       → Onco@Mee99
//   sanjay.reddy@mediflow.in     → Psych@San14
//   anjali.desai@mediflow.in     → Surg@Anj52
//
// RECEPTIONISTS
//   sunita.verma@mediflow.in     → Front@Sun01
//   pooja.nambiar@mediflow.in    → Desk@Poo02
//
// PATIENTS
//   arjun.mehta@gmail.com        → Arjun@Pass1
//   deepika.nair@gmail.com       → Deepika@Pass2
//   rahul.verma@gmail.com        → Rahul@Pass3
//   kavita.krishnamurthy@gmail.com → Kavita@Pass4
//   suresh.raina@gmail.com       → Suresh@Pass5

/** Individual password per user — keyed by user id */
export const USER_PASSWORDS: Record<string, string> = {
  u_admin1: 'MediFlow@Admin9',
  u_d1:     'Cardio@Raj21',
  u_d2:     'Neuro@Pri45',
  u_d3:     'Peds@Amit78',
  u_d4:     'Ortho@Sun33',
  u_d5:     'Derm@Vik66',
  u_d6:     'Onco@Mee99',
  u_d7:     'Psych@San14',
  u_d8:     'Surg@Anj52',
  u_r1:     'Front@Sun01',
  u_r2:     'Desk@Poo02',
  u_p1:     'Arjun@Pass1',
  u_p2:     'Deepika@Pass2',
  u_p3:     'Rahul@Pass3',
  u_p4:     'Kavita@Pass4',
  u_p5:     'Suresh@Pass5',
};

export const AUTH_USERS: AuthUser[] = [
  // Admin
  { id: 'u_admin1', name: 'Ramesh Agarwal',       email: 'admin@mediflow.in',                   role: 'admin' },

  // Doctors
  { id: 'u_d1', name: 'Dr. Rajesh Kumar',   email: 'rajesh.kumar@mediflow.in',           role: 'doctor',       refId: 'd1' },
  { id: 'u_d2', name: 'Dr. Priya Sharma',   email: 'priya.sharma@mediflow.in',           role: 'doctor',       refId: 'd2' },
  { id: 'u_d3', name: 'Dr. Amit Patel',     email: 'amit.patel@mediflow.in',             role: 'doctor',       refId: 'd3' },
  { id: 'u_d4', name: 'Dr. Sunita Gupta',   email: 'sunita.gupta@mediflow.in',           role: 'doctor',       refId: 'd4' },
  { id: 'u_d5', name: 'Dr. Vikram Singh',   email: 'vikram.singh@mediflow.in',           role: 'doctor',       refId: 'd5' },
  { id: 'u_d6', name: 'Dr. Meera Iyer',     email: 'meera.iyer@mediflow.in',             role: 'doctor',       refId: 'd6' },
  { id: 'u_d7', name: 'Dr. Sanjay Reddy',   email: 'sanjay.reddy@mediflow.in',           role: 'doctor',       refId: 'd7' },
  { id: 'u_d8', name: 'Dr. Anjali Desai',   email: 'anjali.desai@mediflow.in',           role: 'doctor',       refId: 'd8' },

  // Patients
  { id: 'u_p1', name: 'Arjun Mehta',           email: 'arjun.mehta@gmail.com',              role: 'patient',      refId: 'p1' },
  { id: 'u_p2', name: 'Deepika Nair',           email: 'deepika.nair@gmail.com',             role: 'patient',      refId: 'p2' },
  { id: 'u_p3', name: 'Rahul Verma',            email: 'rahul.verma@gmail.com',              role: 'patient',      refId: 'p3' },
  { id: 'u_p4', name: 'Kavita Krishnamurthy',   email: 'kavita.krishnamurthy@gmail.com',     role: 'patient',      refId: 'p4' },
  { id: 'u_p5', name: 'Suresh Raina',           email: 'suresh.raina@gmail.com',             role: 'patient',      refId: 'p5' },

  // Receptionists
  { id: 'u_r1', name: 'Sunita Verma',  email: 'sunita.verma@mediflow.in',  role: 'receptionist', refId: 'r1' },
  { id: 'u_r2', name: 'Pooja Nambiar', email: 'pooja.nambiar@mediflow.in', role: 'receptionist', refId: 'r2' },
];

// Keep for backward-compat — not used for auth any more
export const ROLE_PASSWORDS: Record<string, string> = {};

export const MOCK_DOCTORS: Doctor[] = [
  { id: 'd1', name: 'Dr. Rajesh Kumar',   specialization: 'Cardiology',       experience: 12, contact: '+91 98765-43210', email: 'rajesh.kumar@mediflow.in',  qualification: 'MBBS, MD, DM (Cardiology)',           department: 'Cardiology',     schedule: 'Mon-Sat, 09:00-17:00', consultationFee: 1500, rating: 4.9 },
  { id: 'd2', name: 'Dr. Priya Sharma',   specialization: 'Neurology',        experience: 8,  contact: '+91 98765-43211', email: 'priya.sharma@mediflow.in',  qualification: 'MBBS, MD, DM (Neurology)',            department: 'Neurology',      schedule: 'Mon-Fri, 10:00-18:00', consultationFee: 1200, rating: 4.8 },
  { id: 'd3', name: 'Dr. Amit Patel',     specialization: 'Pediatrics',       experience: 15, contact: '+91 98765-43212', email: 'amit.patel@mediflow.in',    qualification: 'MBBS, MD (Pediatrics)',               department: 'Pediatrics',     schedule: 'Tue-Sun, 08:00-16:00', consultationFee: 800,  rating: 4.7 },
  { id: 'd4', name: 'Dr. Sunita Gupta',   specialization: 'Orthopedics',      experience: 10, contact: '+91 98765-43213', email: 'sunita.gupta@mediflow.in',  qualification: 'MBBS, MS (Ortho)',                    department: 'Orthopedics',    schedule: 'Mon-Fri, 09:00-17:00', consultationFee: 2000, rating: 4.6 },
  { id: 'd5', name: 'Dr. Vikram Singh',   specialization: 'Dermatology',      experience: 6,  contact: '+91 98765-43214', email: 'vikram.singh@mediflow.in',  qualification: 'MBBS, MD (Dermatology)',              department: 'Dermatology',    schedule: 'Mon-Wed-Fri, 11:00-19:00', consultationFee: 1000, rating: 4.5 },
  { id: 'd6', name: 'Dr. Meera Iyer',     specialization: 'Oncology',         experience: 20, contact: '+91 98765-43215', email: 'meera.iyer@mediflow.in',    qualification: 'MBBS, MD, DM (Oncology)',             department: 'Oncology',       schedule: 'Mon-Sat, 09:00-16:00', consultationFee: 2500, rating: 5.0 },
  { id: 'd7', name: 'Dr. Sanjay Reddy',   specialization: 'Psychiatry',       experience: 14, contact: '+91 98765-43216', email: 'sanjay.reddy@mediflow.in',  qualification: 'MBBS, MD (Psychiatry)',               department: 'Mental Health',  schedule: 'Tue-Sat, 10:00-18:00', consultationFee: 1500, rating: 4.8 },
  { id: 'd8', name: 'Dr. Anjali Desai',   specialization: 'General Surgery',  experience: 18, contact: '+91 98765-43217', email: 'anjali.desai@mediflow.in',  qualification: 'MBBS, MS (General Surgery), MCh',     department: 'Surgery',        schedule: 'Mon-Fri, 08:00-15:00', consultationFee: 3000, rating: 4.9 },
];

export const MOCK_RECEPTIONISTS: Receptionist[] = [
  { id: 'r1', name: 'Sunita Verma',  email: 'sunita.verma@mediflow.in',  contact: '+91 99887-11223', shift: 'Morning' },
  { id: 'r2', name: 'Pooja Nambiar', email: 'pooja.nambiar@mediflow.in', contact: '+91 99887-11224', shift: 'Evening' },
];

export const MOCK_PATIENTS: Patient[] = [
  { id: 'p1',  name: 'Arjun Mehta',          age: 45, gender: 'Male',   phone: '+91 91234-56780', email: 'arjun.mehta@gmail.com',    address: '14, MG Road, Bengaluru, KA 560001',     bloodGroup: 'B+',  disease: 'Hypertension',       assignedDoctorId: 'd1', ward: 'Cardiology Ward', bedNumber: 'C-05', admittedOn: '2026-11-01', status: 'Admitted',   emergencyContact: '+91 99001-23456', createdAt: '2026-11-01T08:00:00Z' },
  { id: 'p2',  name: 'Deepika Nair',          age: 32, gender: 'Female', phone: '+91 91234-56781', email: 'deepika.nair@gmail.com',    address: '22, Anna Salai, Chennai, TN 600002',    bloodGroup: 'O+',  disease: 'Migraine',           assignedDoctorId: 'd2', status: 'Outpatient', emergencyContact: '+91 99001-23457', createdAt: '2026-11-02T09:00:00Z' },
  { id: 'p3',  name: 'Rahul Verma',           age: 8,  gender: 'Male',   phone: '+91 91234-56782', email: 'rahul.verma@gmail.com',     address: '5, Civil Lines, Lucknow, UP 226001',    bloodGroup: 'A+',  disease: 'Viral Fever',        assignedDoctorId: 'd3', status: 'Outpatient', emergencyContact: '+91 99001-23458', createdAt: '2026-11-03T10:00:00Z' },
  { id: 'p4',  name: 'Kavita Krishnamurthy',  age: 29, gender: 'Female', phone: '+91 91234-56783', email: 'kavita.k@gmail.com',        address: '8, Banjara Hills, Hyderabad, TS 500034', bloodGroup: 'AB+', disease: 'Psoriasis',          assignedDoctorId: 'd5', status: 'Outpatient', emergencyContact: '+91 99001-23459', createdAt: '2026-11-04T11:00:00Z' },
  { id: 'p5',  name: 'Suresh Raina',          age: 52, gender: 'Male',   phone: '+91 91234-56784', email: 'suresh.raina@gmail.com',    address: '3, Alipore, Kolkata, WB 700027',        bloodGroup: 'O-',  disease: 'Lumbar Spondylosis', assignedDoctorId: 'd4', ward: 'Orthopedic Ward', bedNumber: 'O-12', admittedOn: '2026-11-05', status: 'Admitted', emergencyContact: '+91 99001-23460', createdAt: '2026-11-05T12:00:00Z' },
  { id: 'p6',  name: 'Priyanka Bhatt',        age: 35, gender: 'Female', phone: '+91 91234-56785', email: 'priyanka.bhatt@gmail.com',  address: '11, Shahdara, Delhi, DL 110032',        bloodGroup: 'B-',  disease: 'Depression & Anxiety', assignedDoctorId: 'd7', status: 'Outpatient', emergencyContact: '+91 99001-23461', createdAt: '2026-11-06T13:00:00Z' },
  { id: 'p7',  name: 'Manish Tiwari',         age: 48, gender: 'Male',   phone: '+91 91234-56786', email: 'manish.tiwari@gmail.com',   address: '19, Sachivalaya, Bhopal, MP 462001',    bloodGroup: 'A-',  disease: 'Type 2 Diabetes',    assignedDoctorId: 'd1', ward: 'Cardiology Ward', bedNumber: 'C-08', admittedOn: '2026-11-07', status: 'Admitted', emergencyContact: '+91 99001-23462', createdAt: '2026-11-07T07:00:00Z' },
  { id: 'p8',  name: 'Lakshmi Subramaniam',   age: 24, gender: 'Female', phone: '+91 91234-56787', email: 'lakshmi.s@gmail.com',       address: '6, T. Nagar, Chennai, TN 600017',       bloodGroup: 'B+',  disease: 'Bronchial Asthma',   assignedDoctorId: 'd8', status: 'Outpatient', emergencyContact: '+91 99001-23463', createdAt: '2026-11-08T08:00:00Z' },
  { id: 'p9',  name: 'Govind Pillai',         age: 65, gender: 'Male',   phone: '+91 91234-56788', email: 'govind.pillai@gmail.com',   address: '2, Vile Parle, Mumbai, MH 400057',      bloodGroup: 'AB-', disease: 'Rheumatoid Arthritis', assignedDoctorId: 'd4', ward: 'Orthopedic Ward', bedNumber: 'O-03', admittedOn: '2026-11-09', status: 'Admitted', emergencyContact: '+91 99001-23464', createdAt: '2026-11-09T06:00:00Z' },
  { id: 'p10', name: 'Swati Joshi',           age: 31, gender: 'Female', phone: '+91 91234-56789', email: 'swati.joshi@gmail.com',     address: '33, Kothrud, Pune, MH 411038',          bloodGroup: 'O+',  disease: 'Influenza',          assignedDoctorId: 'd3', status: 'Outpatient', emergencyContact: '+91 99001-23465', createdAt: '2026-11-10T09:00:00Z' },
  { id: 'p11', name: 'Ravi Shankar Rao',      age: 57, gender: 'Male',   phone: '+91 91234-56790', email: 'ravi.rao@gmail.com',        address: '45, Jubilee Hills, Hyderabad, TS 500033', bloodGroup: 'A+', disease: 'Coronary Artery Disease', assignedDoctorId: 'd1', ward: 'ICU', bedNumber: 'ICU-02', admittedOn: '2026-11-10', status: 'Admitted', emergencyContact: '+91 99001-23466', createdAt: '2026-11-10T14:00:00Z' },
  { id: 'p12', name: 'Meenakshi Sundaram',    age: 42, gender: 'Female', phone: '+91 91234-56791', email: 'meenakshi.s@gmail.com',     address: '7, Adyar, Chennai, TN 600020',          bloodGroup: 'B+',  disease: 'Breast Cancer Stage II', assignedDoctorId: 'd6', ward: 'Oncology Ward', bedNumber: 'ONC-04', admittedOn: '2026-11-08', status: 'Admitted', emergencyContact: '+91 99001-23467', createdAt: '2026-11-08T11:00:00Z' },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  { id: 'a1',  patientId: 'p1',  doctorId: 'd1', date: '2026-11-12', time: '10:00', status: 'Scheduled', type: 'Follow-up',   notes: 'Blood pressure review and ECG follow-up' },
  { id: 'a2',  patientId: 'p2',  doctorId: 'd2', date: '2026-11-12', time: '14:30', status: 'Scheduled', type: 'Consultation', notes: 'Recurring migraine evaluation' },
  { id: 'a3',  patientId: 'p4',  doctorId: 'd5', date: '2026-11-11', time: '09:15', status: 'Completed', type: 'Follow-up',   notes: 'Psoriasis patch assessment' },
  { id: 'a4',  patientId: 'p6',  doctorId: 'd7', date: '2026-11-13', time: '11:00', status: 'Scheduled', type: 'Consultation', notes: 'Anxiety management session' },
  { id: 'a5',  patientId: 'p5',  doctorId: 'd4', date: '2026-11-14', time: '16:00', status: 'Scheduled', type: 'Consultation', notes: 'Post-surgery mobility check' },
  { id: 'a6',  patientId: 'p8',  doctorId: 'd8', date: '2026-11-10', time: '10:30', status: 'Cancelled', type: 'Consultation', notes: 'Patient rescheduled' },
  { id: 'a7',  patientId: 'p3',  doctorId: 'd3', date: '2026-11-15', time: '13:00', status: 'Scheduled', type: 'Follow-up',   notes: 'Fever recovery check' },
  { id: 'a8',  patientId: 'p7',  doctorId: 'd1', date: '2026-11-11', time: '09:00', status: 'Completed', type: 'Follow-up',   notes: 'HbA1c results review' },
  { id: 'a9',  patientId: 'p10', doctorId: 'd3', date: '2026-11-16', time: '11:30', status: 'Scheduled', type: 'Consultation', notes: 'General flu treatment' },
  { id: 'a10', patientId: 'p11', doctorId: 'd1', date: '2026-11-11', time: '08:00', status: 'Completed', type: 'Emergency',   notes: 'Emergency cardiac admission' },
  { id: 'a11', patientId: 'p12', doctorId: 'd6', date: '2026-11-17', time: '10:00', status: 'Scheduled', type: 'Follow-up',   notes: 'Chemotherapy session 3' },
];

export const MOCK_BILLS: Bill[] = [
  { id: 'b1',  patientId: 'p1',  consultationFee: 1500, medicineFee: 650,  labFee: 2500, roomFee: 4000, totalAmount: 8650,  paidAmount: 8650,  date: '2026-11-01', status: 'Paid',    paymentMode: 'UPI' },
  { id: 'b2',  patientId: 'p2',  consultationFee: 1200, medicineFee: 350,  labFee: 800,  roomFee: 0,    totalAmount: 2350,  paidAmount: 2350,  date: '2026-11-02', status: 'Paid',    paymentMode: 'Card' },
  { id: 'b3',  patientId: 'p3',  consultationFee: 800,  medicineFee: 200,  labFee: 500,  roomFee: 0,    totalAmount: 1500,  paidAmount: 1500,  date: '2026-11-03', status: 'Paid',    paymentMode: 'Cash' },
  { id: 'b4',  patientId: 'p4',  consultationFee: 1000, medicineFee: 850,  labFee: 1200, roomFee: 0,    totalAmount: 3050,  paidAmount: 1500,  date: '2026-11-04', status: 'Partial', paymentMode: 'Cash' },
  { id: 'b5',  patientId: 'p5',  consultationFee: 2000, medicineFee: 1200, labFee: 3500, roomFee: 6000, totalAmount: 12700, paidAmount: 0,     date: '2026-11-05', status: 'Pending' },
  { id: 'b6',  patientId: 'p6',  consultationFee: 1500, medicineFee: 600,  labFee: 0,    roomFee: 0,    totalAmount: 2100,  paidAmount: 2100,  date: '2026-11-06', status: 'Paid',    paymentMode: 'Insurance' },
  { id: 'b7',  patientId: 'p7',  consultationFee: 1500, medicineFee: 980,  labFee: 2200, roomFee: 5000, totalAmount: 9680,  paidAmount: 5000,  date: '2026-11-07', status: 'Partial', paymentMode: 'Card' },
  { id: 'b8',  patientId: 'p8',  consultationFee: 3000, medicineFee: 420,  labFee: 900,  roomFee: 0,    totalAmount: 4320,  paidAmount: 4320,  date: '2026-11-08', status: 'Paid',    paymentMode: 'UPI' },
  { id: 'b9',  patientId: 'p9',  consultationFee: 2000, medicineFee: 1800, labFee: 4200, roomFee: 7000, totalAmount: 15000, paidAmount: 0,     date: '2026-11-09', status: 'Pending' },
  { id: 'b10', patientId: 'p10', consultationFee: 800,  medicineFee: 320,  labFee: 0,    roomFee: 0,    totalAmount: 1120,  paidAmount: 1120,  date: '2026-11-10', status: 'Paid',    paymentMode: 'Cash' },
  { id: 'b11', patientId: 'p11', consultationFee: 1500, medicineFee: 2500, labFee: 8000, roomFee: 12000,totalAmount: 24000, paidAmount: 10000, date: '2026-11-10', status: 'Partial', paymentMode: 'Insurance' },
  { id: 'b12', patientId: 'p12', consultationFee: 2500, medicineFee: 15000,labFee: 5000, roomFee: 8000, totalAmount: 30500, paidAmount: 15000, date: '2026-11-08', status: 'Partial', paymentMode: 'Insurance' },
];

export const MOCK_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx1', patientId: 'p1', doctorId: 'd1', date: '2026-11-01',
    medicines: [
      { name: 'Amlodipine 5mg', dosage: '1 tablet', duration: '30 days', instructions: 'Once daily after breakfast' },
      { name: 'Telmisartan 40mg', dosage: '1 tablet', duration: '30 days', instructions: 'Once daily at bedtime' },
      { name: 'Aspirin 75mg', dosage: '1 tablet', duration: '30 days', instructions: 'Once daily after food' },
    ],
    notes: 'Avoid high sodium foods. Monitor BP daily. Walk 30 min daily.',
    followUpDate: '2026-11-12',
  },
  {
    id: 'rx2', patientId: 'p2', doctorId: 'd2', date: '2026-11-02',
    medicines: [
      { name: 'Sumatriptan 50mg', dosage: '1 tablet', duration: '10 days', instructions: 'At onset of migraine' },
      { name: 'Propranolol 40mg', dosage: '1 tablet', duration: '30 days', instructions: 'Twice daily with food' },
    ],
    notes: 'Avoid bright light and stress. Sleep 8 hours. Keep migraine diary.',
    followUpDate: '2026-11-12',
  },
  {
    id: 'rx3', patientId: 'p7', doctorId: 'd1', date: '2026-11-07',
    medicines: [
      { name: 'Metformin 500mg', dosage: '1 tablet', duration: '30 days', instructions: 'Twice daily with meals' },
      { name: 'Glimepiride 1mg', dosage: '1 tablet', duration: '30 days', instructions: 'Once daily before breakfast' },
    ],
    notes: 'Strict diabetic diet. Check fasting blood sugar every morning.',
    followUpDate: '2026-11-21',
  },
  {
    id: 'rx4', patientId: 'p8', doctorId: 'd8', date: '2026-11-08',
    medicines: [
      { name: 'Salbutamol Inhaler', dosage: '2 puffs', duration: '30 days', instructions: 'As needed for breathlessness' },
      { name: 'Budesonide Inhaler', dosage: '2 puffs', duration: '30 days', instructions: 'Twice daily preventive' },
      { name: 'Montelukast 10mg', dosage: '1 tablet', duration: '30 days', instructions: 'Once daily at bedtime' },
    ],
    notes: 'Avoid allergens and dust. Use spacer with inhaler. No smoking.',
    followUpDate: '2026-11-25',
  },
];

export const MOCK_LAB_REPORTS: LabReport[] = [
  { id: 'lr1',  patientId: 'p1',  doctorId: 'd1', testName: 'Complete Blood Count (CBC)',   date: '2026-11-01', result: 'WBC: 7.2, RBC: 4.8, Hb: 14.2 g/dL — Normal',          status: 'Completed', technicianName: 'Rajan Yadav' },
  { id: 'lr2',  patientId: 'p1',  doctorId: 'd1', testName: 'Lipid Profile',                date: '2026-11-01', result: 'LDL: 142 mg/dL (Borderline High), HDL: 48 mg/dL',       status: 'Completed', technicianName: 'Rajan Yadav' },
  { id: 'lr3',  patientId: 'p7',  doctorId: 'd1', testName: 'HbA1c',                        date: '2026-11-07', result: '7.8% — Needs improvement. Target < 7%',                  status: 'Completed', technicianName: 'Nisha Kulkarni' },
  { id: 'lr4',  patientId: 'p7',  doctorId: 'd1', testName: 'Fasting Blood Glucose',        date: '2026-11-07', result: '168 mg/dL — High',                                        status: 'Critical',  technicianName: 'Nisha Kulkarni' },
  { id: 'lr5',  patientId: 'p11', doctorId: 'd1', testName: 'ECG (12-Lead)',                date: '2026-11-10', result: 'ST elevation in V1-V4. STEMI confirmed.',                 status: 'Critical',  technicianName: 'Deepak Sharma' },
  { id: 'lr6',  patientId: 'p11', doctorId: 'd1', testName: 'Troponin I',                   date: '2026-11-10', result: '12.4 ng/mL — Significantly Elevated (Critical)',          status: 'Critical',  technicianName: 'Deepak Sharma' },
  { id: 'lr7',  patientId: 'p12', doctorId: 'd6', testName: 'Breast Biopsy Report',         date: '2026-11-08', result: 'Invasive ductal carcinoma, ER+, PR+, HER2-',              status: 'Completed', technicianName: 'Preet Ahuja' },
  { id: 'lr8',  patientId: 'p12', doctorId: 'd6', testName: 'CA 125 Tumour Marker',         date: '2026-11-08', result: '48.6 U/mL — Elevated',                                   status: 'Completed', technicianName: 'Preet Ahuja' },
  { id: 'lr9',  patientId: 'p5',  doctorId: 'd4', testName: 'Lumbar Spine MRI',             date: '2026-11-05', result: 'L4-L5 disc herniation with nerve root compression',      status: 'Completed', technicianName: 'Ashok Mehta' },
  { id: 'lr10', patientId: 'p2',  doctorId: 'd2', testName: 'Brain MRI',                    date: '2026-11-02', result: 'No acute intracranial abnormality. Normal study.',        status: 'Completed', technicianName: 'Nisha Kulkarni' },
  { id: 'lr11', patientId: 'p4',  doctorId: 'd5', testName: 'Skin Patch Test',              date: '2026-11-04', result: 'Positive reaction to nickel and fragrance mix',           status: 'Completed', technicianName: 'Rajan Yadav' },
  { id: 'lr12', patientId: 'p3',  doctorId: 'd3', testName: 'Blood Culture',                date: '2026-11-03', result: 'Pending — Report expected in 48 hours',                  status: 'Pending',   technicianName: 'Ashok Mehta' },
];

export const MOCK_WARDS: Ward[] = [
  { id: 'w1', name: 'Cardiology Ward',  type: 'General',       totalBeds: 20, occupiedBeds: 14, floor: 2, incharge: 'Dr. Rajesh Kumar' },
  { id: 'w2', name: 'Orthopedic Ward', type: 'General',       totalBeds: 16, occupiedBeds: 10, floor: 3, incharge: 'Dr. Sunita Gupta' },
  { id: 'w3', name: 'ICU',             type: 'ICU',           totalBeds: 10, occupiedBeds: 8,  floor: 1, incharge: 'Dr. Anjali Desai' },
  { id: 'w4', name: 'Oncology Ward',   type: 'General',       totalBeds: 12, occupiedBeds: 7,  floor: 4, incharge: 'Dr. Meera Iyer' },
  { id: 'w5', name: 'Private Suite A', type: 'Private',       totalBeds: 8,  occupiedBeds: 4,  floor: 5, incharge: 'Head Nurse Anjali' },
  { id: 'w6', name: 'Emergency',       type: 'Emergency',     totalBeds: 15, occupiedBeds: 6,  floor: 0, incharge: 'Dr. Anjali Desai' },
  { id: 'w7', name: 'Pediatric Ward',  type: 'General',       totalBeds: 14, occupiedBeds: 5,  floor: 2, incharge: 'Dr. Amit Patel' },
  { id: 'w8', name: 'Semi-Private B',  type: 'Semi-Private',  totalBeds: 20, occupiedBeds: 12, floor: 3, incharge: 'Head Nurse Priya' },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Emergency Admission', message: 'Ravi Shankar Rao admitted to ICU-02 — Cardiac emergency', type: 'error', time: '2 hrs ago', read: false, targetRole: 'all' },
  { id: 'n2', title: 'Lab Report Ready', message: 'HbA1c report for Manish Tiwari is now available', type: 'success', time: '3 hrs ago', read: false, targetRole: 'doctor' },
  { id: 'n3', title: 'Appointment Reminder', message: 'You have 3 appointments scheduled for tomorrow', type: 'info', time: '5 hrs ago', read: true, targetRole: 'doctor' },
  { id: 'n4', title: 'Bill Overdue', message: 'Bill for Suresh Raina (₹12,700) is pending payment', type: 'warning', time: '6 hrs ago', read: false, targetRole: 'admin' },
  { id: 'n5', title: 'New Prescription', message: 'Dr. Rajesh Kumar issued a new prescription for you', type: 'success', time: '1 day ago', read: false, targetRole: 'patient' },
  { id: 'n6', title: 'Ward Capacity Alert', message: 'ICU is at 80% capacity — 8/10 beds occupied', type: 'warning', time: '1 day ago', read: true, targetRole: 'admin' },
];

export const MOCK_FEEDBACKS: Feedback[] = [
  { id: 'f1', userName: 'Dr. Rajesh Kumar',   userRole: 'Cardiologist',            comment: 'The patient management module is very detailed. Tracking history with just a few clicks has transformed our workflow significantly.', rating: 5, imageUrl: 'https://picsum.photos/seed/doctor1/200/200', date: '2026-11-01' },
  { id: 'f2', userName: 'Sunita Verma',        userRole: 'Receptionist',             comment: 'The search and filter features are lifesavers when we have a long queue of patients. Very intuitive and fast.', rating: 5, imageUrl: 'https://picsum.photos/seed/staff1/200/200', date: '2026-11-02' },
  { id: 'f3', userName: 'Ramesh Agarwal',      userRole: 'Hospital Administrator',   comment: 'MediFlow provides the best analytics dashboard I have seen. Data-driven decisions are now a daily reality for us.', rating: 4, imageUrl: 'https://picsum.photos/seed/admin1/200/200', date: '2026-11-03' },
  { id: 'f4', userName: 'Dr. Sunita Gupta',    userRole: 'Orthopedic Surgeon',       comment: 'Appointment scheduling is seamless. My patients love the clarity and the staff loves the efficiency it brings.', rating: 5, imageUrl: 'https://picsum.photos/seed/doctor2/200/200', date: '2026-11-04' },
  { id: 'f5', userName: 'Arjun Mehta',         userRole: 'Patient',                  comment: 'I can view my prescriptions, lab reports and upcoming appointments all in one place. Excellent experience!', rating: 5, imageUrl: 'https://picsum.photos/seed/patient1/200/200', date: '2026-11-05' },
  { id: 'f6', userName: 'Dr. Meera Iyer',      userRole: 'Oncologist',               comment: 'The lab report integration is a game changer. I get real-time critical alerts which helps me respond faster.', rating: 5, imageUrl: 'https://picsum.photos/seed/doctor3/200/200', date: '2026-11-06' },
  { id: 'f7', userName: 'Dr. Sanjay Reddy',    userRole: 'Psychiatrist',             comment: 'Role-based access means I only see what I need to see. Very well designed for multi-specialty hospitals.', rating: 5, imageUrl: 'https://picsum.photos/seed/doctor4/200/200', date: '2026-11-07' },
  { id: 'f8', userName: 'Deepika Nair',        userRole: 'Patient',                  comment: 'Booking my follow-up appointments is now so easy. The interface is clean and very user-friendly.', rating: 4, imageUrl: 'https://picsum.photos/seed/patient2/200/200', date: '2026-11-08' },
  { id: 'f9', userName: 'Pooja Nambiar',       userRole: 'Receptionist',             comment: 'Billing transparency has eliminated manual errors completely. The finance team is very happy with the reports.', rating: 4, imageUrl: 'https://picsum.photos/seed/staff2/200/200', date: '2026-11-09' },
  { id: 'f10', userName: 'Dr. Anjali Desai',   userRole: 'Surgeon',                  comment: 'A polished, modern platform that works reliably. Highly recommended for any medical facility of any size.', rating: 5, imageUrl: 'https://picsum.photos/seed/doctor5/200/200', date: '2026-11-10' },
];
