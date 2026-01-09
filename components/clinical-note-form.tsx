// @ts-nocheck
'use client';

import React, { useState } from 'react';
import { useApp } from '@/lib/context';
import Button from './button';
import Input from './input';
import Textarea from './textarea';
import Select from './select';
import { ClinicalNote } from '@/lib/types';
import { X } from 'lucide-react';

interface ClinicalNoteFormProps {
  patientId: string;
  appointmentId?: string;
  onClose: () => void;
  existingNote?: ClinicalNote;
}

export default function ClinicalNoteForm({ 
  patientId, 
  appointmentId, 
  onClose,
  existingNote 
}: ClinicalNoteFormProps) {
  const { addClinicalNote, updateClinicalNote, user: currentUser } = useApp();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    chiefComplaint: existingNote?.chiefComplaint || '',
    historyOfComplaint: existingNote?.historyOfComplaint || '',
    examination: existingNote?.examination || '',
    diagnosis: existingNote?.diagnosis || '',
    treatment: existingNote?.treatment || '',
    prescription: existingNote?.prescription || '',
    followUpDate: existingNote?.followUpDate || '',
    notes: existingNote?.notes || '',
    bloodPressure: existingNote?.vitals?.bloodPressure || '',
    heartRate: existingNote?.vitals?.heartRate?.toString() || '',
    temperature: existingNote?.vitals?.temperature?.toString() || '',
    weight: existingNote?.vitals?.weight?.toString() || '',
    height: existingNote?.vitals?.height?.toString() || '',
  });

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();
    
  //   if (!currentUser) {
  //     alert('User not logged in');
  //     return;
  //   }

  //   setIsSubmitting(true);

  //   try {
  //     // Map frontend fields to backend SOAP format
  //     const noteData: any = {
  //       patient_id: patientId,
  //       doctor_id: currentUser.id,
  //       appointment_id: appointmentId || undefined,
  //       note_type: 'soap',
  //       note_date: new Date().toISOString().split('T')[0],
        
  //       // SOAP format fields
  //       subjective: formData.historyOfComplaint || formData.chiefComplaint, // Patient's symptoms
  //       objective: formData.examination, // Observable findings
  //       assessment: formData.diagnosis, // Diagnosis
  //       plan: formData.treatment, // Treatment plan
        
  //       // Additional fields
  //       chief_complaint: formData.chiefComplaint,
  //       diagnosis: formData.diagnosis,
  //       treatment_provided: formData.treatment,
  //       prescriptions: formData.prescription,
  //       follow_up_instructions: formData.followUpDate ? `Follow up on ${formData.followUpDate}` : formData.notes,
  //     };

  //     // Remove undefined fields
  //     Object.keys(noteData).forEach(key => {
  //       if (noteData[key] === undefined || noteData[key] === '') {
  //         delete noteData[key];
  //       }
  //     });

  //     if (existingNote) {
  //       await updateClinicalNote(existingNote.id, noteData);
  //     } else {
  //       await addClinicalNote(noteData);
  //     }

  //     onClose();
  //   } catch (error) {
  //     console.error('Error saving clinical note:', error);
  //     alert('Failed to save clinical note');
  //     setIsSubmitting(false);
  //   }
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) {
      alert('User not logged in');
      return;
    }
  
    setIsSubmitting(true);
  
    try {

      const noteData: any = {
        patient_id: patientId,
        doctor_id: currentUser.id,
        appointment_id: appointmentId || null,
        note_type: 'soap',
        note_date: new Date().toISOString().split('T')[0],
        
        // Mapping form fields to Backend SOAP format
        // We provide fallback strings to satisfy "Required" constraints
        subjective: formData.historyOfComplaint || formData.chiefComplaint || "No subjective data",
        objective: formData.examination || "No objective findings",
        assessment: formData.diagnosis || "No assessment recorded",
        plan: formData.treatment || "No plan recorded",
        
        // Additional fields for the serializer
        chief_complaint: formData.chiefComplaint || "Clinical Note",
        diagnosis: formData.diagnosis || "",
        treatment_provided: formData.treatment || "",
        prescriptions: formData.prescription || "",
        follow_up_instructions: formData.followUpDate 
          ? `Follow up on ${formData.followUpDate}` 
          : (formData.notes || "")
      };
  
      Object.keys(noteData).forEach(key => {
        if (noteData[key] === undefined) {
          delete noteData[key];
        }
      });
  
      // 3. Use your existing helper functions (maintains correct pathing)
      if (existingNote) {
        await updateClinicalNote(existingNote.id, noteData);
      } else {
        await addClinicalNote(noteData);
      }
  
      onClose(); // Use the standard onClose prop
    } catch (error) {
      console.error('Error saving clinical note:', error);
      alert('Failed to save clinical note. Check console for details.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-[#333333]">
            {existingNote ? 'Edit Clinical Note' : 'New Clinical Note'}
          </h2>
          <button
            onClick={onClose}
            className="text-[#666666] hover:text-[#333333] transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Vitals */}
          <div>
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Vital Signs</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Blood Pressure"
                value={formData.bloodPressure}
                onChange={(e) => setFormData({ ...formData, bloodPressure: e.target.value })}
                placeholder="120/80"
              />
              <Input
                label="Heart Rate (bpm)"
                type="number"
                value={formData.heartRate}
                onChange={(e) => setFormData({ ...formData, heartRate: e.target.value })}
                placeholder="72"
              />
              <Input
                label="Temperature (°C)"
                type="number"
                step="0.1"
                value={formData.temperature}
                onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                placeholder="36.5"
              />
              <Input
                label="Weight (kg)"
                type="number"
                step="0.1"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                placeholder="70"
              />
              <Input
                label="Height (cm)"
                type="number"
                step="0.1"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                placeholder="170"
              />
            </div>
          </div>

          {/* Clinical Information */}
          <div>
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Clinical Information</h3>
            <div className="space-y-4">
              <Textarea
                label="Chief Complaint"
                value={formData.chiefComplaint}
                onChange={(e) => setFormData({ ...formData, chiefComplaint: e.target.value })}
                placeholder="Main reason for visit..."
                required
                rows={2}
              />
              <Textarea
                label="History of Complaint"
                value={formData.historyOfComplaint}
                onChange={(e) => setFormData({ ...formData, historyOfComplaint: e.target.value })}
                placeholder="Detailed history..."
                rows={3}
              />
              <Textarea
                label="Examination Findings"
                value={formData.examination}
                onChange={(e) => setFormData({ ...formData, examination: e.target.value })}
                placeholder="Physical examination findings..."
                rows={3}
              />
              <Textarea
                label="Diagnosis"
                value={formData.diagnosis}
                onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                placeholder="Clinical diagnosis..."
                required
                rows={2}
              />
              <Textarea 
                label="Treatment Plan"
                value={formData.treatment}
                onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                placeholder="Treatment and management plan..."
                rows={3}
              />
              <Textarea
                label="Prescription"
                value={formData.prescription}
                onChange={(e) => setFormData({ ...formData, prescription: e.target.value })}
                placeholder="Medications prescribed..."
                rows={3}
              />
              <Input
                label="Follow-up Date"
                type="date"
                value={formData.followUpDate}
                onChange={(e) => setFormData({ ...formData, followUpDate: e.target.value })}
              />
              <Textarea
                label="Additional Notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Any additional observations or notes..."
                rows={2}
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex gap-4 justify-end pt-4 border-t border-gray-200">
            <Button variant="ghost" type="button" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isSubmitting}>
              {existingNote ? 'Update Note' : 'Save Note'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}











