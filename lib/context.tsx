// @ts-nocheck
'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { Patient, Appointment, User, ActivityItem, MedicalHistoryEvent, ClinicalNote, VitalSigns } from './types';
import { useAuth, getMappedRole } from './auth-context';
import { api, endpoints } from './api';
import toast from 'react-hot-toast';
import { normalizePatientData } from './utils';




const normalizeRole = (role: any) => {
  if (!role) return 'receptionist';

  const r = String(role).toLowerCase();

  if (r.includes('doctor')) return 'doctor';
  if (r.includes('admin')) return 'admin';

  return 'receptionist';
};

const normalizeUser = (u: any): User => ({
  id: String(u.id),
  name: `${u.first_name} ${u.last_name}`,
  role: normalizeRole(u.role),
  email: u.email,
});



const toId = (v: any) => String(v);


interface AppContextType {
  // User
  user: User | null;
  
  // Patients
  patients: Patient[];
  patientsLoading: boolean;
  getPatientById: (id: string) => Patient | undefined;
  addPatient: (patient: Partial<Patient>) => Promise<void>;
  updatePatient: (id: string, patient: Partial<Patient>) => Promise<void>;
  deletePatient: (id: string) => Promise<void>;
  searchPatients: (query: string) => Patient[];
  refreshPatients: () => Promise<void>;
  
  // Appointments
  appointments: Appointment[];
  appointmentsLoading: boolean;
  getAppointmentById: (id: string) => Appointment | undefined;
  getAppointmentsByDate: (date: string) => Appointment[];
  getAppointmentsByPatient: (patientId: string) => Appointment[];
  getTodayAppointments: () => Appointment[];
  addAppointment: (appointment: Partial<Appointment>) => Promise<void>;
  updateAppointment: (id: string, appointment: Partial<Appointment>) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
  cancelAppointment: (id: string, reason?: string) => Promise<void>;
  rescheduleAppointment: (id: string, newDate: string, newTime: string) => Promise<void>;
  refreshAppointments: () => Promise<void>;
  
  // Activities
  activities: ActivityItem[];
  activitiesLoading: boolean;
  addActivity: (activity: Partial<ActivityItem>) => Promise<void>;
  refreshActivities: () => Promise<void>;
  
  // Users (Staff)
  users: User[];
  usersLoading: boolean;
  getUserById: (id: string) => User | undefined;
  addUser: (user: Partial<User>) => Promise<void>;
  updateUser: (id: string, user: Partial<User>) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  searchUsers: (query: string) => User[];
  refreshUsers: () => Promise<void>;
  
  // Medical History
  medicalHistory: MedicalHistoryEvent[];
  medicalHistoryLoading: boolean;
  getMedicalHistoryByPatient: (patientId: string) => MedicalHistoryEvent[];
  addMedicalHistoryEvent: (event: Partial<MedicalHistoryEvent>) => Promise<void>;
  refreshMedicalHistory: (patientId: string) => Promise<void>;
  
  // Clinical Notes
  clinicalNotes: ClinicalNote[];
  clinicalNotesLoading: boolean;
  getClinicalNotesByPatient: (patientId: string) => ClinicalNote[];
  getClinicalNoteById: (id: string) => ClinicalNote | undefined;
  addClinicalNote: (note: Partial<ClinicalNote>) => Promise<void>;
  updateClinicalNote: (id: string, note: Partial<ClinicalNote>) => Promise<void>;
  deleteClinicalNote: (id: string) => Promise<void>;
  refreshClinicalNotes: () => Promise<void>;
  
  // Vital Signs
  vitalSigns: VitalSigns[];
  vitalSignsLoading: boolean;
  getVitalSignsByPatient: (patientId: string) => VitalSigns[];
  getVitalSignsById: (id: string) => VitalSigns | undefined;
  addVitalSigns: (vitalSigns: Partial<VitalSigns>) => Promise<void>;
  deleteVitalSigns: (id: string) => Promise<void>;
  refreshVitalSigns: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const authContext = useAuth();
  const [user, setUser] = useState<User | null>(null);
  
