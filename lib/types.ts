// Type definitions for Clinic Management System

export type UserRole = 'doctor' | 'receptionist' | 'admin';
export type AppointmentStatus = 'confirmed' | 'pending' | 'checked_in' | 'completed' | 'cancelled';
export type AppointmentType = 'consultation' | 'follow_up' | 'check_up' | 'emergency' | 'procedure';
export type Gender = 'male' | 'female' | 'other';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  registrationNumber?: string;
  specialty?: string;
  avatar?: string;
  status: 'active' | 'inactive';
  department?: string;
  lastLogin?: string;
  createdAt: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  registrationNumber: string;
  email: string;
  phone: string;
  avatar?: string;
}

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  age: number;
  gender: Gender;
  idNumber?: string;
  phone: string;
  email?: string;
  address?: {
    street?: string;
    suburb?: string;
    city?: string;
    province?: string;
    postalCode?: string;
  };
  medicalAid?: {
    provider: string;
    memberNumber: string;
    plan?: string;
  };
  allergies?: string[];
  chronicConditions?: string[];
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  lastVisit?: string;
  registrationDate: string;
  status: 'active' | 'inactive';
}

// export interface Appointment {
//   id: string;
//   patientId: string;
//   doctorId: string;
//   date: string;
//   time: string;
//   duration: number; // in minutes
//   type: AppointmentType;
//   status: AppointmentStatus;
//   reason?: string;
//   notes?: string;
//   createdAt: string;
//   checkedInAt?: string;
// }

export interface Appointment {
  id: string;
  appointmentNumber?: string;
  patientId: string;
  patientName?: string; // Added: comes from API
  doctorId: string;
  doctorName?: string; // Added: comes from API
  date: string;
  time: string;
  duration: number;
  type: 'consultation' | 'follow_up' | 'check_up' | 'emergency' | 'procedure';
  status: 'pending' | 'confirmed' | 'checked_in' | 'in_progress' | 'completed' | 'cancelled' | 'no_show';
  reason: string;
  notes?: string;
  checkedInAt?: string;
  startedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  cancellationReason?: string;
  isRescheduled?: boolean;
  originalDate?: string;
  originalTime?: string;
  rescheduleReason?: string;
  rescheduleCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ActivityItem {
  id: string;
  type: 'appointment' | 'patient_registered' | 'prescription' | 'note_completed';
  description: string;
  timestamp: string;
  patientName?: string;
  doctorName?: string;
}

export interface DashboardMetrics {
  todaysPatients: number;
  completedToday: number;
  nextAppointment?: {
    time: string;
    patientName: string;
    inMinutes: number;
  };
  pendingNotes: number;
  followUps: number;
}

// Medical History Types
export type MedicalEventType = 
  | 'visit' 
  | 'diagnosis' 
  | 'prescription' 
  | 'lab_test' 
  | 'procedure' 
  | 'vaccination' 
  | 'allergy_recorded'
  | 'note';

export interface MedicalHistoryEvent {
  id: string;
  patientId: string;
  date: string;
  type: MedicalEventType;
  title: string;
  description?: string;
  doctorId?: string;
  doctorName?: string;
  attachments?: string[];
  metadata?: {
    diagnosis?: string;
    medication?: string;
    dosage?: string;
    duration?: string;
    testResults?: string;
    severity?: 'low' | 'medium' | 'high' | 'critical';
    [key: string]: any;
  };
}

// Patient Registration Step Data
export interface PatientRegistrationData {
  // Step 1: Personal Information
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: Gender;
  idNumber: string;
  
  // Step 2: Contact Information
  phone: string;
  email?: string;
  address: {
    street: string;
    suburb: string;
    city: string;
    province: string;
    postalCode: string;
  };
  
  // Step 3: Emergency Contact
  emergencyContact: {
    name: string;
    relationship: string;
    phone: string;
  };
  
  // Step 4: Medical Aid
  medicalAid?: {
    provider: string;
    memberNumber: string;
    plan: string;
  };
  
  // Step 5: Medical History
  allergies: string[];
  chronicConditions: string[];
  currentMedications: string[];
  previousSurgeries: string[];
  
  // Step 6: Review & Consent
  consent: boolean;
  dataProcessingConsent: boolean;
}

// Clinical Notes Types (SOAP Format)
export interface ClinicalNote {
  id: string;
  patientId: string;
  appointmentId?: string;
  doctorId: string;
  doctorName: string;
  date: string;
  // SOAP Format
  subjective: string; // Patient's complaint, symptoms, history
  objective: string; // Physical examination findings, vital signs
  assessment: string; // Diagnosis, differential diagnosis
  plan: string; // Treatment plan, medications, follow-up
  // Additional fields
  chiefComplaint?: string;
  followUpDate?: string;
  prescriptions?: {
    medication: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions?: string;
  }[];
  labOrders?: {
    test: string;
    reason: string;
    urgent: boolean;
  }[];
  createdAt: string;
  updatedAt?: string;
}

// Vital Signs Types
export interface VitalSigns {
  id: string;
  patientId: string;
  appointmentId?: string;
  recordedBy: string; // User ID of person who recorded
  recordedByName: string;
  date: string;
  time: string;
  // Core Vital Signs
  temperature?: {
    value: number; // in Celsius
    method: 'oral' | 'rectal' | 'axillary' | 'tympanic' | 'temporal';
  };
  bloodPressure?: {
    systolic: number; // in mmHg
    diastolic: number; // in mmHg
    position: 'sitting' | 'standing' | 'lying';
  };
  pulse?: {
    rate: number; // beats per minute
    rhythm: 'regular' | 'irregular';
    strength: 'weak' | 'normal' | 'bounding';
  };
  respiratoryRate?: number; // breaths per minute
  oxygenSaturation?: {
    value: number; // percentage
    onRoomAir: boolean;
    oxygenFlow?: number; // L/min if on oxygen
  };
  // Body Measurements
  weight?: {
    value: number; // in kg
    unit: 'kg' | 'lbs';
  };
  height?: {
    value: number; // in cm
    unit: 'cm' | 'inches';
  };
  bmi?: number; // calculated automatically
  // Additional observations
  painLevel?: number; // 0-10 scale
  notes?: string;
  createdAt: string;
}

// Vital Signs Summary for Charts
export interface VitalSignsTrend {
  date: string;
  temperature?: number;
  systolic?: number;
  diastolic?: number;
  pulse?: number;
  respiratoryRate?: number;
  oxygenSaturation?: number;
  weight?: number;
  bmi?: number;
}
