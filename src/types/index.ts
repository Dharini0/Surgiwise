export type Role = 'doctor' | 'patient' | 'rehab' | 'admin' | null;

export interface User {
  id: string;
  name: string;
  role: Role;
  email: string;
  // Doctor fields
  institution?: string;
  specialty?: string;
  department?: string;
  medicalRegId?: string;
  qualifications?: string;
  consultationTimings?: string;
  yearsOfExperience?: string;
  photoUrl?: string;
  // Patient fields
  patientId?: string;
  dateOfBirth?: string;
  contactNumber?: string;
  address?: string;
  emergencyContact?: string;
  age?: string;
  // Rehab fields
  rehabCenterId?: string;
  servicesProvided?: string[];
}

export interface Patient {
  id: string;
  name: string;
  patientId: string;
  surgery: string;
  surgeryDate: string;
  status: 'Recovering' | 'On Track' | 'Needs Attention' | 'Completed';
  lastUpdate: string;
  treatingDoctor: string;
  dateOfBirth: string;
  email: string;
  contactNumber: string;
  recoveryStage: string;
  progressNotes: string[];
  symptoms: string[];
}

export interface Appointment {
  id: string;
  patientName: string;
  patientId: string;
  doctorName: string;
  date: string;
  time: string;
  status: 'Scheduled' | 'Confirmed' | 'Completed' | 'Cancelled' | 'Requested';
  type: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: Role;
  receiverId: string;
  receiverName: string;
  content: string;
  timestamp: string;
  read: boolean;
}

export interface MedicalDocument {
  id: string;
  patientId: string;
  name: string;
  type: 'Discharge Summary' | 'Prescription' | 'Lab Report' | 'Rehab Plan';
  date: string;
  doctorName: string;
  fileData?: string;      // base64 encoded file content
  fileType?: string;      // MIME type e.g. 'application/pdf', 'image/jpeg'
  fileName?: string;      // original filename
}

export interface RehabProgram {
  id: string;
  patientId: string;
  patientName: string;
  surgeryType: string;
  centerName: string;
  therapist: string;
  therapy: string;
  sessions: string;
  exercisePlan: string[];
  progress: number;
  status: 'Active' | 'Completed' | 'Pending';
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorId: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: { id: string; authorName: string; content: string; timestamp: string }[];
  surgeryType: string;
}

export interface RecoveryUpdate {
  id: string;
  patientId: string;
  date: string;
  stage: string;
  notes: string;
  symptoms: string[];
  doctorNotes?: string;
}