  // State for data and loading
  const [patients, setPatients] = useState<Patient[]>([]);
  const [patientsLoading, setPatientsLoading] = useState(false);
  
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [appointmentsLoading, setAppointmentsLoading] = useState(false);
  
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [activitiesLoading, setActivitiesLoading] = useState(false);
  
  const [users, setUsers] = useState<User[]>([]);
  const [usersLoading, setUsersLoading] = useState(false);
  
  const [medicalHistory, setMedicalHistory] = useState<MedicalHistoryEvent[]>([]);
  const [medicalHistoryLoading, setMedicalHistoryLoading] = useState(false);
  
  const [clinicalNotes, setClinicalNotes] = useState<ClinicalNote[]>([]);
  const [clinicalNotesLoading, setClinicalNotesLoading] = useState(false);
  
  const [vitalSigns, setVitalSigns] = useState<VitalSigns[]>([]);
  const [vitalSignsLoading, setVitalSignsLoading] = useState(false);

  // Sync user from auth context
  useEffect(() => {
    if (authContext.user) {
      const mappedUser: User = {
        id: authContext.user.id,
        name: `${authContext.user.first_name} ${authContext.user.last_name}`,
        email: authContext.user.email,
        role: getMappedRole(authContext.user.role) as 'doctor' | 'receptionist' | 'admin',
        status: 'active',
        createdAt: authContext.user.created_at,
        phone: authContext.user.phone_number || undefined,
      };
      setUser(mappedUser);
    } else {
      setUser(null);
    }
  }, [authContext.user]);

  // Load initial data when user is authenticated
  useEffect(() => {
    if (authContext.isAuthenticated && !authContext.isLoading) {
      refreshPatients();
      refreshAppointments();
      refreshActivities();
      refreshClinicalNotes();
      refreshVitalSigns();
      
      refreshUsers();
    }
  }, [authContext.isAuthenticated, authContext.isLoading, user?.role]);

  // ===== PATIENT FUNCTIONS =====



  const refreshPatients = useCallback(async () => {
    try {
      setPatientsLoading(true);
      const data = await api.get<any>(endpoints.patients.list);
      
      const rawPatients = data.results || data || [];
      const normalizedPatients = rawPatients.map(normalizePatientData);
      
      console.log('Raw patients:', rawPatients[0]); // Debug
      console.log('Normalized patients:', normalizedPatients[0]); // Debug
      
      setPatients(normalizedPatients);
    } catch (error: any) {
      console.error('Error fetching patients:', error);
      toast.error('Failed to load patients');
    } finally {
      setPatientsLoading(false);
    }
  }, []);


  const getPatientById = useCallback((id: string) => {
    return patients.find(p => p.id === id);
  }, [patients]);

  const addPatient = useCallback(async (patient: Partial<Patient>) => {
    try {
      // Transform frontend format to backend format
      const backendData: any = {};
      
      if (patient.firstName !== undefined) backendData.first_name = patient.firstName;
      if (patient.lastName !== undefined) backendData.last_name = patient.lastName;
      if (patient.dateOfBirth !== undefined) backendData.date_of_birth = patient.dateOfBirth;
      if (patient.age !== undefined) backendData.age = patient.age;
      if (patient.gender !== undefined) backendData.gender = patient.gender;
      if (patient.phone !== undefined) backendData.phone = patient.phone;
      if (patient.email !== undefined) backendData.email = patient.email;
      if (patient.status !== undefined) backendData.status = patient.status;
      
      // Transform address object to backend format
      if (patient.address) {
        backendData.address = patient.address.street || '';
        backendData.city = patient.address.city || '';
        backendData.state = patient.address.province || '';
        backendData.postal_code = patient.address.postalCode || '';
      }
      
      // Transform emergency contact
      if (patient.emergencyContact) {
        backendData.emergency_contact_name = patient.emergencyContact.name || '';
        backendData.emergency_contact_phone = patient.emergencyContact.phone || '';
        backendData.emergency_contact_relationship = patient.emergencyContact.relationship || '';
      }
      
      // Transform medical aid
      if (patient.medicalAid) {
        backendData.medical_aid_provider = patient.medicalAid.provider || '';
        backendData.medical_aid_number = patient.medicalAid.memberNumber || '';
        backendData.medical_aid_plan = patient.medicalAid.plan || '';
      }
      
      const data = await api.post<Patient>(endpoints.patients.create, backendData);
      setPatients(prev => [...prev, data]);
      toast.success('Patient registered successfully');
      await refreshPatients();
    } catch (error: any) {
      console.error('Error adding patient:', error);
      toast.error(error.message || 'Failed to register patient');
      throw error;
    }
  }, [refreshPatients]);

