// @ts-nocheck
'use client';
export const dynamic = 'force-dynamic';



import { normalizePatientData } from '@/lib/utils';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import LayoutWrapper from '@/components/layout-wrapper';
import Button from '@/components/button';
import StatusBadge from '@/components/status-badge';
import MedicalHistoryTimeline from '@/components/medical-history-timeline';
import ClinicalNoteForm from '@/components/clinical-note-form';
import VitalSignsForm from '@/components/vital-signs-form';
import VitalSignsChart from '@/components/vital-signs-chart';
import { useApp } from '@/lib/context';
import { ArrowLeft, Edit, Calendar, FileText, AlertCircle, Activity, Plus, Stethoscope } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

export default function PatientProfilePage() {
  const params = useParams();
  const router = useRouter();
  const patientId = params?.id as string;
  const { getPatientById, getAppointmentsByPatient, getMedicalHistoryByPatient, getClinicalNotesByPatient, getVitalSignsByPatient, addClinicalNote, addVitalSigns } = useApp();
  
  const patient = getPatientById(patientId ?? '');
  const appointments = getAppointmentsByPatient(patientId ?? '');
  const medicalHistory = getMedicalHistoryByPatient(patientId ?? '');
  
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'appointments' | 'clinical-notes' | 'vital-signs'>('overview');
  const [showNoteForm, setShowNoteForm] = useState(false);
  const [showVitalSignsForm, setShowVitalSignsForm] = useState(false);
  const [clinicalNotes, setClinicalNotes] = useState<any[]>([]);
  const [vitalSigns, setVitalSigns] = useState<any[]>([]);
  const [isLoadingNotes, setIsLoadingNotes] = useState(true);
  const [isLoadingVitalSigns, setIsLoadingVitalSigns] = useState(true);

  const [rawPatient, setRawPatient] = useState<any>(null);


  useEffect(() => {
    const fetchPatientNotes = async () => {
      if (!patientId) return;
      
      setIsLoadingNotes(true);
      try {
        // Get the auth token from localStorage
        const authTokens = localStorage.getItem('clinic_auth_tokens');
        const tokens = authTokens ? JSON.parse(authTokens) : null;
        
        if (!tokens?.access) {
          console.error('No authentication token found');
          setIsLoadingNotes(false);
          return;
        }

        const response = await fetch(`http://localhost:8000/api/clinical-notes/?patient_id=${patientId}`, {
          headers: {
            'Authorization': `Bearer ${tokens.access}`,
            'Content-Type': 'application/json',
          },
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log('Fetched clinical notes:', data); // Debug log
          
          // Handle paginated response - extract results array
          const notesArray = data.results || data;
          setClinicalNotes(notesArray);
        } else {
          console.error('Failed to fetch notes, status:', response.status);
          const errorData = await response.json();
          console.error('Error details:', errorData);
        }
      } catch (error) {
        console.error("Failed to fetch notes:", error);
      } finally {
        setIsLoadingNotes(false);
      }
    };

    fetchPatientNotes();
  }, [patientId]);



  useEffect(() => {
    const fetchPatientVitalSigns = async () => {
      if (!patientId) return;
      
      setIsLoadingVitalSigns(true);
      try {
        // Get the auth token from localStorage
        const authTokens = localStorage.getItem('clinic_auth_tokens');
        const tokens = authTokens ? JSON.parse(authTokens) : null;
        
        if (!tokens?.access) {
          console.error('No authentication token found');
          setIsLoadingVitalSigns(false);
          return;
        }

        const response = await fetch(`http://localhost:8000/api/vital-signs/?patient_id=${patientId}`, {
          headers: {
            'Authorization': `Bearer ${tokens.access}`,
            'Content-Type': 'application/json',
          },
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log('Fetched vital signs:', data); 
          
          // Handle paginated response - extract results array
          const vitalSignsArray = data.results || data;
          setVitalSigns(vitalSignsArray);
        } else {
          console.error('Failed to fetch vital signs, status:', response.status);
          const errorData = await response.json();
          console.error('Error details:', errorData);
        }
      } catch (error) {
        console.error("Failed to fetch vital signs:", error);
      } finally {
        setIsLoadingVitalSigns(false);
      }
    };

    fetchPatientVitalSigns();
  }, [patientId]);

  const handleSaveClinicalNote = async (newNoteFromServer: any) => {
    // Add to context
    addClinicalNote(newNoteFromServer);
    
    // Add to local state (prepend to show newest first)
    setClinicalNotes(prev => [newNoteFromServer, ...prev]);
    
    // Close form
    setShowNoteForm(false);
  };

  const handleSaveVitalSigns = async (vitalSignsData: any) => {
    try {
      console.log('Raw vital signs data from form:', vitalSignsData);
      
      // Get the auth token from localStorage
      const authTokens = localStorage.getItem('clinic_auth_tokens');
      const tokens = authTokens ? JSON.parse(authTokens) : null;
      
      if (!tokens?.access) {
        console.error('No authentication token found');
        return;
      }

      // Prepare the data with proper field mapping
      let formattedData: any = {
        patient: patientId, // Ensure patient ID is always included
      };

      // Handle date field - convert to YYYY-MM-DD format
      if (vitalSignsData.date) {
        const dateObj = new Date(vitalSignsData.date);
        formattedData.measurement_date = dateObj.toISOString().split('T')[0];
      } else if (vitalSignsData.measurement_date) {
        const dateObj = new Date(vitalSignsData.measurement_date);
        formattedData.measurement_date = dateObj.toISOString().split('T')[0];
      } else {
        // Default to today if no date provided
        formattedData.measurement_date = new Date().toISOString().split('T')[0];
      }

      // Handle time field
      if (vitalSignsData.time) {
        formattedData.measurement_time = vitalSignsData.time;
      } else if (vitalSignsData.measurement_time) {
        formattedData.measurement_time = vitalSignsData.measurement_time;
      }

      // Handle recorded_by field
      if (vitalSignsData.recordedBy) {
        formattedData.recorded_by = vitalSignsData.recordedBy;
      } else if (vitalSignsData.recorded_by) {
        formattedData.recorded_by = vitalSignsData.recorded_by;
      }

      // Copy all other fields from vitalSignsData
      const fieldsToSkip = ['date', 'time', 'recordedBy', 'patientId', 'patientName', 'recordedByName'];
      Object.keys(vitalSignsData).forEach(key => {
        if (!fieldsToSkip.includes(key) && !formattedData[key]) {
          formattedData[key] = vitalSignsData[key];
        }
      });

      console.log('Formatted data to send:', formattedData);

      const response = await fetch('http://localhost:8000/api/vital-signs/create/', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${tokens.access}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedData),
      });

      if (response.ok) {
        const newVitalSigns = await response.json();
        console.log('Saved vital signs:', newVitalSigns);
        
        // Add to context
        addVitalSigns(newVitalSigns);
        
        // Add to local state (prepend to show newest first)
        setVitalSigns(prev => [newVitalSigns, ...prev]);
        
        // Close form
        setShowVitalSignsForm(false);
        
        // Show success message
        alert('Vital signs recorded successfully!');
      } else {
        const errorData = await response.json();
        console.error('Failed to save vital signs:', errorData);
        alert(`Failed to save vital signs: ${JSON.stringify(errorData)}`);
      }
    } catch (error) {
      console.error('Error saving vital signs:', error);
      alert('An error occurred while saving vital signs');
    }
  };

  if (!patient) {
    return (
      <LayoutWrapper title="Patient Not Found">
        <div className="text-center py-12">
          <p className="text-[#666666] mb-4">Patient not found</p>
          <Link href="/patients">
            <Button>Back to Patients</Button>
          </Link>
        </div>
      </LayoutWrapper>
    );
  }

  return (
    <LayoutWrapper title="Patient Profile">
      <div className="space-y-6">
        {/* Back Button */}
        <div>
          <Link href="/patients">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Patients
            </Button>
          </Link>
        </div>

        {/* Patient Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="h-20 w-20 rounded-full bg-[#4a9aaf] flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-white">
                  {patient?.firstName?.[0]}{patient?.lastName?.[0]}
                </span>
              </div>
              
              {/* Patient Info */}
              <div>
                <h2 className="text-2xl font-bold text-[#333333] mb-1">
                  {patient?.firstName ?? ''} {patient?.lastName ?? ''}
                </h2>
                <div className="flex flex-wrap gap-3 text-sm text-[#666666]">
                  <span>ID: {patient?.id ?? ''}</span>
                  <span>•</span>
                  <span>{patient?.age ?? 0} years old</span>
                  <span>•</span>
                  <span className="capitalize">{patient?.gender ?? ''}</span>
                  {patient?.medicalAid && (
                    <>
                      <span>•</span>
                      <span>{patient?.medicalAid?.provider ?? ''}</span>
                    </>
                  )}
                </div>
                <div className="mt-2">
                  <StatusBadge status={patient?.status ?? 'inactive'} />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <Link href={`/patients/${patient?.id ?? ''}/edit`}>
                <Button variant="secondary">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </Link>
              <Link href="/appointments/new">
                <Button>
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Appointment
                </Button>
              </Link>
            </div>
          </div>

          {/* Allergies Warning */}
          {patient?.allergies && patient.allergies.length > 0 && (
            <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
                <span className="font-medium text-yellow-800">Allergies:</span>
                <span className="text-yellow-700">{patient?.allergies?.join(', ') ?? ''}</span>
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'overview'
                    ? 'border-[#4a9aaf] text-[#4a9aaf]'
                    : 'border-transparent text-[#666666] hover:text-[#333333]'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'history'
                    ? 'border-[#4a9aaf] text-[#4a9aaf]'
                    : 'border-transparent text-[#666666] hover:text-[#333333]'
                }`}
              >
                Medical History
              </button>
              <button
                onClick={() => setActiveTab('appointments')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'appointments'
                    ? 'border-[#4a9aaf] text-[#4a9aaf]'
                    : 'border-transparent text-[#666666] hover:text-[#333333]'
                }`}
              >
                Appointments ({appointments?.length ?? 0})
              </button>
              <button
                onClick={() => setActiveTab('clinical-notes')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'clinical-notes'
                    ? 'border-[#4a9aaf] text-[#4a9aaf]'
                    : 'border-transparent text-[#666666] hover:text-[#333333]'
                }`}
              >
                Clinical Notes ({clinicalNotes?.length ?? 0})
              </button>
              <button
                onClick={() => setActiveTab('vital-signs')}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'vital-signs'
                    ? 'border-[#4a9aaf] text-[#4a9aaf]'
                    : 'border-transparent text-[#666666] hover:text-[#333333]'
                }`}
              >
                Vital Signs ({vitalSigns?.length ?? 0})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Contact Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#333333] mb-3">Contact Information</h3>
                    <div className="space-y-2">
                      <div>
                        <p className="text-sm text-[#666666]">Phone</p>
                        <p className="text-[#333333]">{patient?.phone ?? 'Not provided'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-[#666666]">Email</p>
                        <p className="text-[#333333]">{patient?.email ?? 'Not provided'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-[#666666]">Address</p>
                        <p className="text-[#333333]">
                          {patient?.address?.street ? (
                            <>
                              {patient?.address?.street ?? ''}<br />
                              {patient?.address?.suburb ?? ''}, {patient?.address?.city ?? ''}<br />
                              {patient?.address?.province ?? ''} {patient?.address?.postalCode ?? ''}
                            </>
                          ) : 'Not provided'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Medical Aid */}
                  <div>
                    <h3 className="text-lg font-semibold text-[#333333] mb-3">Medical Aid</h3>
                    {patient?.medicalAid ? (
                      <div className="space-y-2">
                        <div>
                          <p className="text-sm text-[#666666]">Provider</p>
                          <p className="text-[#333333]">{patient?.medicalAid?.provider ?? ''}</p>
                        </div>
                        <div>
                          <p className="text-sm text-[#666666]">Member Number</p>
                          <p className="text-[#333333]">{patient?.medicalAid?.memberNumber ?? ''}</p>
                        </div>
                        <div>
                          <p className="text-sm text-[#666666]">Plan</p>
                          <p className="text-[#333333]">{patient?.medicalAid?.plan ?? 'Not specified'}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-[#666666]">No medical aid</p>
                    )}
                  </div>
                </div>

                {/* Emergency Contact */}
                <div>
                  <h3 className="text-lg font-semibold text-[#333333] mb-3">Emergency Contact</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-[#666666]">Name</p>
                      <p className="text-[#333333]">{patient?.emergencyContact?.name ?? 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#666666]">Relationship</p>
                      <p className="text-[#333333]">{patient?.emergencyContact?.relationship ?? 'Not provided'}</p>
                    </div>
                    <div>
                      <p className="text-sm text-[#666666]">Phone</p>
                      <p className="text-[#333333]">{patient?.emergencyContact?.phone ?? 'Not provided'}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Medical History Tab */}
            {activeTab === 'history' && (
              <div className="space-y-6">
                {/* Quick Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <h3 className="text-lg font-semibold text-[#333333] mb-3">Allergies</h3>
                    {patient?.allergies && patient.allergies.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {(patient?.allergies ?? []).map((allergy, index) => (
                          <span key={index} className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                            {allergy}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[#666666]">No known allergies</p>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-[#333333] mb-3">Chronic Conditions</h3>
                    {patient?.chronicConditions && patient.chronicConditions.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {(patient?.chronicConditions ?? []).map((condition, index) => (
                          <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                            {condition}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[#666666]">No chronic conditions recorded</p>
                    )}
                  </div>
                </div>

                {/* Medical History Timeline */}
                <MedicalHistoryTimeline 
                  events={medicalHistory}
                  patientName={`${patient?.firstName ?? ''} ${patient?.lastName ?? ''}`}
                />
              </div>
            )}

            {/* Appointments Tab */}
            {activeTab === 'appointments' && (
              <div className="space-y-4">
                {appointments && appointments.length > 0 ? (
                  (appointments ?? []).map((appointment) => (
                    <div key={appointment?.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-[#333333]">
                            {appointment?.date ? format(new Date(appointment.date), 'MMMM d, yyyy') : ''} at {appointment?.time ?? ''}
                          </p>
                          <p className="text-sm text-[#666666] mt-1 capitalize">
                            {appointment?.type?.replace('_', ' ') ?? ''}
                          </p>
                          {appointment?.reason && (
                            <p className="text-sm text-[#666666] mt-1">{appointment?.reason ?? ''}</p>
                          )}
                        </div>
                        <StatusBadge status={appointment?.status ?? ''} />
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-[#666666] mx-auto mb-3" />
                    <p className="text-[#666666] mb-4">No appointments recorded</p>
                    <Link href="/appointments/new">
                      <Button>
                        <Calendar className="h-4 w-4 mr-2" />
                        Book First Appointment
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Clinical Notes Tab */}
            {activeTab === 'clinical-notes' && (
              <div className="space-y-6">
                {!showNoteForm && (
                  <div className="flex justify-end">
                    <Button onClick={() => setShowNoteForm(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add Clinical Note
                    </Button>
                  </div>
                )}

                {showNoteForm ? (
                  <ClinicalNoteForm
                    patientId={patientId}
                    patientName={`${patient?.firstName ?? ''} ${patient?.lastName ?? ''}`}
                    onClose={() => setShowNoteForm(false)}
                    onSave={(newNote) => {
                      handleSaveClinicalNote(newNote);
                    }}
                  />
                ) : (
                  <div className="space-y-4">
                    {isLoadingNotes ? (
                      <div className="text-center py-12">
                        <p className="text-[#666666]">Loading clinical notes...</p>
                      </div>
                    ) : clinicalNotes && clinicalNotes.length > 0 ? (
                      (clinicalNotes ?? []).map((note) => (
                        <div key={note?.id} className="border border-gray-200 rounded-lg p-6 space-y-4">
                          {/* Header */}
                          <div className="flex justify-between items-start border-b pb-3">
                            <div>
                              <div className="flex items-center gap-3">
                                <Stethoscope className="h-5 w-5 text-[#2c5f6f]" />
                                <h4 className="font-semibold text-[#333333]">
                                  {note?.chief_complaint || note?.chiefComplaint || 'Clinical Note'}
                                </h4>
                              </div>
                              <div className="mt-2 text-sm text-[#666666]">
                                <p>{note?.doctor_name || note?.doctorName || ''}</p>
                                <p>{note?.note_date ? format(new Date(note.note_date), 'MMMM d, yyyy') : note?.date ? format(new Date(note.date), 'MMMM d, yyyy') : ''}</p>
                              </div>
                            </div>
                          </div>

                          {/* SOAP Content */}
                          <div className="space-y-3">
                            <div>
                              <h5 className="font-medium text-[#2c5f6f] mb-1">Subjective</h5>
                              <p className="text-sm text-[#666666] whitespace-pre-wrap">{note?.subjective ?? ''}</p>
                            </div>
                            <div>
                              <h5 className="font-medium text-[#2c5f6f] mb-1">Objective</h5>
                              <p className="text-sm text-[#666666] whitespace-pre-wrap">{note?.objective ?? ''}</p>
                            </div>
                            <div>
                              <h5 className="font-medium text-[#2c5f6f] mb-1">Assessment</h5>
                              <p className="text-sm text-[#666666] whitespace-pre-wrap">{note?.assessment ?? ''}</p>
                            </div>
                            <div>
                              <h5 className="font-medium text-[#2c5f6f] mb-1">Plan</h5>
                              <p className="text-sm text-[#666666] whitespace-pre-wrap">{note?.plan ?? ''}</p>
                            </div>
                          </div>

                          {/* Prescriptions */}
                          {note?.prescriptions && note.prescriptions.length > 0 && (
                            <div className="border-t pt-3">
                              <h5 className="font-medium text-[#333333] mb-2">Prescriptions</h5>
                              <div className="space-y-2">
                                {(note?.prescriptions ?? []).map((rx: any, idx: number) => (
                                  <div key={idx} className="text-sm bg-[#e8f4f7] p-2 rounded">
                                    <p className="font-medium">{rx?.medication ?? ''} - {rx?.dosage ?? ''}</p>
                                    <p className="text-[#666666]">{rx?.frequency ?? ''} for {rx?.duration ?? ''}</p>
                                    {rx?.instructions && <p className="text-[#666666] italic">{rx?.instructions ?? ''}</p>}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Lab Orders */}
                          {note?.lab_orders && note.lab_orders.length > 0 && (
                            <div className="border-t pt-3">
                              <h5 className="font-medium text-[#333333] mb-2">Laboratory Orders</h5>
                              <div className="space-y-2">
                                {(note?.lab_orders ?? []).map((lab: any, idx: number) => (
                                  <div key={idx} className="text-sm bg-purple-50 p-2 rounded">
                                    <p className="font-medium">{lab?.test ?? ''} {lab?.urgent && <span className="text-red-600">(Urgent)</span>}</p>
                                    <p className="text-[#666666]">{lab?.reason ?? ''}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Follow-up */}
                          {(note?.follow_up_date || note?.followUpDate) && (
                            <div className="border-t pt-3">
                              <p className="text-sm">
                                <span className="font-medium text-[#333333]">Follow-up: </span>
                                <span className="text-[#666666]">
                                  {note?.follow_up_date ? format(new Date(note.follow_up_date), 'MMMM d, yyyy') : 
                                   note?.followUpDate ? format(new Date(note.followUpDate), 'MMMM d, yyyy') : ''}
                                </span>
                              </p>
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600 font-medium mb-2">No Clinical Notes</p>
                        <p className="text-sm text-gray-500 mb-4">No clinical notes have been recorded for this patient</p>
                        <Button onClick={() => setShowNoteForm(true)}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add First Note
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Vital Signs Tab */}
            {activeTab === 'vital-signs' && (
              <div className="space-y-6">
                {!showVitalSignsForm && (
                  <div className="flex justify-end">
                    <Button onClick={() => setShowVitalSignsForm(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Record Vital Signs
                    </Button>
                  </div>
                )}

                {showVitalSignsForm ? (
                  <VitalSignsForm
                    patientId={patientId}
                    patientName={`${patient?.firstName ?? ''} ${patient?.lastName ?? ''}`}
                    onSave={handleSaveVitalSigns}
                    onCancel={() => setShowVitalSignsForm(false)}
                  />
                ) : (
                  <>
                    {/* Vital Signs Chart */}
                    {vitalSigns && vitalSigns.length > 0 && (
                      <VitalSignsChart vitalSigns={vitalSigns} />
                    )}

                    {/* Vital Signs History */}
                    <div>
                      <h3 className="text-lg font-semibold text-[#333333] mb-4">Vital Signs History</h3>
                      <div className="space-y-4">
                        {isLoadingVitalSigns ? (
                          <div className="text-center py-12">
                            <p className="text-[#666666]">Loading vital signs...</p>
                          </div>
                        ) : vitalSigns && vitalSigns.length > 0 ? (
                          (vitalSigns ?? []).map((vs) => (
                            <div key={vs?.id} className="border border-gray-200 rounded-lg p-4">
                              {/* Header */}
                              <div className="flex justify-between items-start mb-3">
                                <div>
                                  <div className="flex items-center gap-2">
                                    <Activity className="h-5 w-5 text-[#2c5f6f]" />
                                    <p className="font-medium text-[#333333]">
                                      {vs?.measurement_date ? format(new Date(vs.measurement_date), 'MMMM d, yyyy') : vs?.date ? format(new Date(vs.date), 'MMMM d, yyyy') : ''}
                                      {vs?.measurement_time && ` at ${vs.measurement_time}`}
                                      {vs?.time && ` at ${vs.time}`}
                                    </p>
                                  </div>
                                  <p className="text-sm text-[#666666] mt-1">Recorded by {vs?.recorded_by_name || vs?.recordedByName || ''}</p>
                                </div>
                              </div>

                              {/* Vital Signs Grid */}
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {vs?.temperature && (
                                  <div className="bg-red-50 p-3 rounded">
                                    <p className="text-xs text-red-700 font-medium mb-1">Temperature</p>
                                    <p className="text-lg font-bold text-red-900">{vs?.temperature ?? ''}°C</p>
                                    <p className="text-xs text-red-600 capitalize">{vs?.temperature_method || vs?.temperatureMethod || ''}</p>
                                  </div>
                                )}
                                {(vs?.systolic_bp || vs?.diastolic_bp) && (
                                  <div className="bg-blue-50 p-3 rounded">
                                    <p className="text-xs text-blue-700 font-medium mb-1">Blood Pressure</p>
                                    <p className="text-lg font-bold text-blue-900">
                                      {vs?.systolic_bp ?? vs?.bloodPressure?.systolic ?? ''}/{vs?.diastolic_bp ?? vs?.bloodPressure?.diastolic ?? ''}
                                    </p>
                                    <p className="text-xs text-blue-600 capitalize">{vs?.bp_position || vs?.bloodPressure?.position || ''}</p>
                                  </div>
                                )}
                                {vs?.heart_rate && (
                                  <div className="bg-pink-50 p-3 rounded">
                                    <p className="text-xs text-pink-700 font-medium mb-1">Heart Rate</p>
                                    <p className="text-lg font-bold text-pink-900">{vs?.heart_rate ?? vs?.pulse?.rate ?? ''} bpm</p>
                                    <p className="text-xs text-pink-600 capitalize">{vs?.pulse_rhythm || vs?.pulse?.rhythm || ''}</p>
                                  </div>
                                )}
                                {vs?.respiratory_rate && (
                                  <div className="bg-teal-50 p-3 rounded">
                                    <p className="text-xs text-teal-700 font-medium mb-1">Respiratory Rate</p>
                                    <p className="text-lg font-bold text-teal-900">{vs?.respiratory_rate ?? vs?.respiratoryRate ?? ''}/min</p>
                                  </div>
                                )}
                                {vs?.oxygen_saturation && (
                                  <div className="bg-purple-50 p-3 rounded">
                                    <p className="text-xs text-purple-700 font-medium mb-1">SpO2</p>
                                    <p className="text-lg font-bold text-purple-900">{vs?.oxygen_saturation ?? vs?.oxygenSaturation?.value ?? ''}%</p>
                                    <p className="text-xs text-purple-600">
                                      {vs?.on_room_air ? 'Room Air' : `O2 ${vs?.oxygen_flow ?? vs?.oxygenSaturation?.oxygenFlow ?? ''}L/min`}
                                    </p>
                                  </div>
                                )}
                                {vs?.weight && (
                                  <div className="bg-orange-50 p-3 rounded">
                                    <p className="text-xs text-orange-700 font-medium mb-1">Weight</p>
                                    <p className="text-lg font-bold text-orange-900">
                                      {vs?.weight ?? ''} {vs?.weight_unit || vs?.weightUnit || ''}
                                    </p>
                                  </div>
                                )}
                                {vs?.height && (
                                  <div className="bg-green-50 p-3 rounded">
                                    <p className="text-xs text-green-700 font-medium mb-1">Height</p>
                                    <p className="text-lg font-bold text-green-900">
                                      {vs?.height ?? ''} {vs?.height_unit || vs?.heightUnit || ''}
                                    </p>
                                  </div>
                                )}
                                {vs?.bmi && (
                                  <div className="bg-indigo-50 p-3 rounded">
                                    <p className="text-xs text-indigo-700 font-medium mb-1">BMI</p>
                                    <p className="text-lg font-bold text-indigo-900">{vs?.bmi ?? ''}</p>
                                  </div>
                                )}
                              </div>

                              {/* Notes */}
                              {vs?.notes && (
                                <div className="mt-3 pt-3 border-t">
                                  <p className="text-sm text-[#666666]">
                                    <span className="font-medium">Notes: </span>
                                    {vs?.notes ?? ''}
                                  </p>
                                </div>
                              )}

                              {/* Pain Level */}
                              {vs?.pain_level !== undefined && vs?.pain_level !== null && (
                                <div className="mt-3 pt-3 border-t">
                                  <p className="text-sm">
                                    <span className="font-medium text-[#333333]">Pain Level: </span>
                                    <span className="text-[#666666]">{vs?.pain_level ?? vs?.painLevel ?? ''}/10</span>
                                  </p>
                                </div>
                              )}
                            </div>
                          ))
                        ) : (
                          <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                            <Activity className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                            <p className="text-gray-600 font-medium mb-2">No Vital Signs Recorded</p>
                            <p className="text-sm text-gray-500 mb-4">No vital signs have been recorded for this patient</p>
                            <Button onClick={() => setShowVitalSignsForm(true)}>
                              <Plus className="h-4 w-4 mr-2" />
                              Record First Vital Signs
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  );
}



