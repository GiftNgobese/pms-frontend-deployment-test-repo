'use client';
export const dynamic = 'force-dynamic';

import { normalizePatientData } from '@/lib/utils';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import LayoutWrapper from '@/components/layout-wrapper';
import Button from '@/components/button';
import Input from '@/components/input';
import Select from '@/components/select';
import Textarea from '@/components/textarea';
import { useApp } from '@/lib/context';
import { api, endpoints } from '@/lib/api';
import { ArrowLeft, RefreshCw, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { set } from 'date-fns';

export default function EditPatientPage() {
  const params = useParams();
  const router = useRouter();
  const patientId = params?.id as string;
  const { updatePatient, refreshPatients } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [patient, setPatient] = useState<any>(null);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: 'male' as 'male' | 'female' | 'other',
    phone: '',
    email: '',
    street: '',
    suburb: '',
    city: '',
    province: '',
    postalCode: '',
    hasMedicalAid: false,
    medicalAidProvider: '',
    memberNumber: '',
    plan: '',
    allergies: '',
    chronicConditions: '',
    emergencyName: '',
    emergencyRelationship: '',
    emergencyPhone: ''
  });


  // Fetch patient data from API
  // useEffect(() => {
  //   const fetchPatient = async () => {
  //     setIsLoading(true);
  //     setError(null);
      
  //     try {
  //       const data = await api.get(endpoints.patients.detail(patientId));
  //       const normalized = normalizePatientData(data);
  //       // setPatient(data);
  //       setPatient(normalized);
  //       console.log('Raw patient data for edit:', data);
        
  //       // Populate form with patient data
  //       setFormData({
  //         firstName: data.first_name || '',
  //         lastName: data.last_name || '',
  //         dateOfBirth: data.date_of_birth || '',
  //         gender: data.gender || 'male',
  //         phone: data.phone || '',
  //         email: data.email || '',
  //         street: data.address || '',
  //         suburb: '',
  //         city: data.city || '',
  //         province: data.state || '',
  //         postalCode: data.postal_code || '',
  //         hasMedicalAid: !!data.medical_aid_provider,
  //         medicalAidProvider: data.medical_aid_provider || '',
  //         memberNumber: data.medical_aid_number || '',
  //         plan: data.medical_aid_plan || '',
  //         allergies: data.allergies?.map((a: any) => a.allergen).join(', ') || '',
  //         chronicConditions: data.conditions?.map((c: any) => c.name).join(', ') || '',
  //         emergencyName: data.emergency_contact_name || '',
  //         emergencyRelationship: data.emergency_contact_relationship || '',
  //         emergencyPhone: data.emergency_contact_phone || ''
  //       });
  //     } catch (error: any) {
  //       console.error('Error fetching patient:', error);
  //       setError(error.message || 'Failed to load patient data');
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  //   if (patientId) {
  //     fetchPatient();
  //   }
  // }, [patientId]);


  useEffect(() => {
    const fetchPatient = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const data = await api.get(endpoints.patients.detail(patientId));
        const normalized = normalizePatientData(data);
        setPatient(normalized);
        
        // ✅ USE NORMALIZED DATA (not raw data)
        setFormData({
          firstName: normalized.firstName || '',
          lastName: normalized.lastName || '',
          dateOfBirth: normalized.dateOfBirth || '',
          gender: normalized.gender || 'male',
          phone: normalized.phone || '',
          email: normalized.email || '',
          street: normalized.address?.street || '',
          suburb: normalized.address?.suburb || '',
          city: normalized.address?.city || '',
          province: normalized.address?.province || '',
          postalCode: normalized.address?.postalCode || '',
          hasMedicalAid: !!normalized.medicalAid?.provider,
          medicalAidProvider: normalized.medicalAid?.provider || '',
          memberNumber: normalized.medicalAid?.memberNumber || '',
          plan: normalized.medicalAid?.plan || '',
          allergies: Array.isArray(normalized.allergies) ? normalized.allergies.join(', ') : '',
          chronicConditions: Array.isArray(normalized.chronicConditions) ? normalized.chronicConditions.join(', ') : '',
          emergencyName: normalized.emergencyContact?.name || '',
          emergencyRelationship: normalized.emergencyContact?.relationship || '',
          emergencyPhone: normalized.emergencyContact?.phone || ''
        });
      } catch (error: any) {
        console.error('Error fetching patient:', error);
        setError(error.message || 'Failed to load patient data');
      } finally {
        setIsLoading(false);
      }
    };
  
    if (patientId) {
      fetchPatient();
    }
  }, [patientId]);




  const calculateAge = (dob: string): number => {
    if (!dob) return 0;
    const today = new Date();
    const birthDate = new Date(dob);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const updatedData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        dateOfBirth: formData.dateOfBirth,
        age: calculateAge(formData.dateOfBirth),
        gender: formData.gender,
        phone: formData.phone,
        email: formData.email,
        address: {
          street: formData.street,
          suburb: formData.suburb,
          city: formData.city,
          province: formData.province,
          postalCode: formData.postalCode
        },
        medicalAid: formData.hasMedicalAid ? {
          provider: formData.medicalAidProvider,
          memberNumber: formData.memberNumber,
          plan: formData.plan
        } : undefined,
        emergencyContact: {
          name: formData.emergencyName,
          relationship: formData.emergencyRelationship,
          phone: formData.emergencyPhone
        }
      };

      await updatePatient(patientId, updatedData);
      await refreshPatients();
      
      // Redirect to patient detail page
      router.push(`/patients/${patientId}`);
    } catch (error: any) {
      console.error('Error updating patient:', error);
      setError(error.message || 'Failed to update patient');
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <LayoutWrapper title="Edit Patient">
        <div className="flex items-center justify-center py-12">
          <RefreshCw className="h-8 w-8 text-[#4a9aaf] animate-spin" />
          <span className="ml-3 text-[#666666]">Loading patient data...</span>
        </div>
      </LayoutWrapper>
    );
  }

  if (error && !patient) {
    return (
      <LayoutWrapper title="Patient Not Found">
        <div className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-[#666666] mb-4">{error}</p>
          <Link href="/patients">
            <Button>Back to Patients</Button>
          </Link>
        </div>
      </LayoutWrapper>
    );
  }

  return (
    <LayoutWrapper title="Edit Patient">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href={`/patients/${patientId}`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Patient Profile
            </Button>
          </Link>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3 mb-6">
            <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-red-900">Update Failed</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-600 hover:text-red-800"
            >
              ×
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-8">
          {/* Personal Information */}
          <div>
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Personal Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="First Name"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                required
              />
              <Input
                label="Last Name"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                required
              />
              <Input
                label="Date of Birth"
                type="date"
                value={formData.dateOfBirth}
                onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                required
              />
              <Select
                label="Gender"
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                options={[
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                  { value: 'other', label: 'Other' }
                ]}
                required
              />
            </div>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Phone Number"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
              <Input
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              <Input
                label="Street Address"
                value={formData.street}
                onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                className="md:col-span-2"
              />
              <Input
                label="Suburb"
                value={formData.suburb}
                onChange={(e) => setFormData({ ...formData, suburb: e.target.value })}
              />
              <Input
                label="City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
              <Input
                label="Province"
                value={formData.province}
                onChange={(e) => setFormData({ ...formData, province: e.target.value })}
              />
              <Input
                label="Postal Code"
                value={formData.postalCode}
                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
              />
            </div>
          </div>

          {/* Medical Aid Information */}
          <div>
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Medical Aid Information</h3>
            <div className="mb-4">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.hasMedicalAid}
                  onChange={(e) => setFormData({ ...formData, hasMedicalAid: e.target.checked })}
                  className="rounded border-gray-300 text-[#4a9aaf] focus:ring-[#4a9aaf]"
                />
                <span className="ml-2 text-sm text-[#333333]">Patient has medical aid</span>
              </label>
            </div>
            {formData.hasMedicalAid && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Medical Aid Provider"
                  value={formData.medicalAidProvider}
                  onChange={(e) => setFormData({ ...formData, medicalAidProvider: e.target.value })}
                />
                <Input
                  label="Member Number"
                  value={formData.memberNumber}
                  onChange={(e) => setFormData({ ...formData, memberNumber: e.target.value })}
                />
                <Input
                  label="Plan/Option"
                  value={formData.plan}
                  onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                  className="md:col-span-2"
                />
              </div>
            )}
          </div>

          {/* Emergency Contact */}
          <div>
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Emergency Contact</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Contact Name"
                value={formData.emergencyName}
                onChange={(e) => setFormData({ ...formData, emergencyName: e.target.value })}
                required
              />
              <Input
                label="Relationship"
                value={formData.emergencyRelationship}
                onChange={(e) => setFormData({ ...formData, emergencyRelationship: e.target.value })}
                required
              />
              <Input
                label="Phone Number"
                type="tel"
                value={formData.emergencyPhone}
                onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                required
                className="md:col-span-2"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 justify-end pt-4 border-t border-gray-200">
            <Link href={`/patients/${patientId}`}>
              <Button variant="ghost" type="button" disabled={isSubmitting}>
                Cancel
              </Button>
            </Link>
            <Button type="submit" isLoading={isSubmitting}>
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </LayoutWrapper>
  );
}