  const updatePatient = useCallback(async (id: string, patient: Partial<Patient>) => {
    try {
      // Transform frontend format to backend format
      const backendData: any = {};
      
      if (patient.firstName !== undefined) backendData.first_name = patient.firstName;
      if (patient.lastName !== undefined) backendData.last_name = patient.lastName;
      if (patient.dateOfBirth !== undefined) backendData.date_of_birth = patient.dateOfBirth;
      if (patient.age !== undefined) backendData.age = patient.age;
      if (patient.gender !== undefined) backendData.gender = patient.gender;
      if (patient.phone !== undefined) backendData.phone = patient.phone;
      if (patient.email !== undefined) backendData.email = patient.email;
      if (patient.status !== undefined) backendData.status = patient.status;
      
      // Transform address object to backend format
      if (patient.address) {
        backendData.address = patient.address.street || '';
        backendData.city = patient.address.city || '';
        backendData.state = patient.address.province || '';
        backendData.postal_code = patient.address.postalCode || '';
      }
      
      // Transform emergency contact
      if (patient.emergencyContact) {
        backendData.emergency_contact_name = patient.emergencyContact.name || '';
        backendData.emergency_contact_phone = patient.emergencyContact.phone || '';
        backendData.emergency_contact_relationship = patient.emergencyContact.relationship || '';
      }
      
      // Transform medical aid
      if (patient.medicalAid) {
        backendData.medical_aid_provider = patient.medicalAid.provider || '';
        backendData.medical_aid_number = patient.medicalAid.memberNumber || '';
        backendData.medical_aid_plan = patient.medicalAid.plan || '';
      }
      
      const data = await api.put<Patient>(endpoints.patients.update(id), backendData);
      setPatients(prev => prev.map(p => p.id === id ? data : p));
      toast.success('Patient updated successfully');
      await refreshPatients();
    } catch (error: any) {
      console.error('Error updating patient:', error);
      toast.error(error.message || 'Failed to update patient');
      throw error;
    }
  }, [refreshPatients]);

  const deletePatient = useCallback(async (id: string) => {
    try {
      await api.delete(endpoints.patients.delete(id));
      setPatients(prev => prev.filter(p => p.id !== id));
      toast.success('Patient deleted successfully');
    } catch (error: any) {
      console.error('Error deleting patient:', error);
      toast.error(error.message || 'Failed to delete patient');
      throw error;
    }
  }, []);

  const searchPatients = useCallback((query: string) => {
    const lowerQuery = query.toLowerCase();
    return patients.filter(p => 
      p.firstName?.toLowerCase().includes(lowerQuery) ||
      p.lastName?.toLowerCase().includes(lowerQuery) ||
      p.id?.toLowerCase().includes(lowerQuery) ||
      p.phone?.toLowerCase().includes(lowerQuery) ||
      p.email?.toLowerCase().includes(lowerQuery)
    );
  }, [patients]);




