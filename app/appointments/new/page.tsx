'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import LayoutWrapper from '@/components/layout-wrapper';
import Button from '@/components/button';
import Input from '@/components/input';
import Select from '@/components/select';
import Textarea from '@/components/textarea';
import { useApp } from '@/lib/context';
import { useRouter } from 'next/navigation';
import { Appointment } from '@/lib/types';
import { ArrowLeft, Search } from 'lucide-react';
import Link from 'next/link';

export default function NewAppointmentPage() {
  const router = useRouter();
  const { addAppointment, appointments, patients, searchPatients, users } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [patientSearch, setPatientSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<string>('');
  const [showPatientDropdown, setShowPatientDropdown] = useState(false);
  
  const [formData, setFormData] = useState({
    doctorId: '',
    date: '',
    time: '',
    duration: 30,
    type: 'consultation' as 'consultation' | 'follow_up' | 'check_up' | 'emergency' | 'procedure',
    reason: '',
    notes: ''
  });





  // Get doctors from users
  const doctors = users?.filter(u => u.role === 'doctor') || [];


  useEffect(() => {
    console.log('USERS FROM CONTEXT:', users);
  }, [users]);

  useEffect(() => {
    console.log('DOCTORS:', doctors);
  }, [doctors]);


  // Set first doctor as default when doctors are loaded
  useEffect(() => {
    if (doctors.length > 0 && !formData.doctorId) {
      setFormData(prev => ({ ...prev, doctorId: doctors[0].id }));
    }
  }, [doctors]);

  // Search patients
  const searchResults = patientSearch?.trim() 
    ? searchPatients(patientSearch ?? '') 
    : [];

  const patient = selectedPatient ? patients?.find(p => p?.id === selectedPatient) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) {
      alert('Please select a patient');
      return;
    }

    if (!formData.doctorId) {
      alert('Please select a doctor');
      return;
    }

    setIsSubmitting(true);

    try {
      const newAppointment: Partial<Appointment> = {
        patientId: selectedPatient,
        doctorId: formData.doctorId,
        date: formData.date,
        time: formData.time,
        duration: formData.duration,
        type: formData.type,
        status: 'confirmed',
        reason: formData.reason,
        notes: formData.notes,
      };

      await addAppointment(newAppointment);
      
      router.push('/appointments');
    } catch (error) {
      console.error('Error creating appointment:', error);
      setIsSubmitting(false);
    }
  };

  return (
  
    <LayoutWrapper title="Book New Appointment">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link href="/appointments">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Appointments
            </Button>
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-8">
          {/* Patient Selection */}
          <div>
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Patient Selection</h3>
            <div className="relative">
              <label className="block text-sm font-medium text-[#333333] mb-1">
                Search Patient <span className="text-[#dc3545]">*</span>
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#666666]" />
                <input
                  type="text"
                  value={patientSearch}
                  onChange={(e) => {
                    setPatientSearch(e.target.value);
                    setShowPatientDropdown(true);
                  }}
                  onFocus={() => setShowPatientDropdown(true)}
                  placeholder="Search by name, ID, or phone number..."
                  className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
                />
              </div>
              
              {/* Patient Dropdown */}
              {showPatientDropdown && searchResults.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {searchResults.map((p) => (
                    <button
                      key={p?.id}
                      type="button"
                      onClick={() => {
                        setSelectedPatient(p?.id ?? '');
                        setPatientSearch(`${p?.firstName ?? ''} ${p?.lastName ?? ''} (${p?.id ?? ''})`);
                        setShowPatientDropdown(false);
                      }}
                      className="w-full text-left px-4 py-3 hover:bg-[#e8f4f7] transition-colors border-b border-gray-100 last:border-b-0"
                    >
                      <p className="font-medium text-[#333333]">
                        {p?.firstName ?? ''} {p?.lastName ?? ''}
                      </p>
                      <p className="text-sm text-[#666666]">
                        {p?.id ?? ''} • {p?.phone ?? ''}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Selected Patient Card */}
            {patient && (
              <div className="mt-4 p-4 bg-[#e8f4f7] rounded-lg">
                <p className="font-medium text-[#333333]">
                  {patient?.firstName ?? ''} {patient?.lastName ?? ''}
                </p>
                <div className="flex flex-wrap gap-3 text-sm text-[#666666] mt-1">
                  <span>{patient?.id ?? ''}</span>
                  <span>•</span>
                  <span>{patient?.age ?? 0} years, {patient?.gender ?? ''}</span>
                  <span>•</span>
                  <span>{patient?.phone ?? ''}</span>
                  {patient?.medicalAid && (
                    <>
                      <span>•</span>
                      <span>{patient?.medicalAid?.provider ?? ''}</span>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Appointment Details */}
          <div>
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Appointment Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Doctor"
                value={formData?.doctorId}
                onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                options={doctors.map(d => ({
                  value: d.id,
                  label: `${d.name}${d.role === 'doctor' ? ' (Doctor)' : ''}`
                }))}
                required
              />
              <Select
                label="Appointment Type"
                value={formData?.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                options={[
                  { value: 'consultation', label: 'Consultation' },
                  { value: 'follow_up', label: 'Follow-up' },
                  { value: 'check_up', label: 'Check-up' },
                  { value: 'emergency', label: 'Emergency' },
                  { value: 'procedure', label: 'Procedure' }
                ]}
                required
              />
              <Input
                label="Date"
                type="date"
                value={formData?.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
              <Input
                label="Time"
                type="time"
                value={formData?.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                required
              />
              <Select
                label="Duration"
                value={formData?.duration.toString()}
                onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                options={[
                  { value: '15', label: '15 minutes' },
                  { value: '30', label: '30 minutes' },
                  { value: '45', label: '45 minutes' },
                  { value: '60', label: '60 minutes' }
                ]}
                required
              />
            </div>
          </div>

          {/* Reason and Notes */}
          <div>
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Additional Information</h3>
            <div className="space-y-4">
              <Textarea
                label="Reason for Visit"
                value={formData?.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                placeholder="Brief description of the reason for this appointment..."
                required
              />
              <Textarea
                label="Internal Notes"
                value={formData?.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any special instructions or notes for staff..."
                helperText="These notes are internal and not visible to the patient"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 justify-end pt-4 border-t border-gray-200">
            <Link href="/appointments">
              <Button variant="ghost" type="button">
                Cancel
              </Button>
            </Link>
            <Button type="submit" isLoading={isSubmitting} disabled={!selectedPatient || !formData.doctorId}>
              Book Appointment
            </Button>
          </div>
        </form>
      </div>
    </LayoutWrapper>
  );
}


