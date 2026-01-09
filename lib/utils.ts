import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
 
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const remainingSeconds = seconds % 60

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`
}





/**
 * Normalizes backend patient data (snake_case) to frontend format (camelCase)
 * This ensures data displays correctly even when backend uses different naming
 */
export function normalizePatientData(backendData: any): any {
  if (!backendData) return null;

  console.log('Normalizing patient data:', backendData);

  const normalized = {
    // Keep original fields
    ...backendData,
    
    // Basic Info - handle both formats
    id: backendData.id,
    firstName: backendData.firstName || backendData.first_name || '',
    lastName: backendData.lastName || backendData.last_name || '',
    dateOfBirth: backendData.dateOfBirth || backendData.date_of_birth || '',
    age: backendData.age,
    gender: backendData.gender || '',
    phone: backendData.phone || '',
    email: backendData.email || '',
    status: backendData.status || 'active',
    
    // Medical Aid - prioritize nested object, fallback to flat fields
    medicalAid: backendData.medicalAid || (
      (backendData.medical_aid_provider || 
       backendData.medical_aid_number || 
       backendData.medical_aid_plan) ? {
        provider: backendData.medical_aid_provider || '',
        memberNumber: backendData.medical_aid_number || backendData.member_number || '',
        plan: backendData.medical_aid_plan || '',
      } : null
    ),
    
    // Emergency Contact - prioritize nested object, fallback to flat fields
    emergencyContact: backendData.emergencyContact || (
      (backendData.emergency_contact_name || 
       backendData.emergency_contact_phone || 
       backendData.emergency_contact_relationship) ? {
        name: backendData.emergency_contact_name || '',
        relationship: backendData.emergency_contact_relationship || '',
        phone: backendData.emergency_contact_phone || '',
      } : null
    ),
    
    // Address - prioritize nested object, fallback to flat fields
    address: backendData.address || (
      (backendData.street || backendData.city || backendData.state || backendData.province) ? {
        street: backendData.street || backendData.address_line1 || '',
        suburb: backendData.suburb || backendData.address_line2 || '',
        city: backendData.city || '',
        province: backendData.province || backendData.state || '',
        postalCode: backendData.postalCode || backendData.postal_code || backendData.zip_code || '',
      } : null
    ),
    
    // Allergies - handle different formats
    allergies: backendData.allergies || 
                (Array.isArray(backendData.allergies_list) ? backendData.allergies_list : []),
    
    // Chronic Conditions - handle different formats
    chronicConditions: backendData.chronicConditions || 
                        backendData.chronic_conditions ||
                        (Array.isArray(backendData.conditions) ? backendData.conditions : []),
    
    // Dates
    registrationDate: backendData.registrationDate || backendData.registration_date || backendData.created_at,
    lastVisit: backendData.lastVisit || backendData.last_visit || 'Never',
  };

  console.log('Normalized patient data:', normalized);
  
  return normalized;
}