  const normalizeAppointment = (a: any): Appointment => ({
    id: String(a.id),
    appointmentNumber: a.appointment_number,
    patientId: String(a.patient_id || a.patient || a.patientId),
    patientName: a.patient_name, // NEW: Get patient name from API
    doctorId: String(a.doctor_id || a.doctor || a.doctorId),
    doctorName: a.doctor_name, // NEW: Get doctor name from API
    date: a.date,
    time: a.time,
    duration: a.duration_minutes || a.duration || 30,
    type: a.type,
    status: a.status,
    reason: a.reason,
    notes: a.notes || '',
    // Additional fields
    checkedInAt: a.checked_in_at,
    startedAt: a.started_at,
    completedAt: a.completed_at,
    cancelledAt: a.cancelled_at,
    cancellationReason: a.cancellation_reason,
    isRescheduled: a.is_rescheduled,
    originalDate: a.original_date,
    originalTime: a.original_time,
    rescheduleReason: a.reschedule_reason,
    rescheduleCount: a.reschedule_count,
    createdAt: a.created_at || a.createdAt,
    updatedAt: a.updated_at,
  });
  // ===== APPOINTMENT FUNCTIONS =====
  const refreshAppointments = useCallback(async () => {
    try {
      setAppointmentsLoading(true);
      const data = await api.get<any>(endpoints.appointments.list);
      const rawAppointments = data.results || data || [];
      setAppointments(rawAppointments.map(normalizeAppointment));

    } catch (error: any) {
      console.error('Error fetching appointments:', error);
      toast.error('Failed to load appointments');
    } finally {
      setAppointmentsLoading(false);
    }
  }, []);

  const getAppointmentById = useCallback((id: string) => {
    return appointments.find(a => a.id === id);
  }, [appointments]);

  const getAppointmentsByDate = useCallback((date: string) => {
    return appointments.filter(a => a.date === date);
  }, [appointments]);

  const getAppointmentsByPatient = useCallback((patientId: string) => {
    return appointments.filter(a => a.patientId === patientId);
  }, [appointments]);

  const getTodayAppointments = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    return appointments.filter(a => a.date === today);
  }, [appointments]);


  const addAppointment = useCallback(async (appointment: Partial<Appointment>) => {
    try {
      // Transform frontend format to backend format
      const backendData: any = {
        patient_id: appointment.patientId,  // Backend expects patient_id
        doctor_id: appointment.doctorId,    // Backend expects doctor_id
        date: appointment.date,
        time: appointment.time,
        duration_minutes: appointment.duration || 30,
        type: appointment.type,
        reason: appointment.reason,
        notes: appointment.notes || '',
      };
  
      console.log('Sending appointment data:', backendData);
      
      const data = await api.post<any>(endpoints.appointments.create, backendData);
      const transformedAppt = normalizeAppointment(data);
      setAppointments(prev => [...prev, transformedAppt]);
      toast.success('Appointment created successfully');
      await refreshAppointments();
    } catch (error: any) {
      console.error('Error adding appointment:', error);
      toast.error(error.message || 'Failed to create appointment');
      throw error;
    }
  }, [refreshAppointments]);

  const updateAppointment = useCallback(async (id: string, appointment: Partial<Appointment>) => {
    try {
      // Transform frontend format to backend format
      const backendData: any = {};
      
      // Note: patient_id and doctor_id cannot be updated per backend serializer
      if (appointment.date !== undefined) backendData.date = appointment.date;
      if (appointment.time !== undefined) backendData.time = appointment.time;
      if (appointment.duration !== undefined) backendData.duration_minutes = appointment.duration;
      if (appointment.type !== undefined) backendData.type = appointment.type;
      if (appointment.reason !== undefined) backendData.reason = appointment.reason;
      if (appointment.notes !== undefined) backendData.notes = appointment.notes;
      if (appointment.status !== undefined) backendData.status = appointment.status;
      
      const data = await api.put<any>(endpoints.appointments.update(id), backendData);
      // const transformedAppt = transformAppointment(data);
      const transformedAppt = normalizeAppointment(data);
      setAppointments(prev => prev.map(a => a.id === id ? transformedAppt : a));
      toast.success('Appointment updated successfully');
      await refreshAppointments();
    } catch (error: any) {
      console.error('Error updating appointment:', error);
      toast.error(error.message || 'Failed to update appointment');
      throw error;
    }
  }, [refreshAppointments]);

  const cancelAppointment = useCallback(async (id: string, reason?: string) => {
    try {
      await api.post(endpoints.appointments.cancel(id), { cancellation_reason: reason });
      toast.success('Appointment cancelled successfully');
      await refreshAppointments();
    } catch (error: any) {
      console.error('Error cancelling appointment:', error);
      toast.error(error.message || 'Failed to cancel appointment');
      throw error;
    }
  }, [refreshAppointments]);

  const rescheduleAppointment = useCallback(async (id: string, newDate: string, newTime: string) => {
    try {
      await api.post(endpoints.appointments.reschedule(id), { 
        new_date: newDate, 
        new_time: newTime 
      });
      toast.success('Appointment rescheduled successfully');
      await refreshAppointments();
    } catch (error: any) {
      console.error('Error rescheduling appointment:', error);
      toast.error(error.message || 'Failed to reschedule appointment');
      throw error;
    }
  }, [refreshAppointments]);

  const deleteAppointment = useCallback(async (id: string) => {
    try {
      await api.delete(endpoints.appointments.delete(id));
      setAppointments(prev => prev.filter(a => a.id !== id));
      toast.success('Appointment deleted successfully');
      await refreshAppointments();
    } catch (error: any) {
      console.error('Error deleting appointment:', error);
      toast.error(error.message || 'Failed to delete appointment');
      throw error;
    }
  }, [refreshAppointments]);

  // ===== ACTIVITY FUNCTIONS =====
  const refreshActivities = useCallback(async () => {
    try {
      setActivitiesLoading(true);
      const data = await api.get<any>(endpoints.activities.recent);
      setActivities(data.results || data || []);
    } catch (error: any) {
      console.error('Error fetching activities:', error);
    } finally {
      setActivitiesLoading(false);
    }
  }, []);

  const addActivity = useCallback(async (activity: Partial<ActivityItem>) => {
    try {
      await api.post(endpoints.activities.create, activity);
      await refreshActivities();
    } catch (error: any) {
      console.error('Error adding activity:', error);
    }
  }, [refreshActivities]);

  // ===== USER/STAFF FUNCTIONS =====
  const refreshUsers = useCallback(async () => {
    try {
      setUsersLoading(true);
      const data = await api.get<any>(endpoints.staff.list);
      const rawUsers = data.results || data || [];
      setUsers(rawUsers.map(normalizeUser));
    } catch (error: any) {
      console.error('Error fetching users:', error);
      toast.error('Failed to load staff');
    } finally {
      setUsersLoading(false);
    }
  }, []);


  const getUserById = useCallback((id: string) => {
    return users.find(u => u.id === id);
  }, [users]);

  const addUser = useCallback(async (userData: Partial<User>) => {
    try {
      const data = await api.post<User>(endpoints.staff.create, userData);
      setUsers(prev => [...prev, data]);
      toast.success('Staff member added successfully');
      await refreshUsers();
    } catch (error: any) {
      console.error('Error adding user:', error);
      toast.error(error.message || 'Failed to add staff member');
      throw error;
    }
  }, [refreshUsers]);

  const updateUser = useCallback(async (id: string, userData: Partial<User>) => {
    try {
      const data = await api.put<User>(endpoints.staff.update(id), userData);
      setUsers(prev => prev.map(u => u.id === id ? data : u));
      toast.success('Staff member updated successfully');
      await refreshUsers();
    } catch (error: any) {
      console.error('Error updating user:', error);
      toast.error(error.message || 'Failed to update staff member');
      throw error;
    }
  }, [refreshUsers]);

  const deleteUser = useCallback(async (id: string) => {
    try {
      await api.delete(endpoints.staff.delete(id));
      setUsers(prev => prev.filter(u => u.id !== id));
      toast.success('Staff member deleted successfully');
    } catch (error: any) {
      console.error('Error deleting user:', error);
      toast.error(error.message || 'Failed to delete staff member');
      throw error;
    }
  }, []);

  const searchUsers = useCallback((query: string) => {
    const lowerQuery = query.toLowerCase();
    return users.filter(u => 
      u.name?.toLowerCase().includes(lowerQuery) ||
      u.email?.toLowerCase().includes(lowerQuery) ||
      u.phone?.toLowerCase().includes(lowerQuery) ||
      u.role?.toLowerCase().includes(lowerQuery)
    );
  }, [users]);

  // ===== MEDICAL HISTORY FUNCTIONS =====
  const refreshMedicalHistory = useCallback(async (patientId: string) => {
    try {
      setMedicalHistoryLoading(true);
      const data = await api.get<any>(endpoints.patients.medicalHistory(patientId));
      setMedicalHistory(data.results || data || []);
    } catch (error: any) {
      console.error('Error fetching medical history:', error);
    } finally {
      setMedicalHistoryLoading(false);
    }
  }, []);

  const getMedicalHistoryByPatient = useCallback((patientId: string) => {
    return medicalHistory.filter(mh => mh.patientId === patientId);
  }, [medicalHistory]);

  const addMedicalHistoryEvent = useCallback(async (event: Partial<MedicalHistoryEvent>) => {
    try {
      toast.success('Medical history updated');
      if (event.patientId) {
        await refreshMedicalHistory(event.patientId);
      }
    } catch (error: any) {
      console.error('Error adding medical history event:', error);
      toast.error('Failed to add medical history event');
      throw error;
    }
  }, [refreshMedicalHistory]);

  // ===== CLINICAL NOTES FUNCTIONS =====
  const refreshClinicalNotes = useCallback(async () => {
    try {
      setClinicalNotesLoading(true);
      const data = await api.get<any>(endpoints.clinicalNotes.list);
      setClinicalNotes(data.results || data || []);
    } catch (error: any) {
      console.error('Error fetching clinical notes:', error);
    } finally {
      setClinicalNotesLoading(false);
    }
  }, []);

  const getClinicalNotesByPatient = useCallback((patientId: string) => {
    return clinicalNotes.filter(cn => cn.patientId === patientId);
  }, [clinicalNotes]);

  const getClinicalNoteById = useCallback((id: string) => {
    return clinicalNotes.find(cn => cn.id === id);
  }, [clinicalNotes]);

  const addClinicalNote = useCallback(async (note: Partial<ClinicalNote>) => {
    try {
      // Transform frontend format to backend format if needed
      const backendData: any = { ...note };
      
      if (note.patientId !== undefined) backendData.patient_id = note.patientId;
      if (note.doctorId !== undefined) backendData.doctor_id = note.doctorId;
      
      const data = await api.post<ClinicalNote>(endpoints.clinicalNotes.create, backendData);
      setClinicalNotes(prev => [...prev, data]);
      toast.success('Clinical note added successfully');
      await refreshClinicalNotes();
    } catch (error: any) {
      console.error('Error adding clinical note:', error);
      toast.error(error.message || 'Failed to add clinical note');
      throw error;
    }
  }, [refreshClinicalNotes]);

  const updateClinicalNote = useCallback(async (id: string, note: Partial<ClinicalNote>) => {
    try {
      // Transform frontend format to backend format if needed
      const backendData: any = { ...note };
      
      if (note.patientId !== undefined) backendData.patient_id = note.patientId;
      if (note.doctorId !== undefined) backendData.doctor_id = note.doctorId;
      
      const data = await api.put<ClinicalNote>(endpoints.clinicalNotes.update(id), backendData);
      setClinicalNotes(prev => prev.map(cn => cn.id === id ? data : cn));
      toast.success('Clinical note updated successfully');
      await refreshClinicalNotes();
    } catch (error: any) {
      console.error('Error updating clinical note:', error);
      toast.error(error.message || 'Failed to update clinical note');
      throw error;
    }
  }, [refreshClinicalNotes]);

  const deleteClinicalNote = useCallback(async (id: string) => {
    try {
      await api.delete(endpoints.clinicalNotes.delete(id));
      setClinicalNotes(prev => prev.filter(cn => cn.id !== id));
      toast.success('Clinical note deleted successfully');
      await refreshClinicalNotes();
    } catch (error: any) {
      console.error('Error deleting clinical note:', error);
      toast.error(error.message || 'Failed to delete clinical note');
      throw error;
    }
  }, [refreshClinicalNotes]);

  // ===== VITAL SIGNS FUNCTIONS =====
  const refreshVitalSigns = useCallback(async () => {
    try {
      setVitalSignsLoading(true);
      const data = await api.get<any>(endpoints.vitalSigns.list);
      setVitalSigns(data.results || data || []);
    } catch (error: any) {
      console.error('Error fetching vital signs:', error);
    } finally {
      setVitalSignsLoading(false);
    }
  }, []);

  const getVitalSignsByPatient = useCallback((patientId: string) => {
    return vitalSigns.filter(vs => vs.patientId === patientId);
  }, [vitalSigns]);

  const getVitalSignsById = useCallback((id: string) => {
    return vitalSigns.find(vs => vs.id === id);
  }, [vitalSigns]);

  const addVitalSigns = useCallback(async (vitalSignsData: any) => {
    try {
      // The backend expects 'patient' field (UUID), not 'patient_id'
      const backendData: any = { ...vitalSignsData };
      
      // Ensure we have patient field
      if (backendData.patientId && !backendData.patient) {
        backendData.patient = backendData.patientId;
        delete backendData.patientId;
      }
      
      // Remove undefined appointment to avoid validation errors
      if (backendData.appointment === undefined || backendData.appointment === null) {
        delete backendData.appointment;
      }
      
      const data = await api.post<any>(endpoints.vitalSigns.create, backendData);
      setVitalSigns(prev => [...prev, data]);
      toast.success('Vital signs recorded successfully');
      await refreshVitalSigns();
    } catch (error: any) {
      console.error('Error adding vital signs:', error);
      toast.error(error.message || 'Failed to record vital signs');
      throw error;
    }
  }, [refreshVitalSigns]);

  const deleteVitalSigns = useCallback(async (id: string) => {
    try {
      await api.delete(endpoints.vitalSigns.detail(id));
      setVitalSigns(prev => prev.filter(vs => vs.id !== id));
      toast.success('Vital signs record deleted successfully');
      await refreshVitalSigns();
    } catch (error: any) {
      console.error('Error deleting vital signs:', error);
      toast.error(error.message || 'Failed to delete vital signs record');
      throw error;
    }
  }, [refreshVitalSigns]);

  const value: AppContextType = {
    user,
    patients,
    patientsLoading,
    getPatientById,
    addPatient,
    updatePatient,
    deletePatient,
    searchPatients,
    refreshPatients,
    appointments,
    appointmentsLoading,
    getAppointmentById,
    getAppointmentsByDate,
    getAppointmentsByPatient,
    getTodayAppointments,
    addAppointment,
    updateAppointment,
    deleteAppointment,
    cancelAppointment,
    rescheduleAppointment,
    refreshAppointments,
    activities,
    activitiesLoading,
    addActivity,
    refreshActivities,
    users,
    usersLoading,
    getUserById,
    addUser,
    updateUser,
    deleteUser,
    searchUsers,
    refreshUsers,
    medicalHistory,
    medicalHistoryLoading,
    getMedicalHistoryByPatient,
    addMedicalHistoryEvent,
    refreshMedicalHistory,
    clinicalNotes,
    clinicalNotesLoading,
    getClinicalNotesByPatient,
    getClinicalNoteById,
    addClinicalNote,
    updateClinicalNote,
    deleteClinicalNote,
    refreshClinicalNotes,
    vitalSigns,
    vitalSignsLoading,
    getVitalSignsByPatient,
    getVitalSignsById,
    addVitalSigns,
    deleteVitalSigns,
    refreshVitalSigns,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}



