// @ts-nocheck
'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import LayoutWrapper from '@/components/layout-wrapper';
import Button from '@/components/button';
import Input from '@/components/input';
import Select from '@/components/select';
import Textarea from '@/components/textarea';
import { useApp } from '@/lib/context';
import { ArrowLeft, Edit2, Save, X } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

export default function AppointmentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const appointmentId = params?.id as string;
  const { appointments, patients, users, updateAppointment } = useApp();
  
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editData, setEditData] = useState({
    date: '',
    time: '',
    duration: 30,
    type: 'consultation' as 'consultation' | 'follow_up' | 'check_up' | 'emergency' | 'procedure',
    status: 'pending' as 'pending' | 'confirmed' | 'checked_in' | 'in_progress' | 'completed' | 'cancelled' | 'no_show',
    reason: '',
    notes: ''
  });

  const appointment = appointments?.find(a => a?.id === appointmentId);
  const patient = appointment ? patients?.find(p => p?.id === appointment?.patientId) : null;
  const doctors = users?.filter(u => u.role === 'doctor') || [];
  const doctor = appointment ? doctors?.find(d => d?.id === appointment?.doctorId) : null;

  useEffect(() => {
    if (appointment) {
      setEditData({
        date: appointment.date || '',
        time: appointment.time || '',
        duration: appointment.duration || 30,
        type: appointment.type || 'consultation',
        status: appointment.status || 'pending',
        reason: appointment.reason || '',
        notes: appointment.notes || ''
      });
    }
  }, [appointment]);

  if (!appointment) {
    return (
      <LayoutWrapper title="Appointment Not Found">
        <div className="text-center py-12">
          <p className="text-[#666666] mb-4">Appointment not found</p>
          <Link href="/appointments">
            <Button>Back to Appointments</Button>
          </Link>
        </div>
      </LayoutWrapper>
    );
  }

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateAppointment(appointmentId, editData);
      setIsEditing(false);
      alert('Appointment updated successfully!');
    } catch (error) {
      console.error('Error updating appointment:', error);
      alert('Failed to update appointment');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (appointment) {
      setEditData({
        date: appointment.date || '',
        time: appointment.time || '',
        duration: appointment.duration || 30,
        type: appointment.type || 'consultation',
        status: appointment.status || 'pending',
        reason: appointment.reason || '',
        notes: appointment.notes || ''
      });
    }
    setIsEditing(false);
  };

  // Handle status updates with workflow validation
  const handleQuickStatusUpdate = async (newStatus: string) => {
    setIsSaving(true);
    try {
      // Send ALL required fields, not just status
      const updateData = {
        date: appointment.date || '',
        time: appointment.time || '',
        duration: appointment.duration || 30,
        type: appointment.type || 'consultation',
        status: newStatus as 'pending' | 'confirmed' | 'checked_in' | 'in_progress' | 'completed' | 'cancelled' | 'no_show',
        reason: appointment.reason || '',
        notes: appointment.notes || ''
      };
      
      await updateAppointment(appointmentId, updateData);
      alert(`Appointment ${newStatus} successfully!`);
    } catch (error: any) {
      console.error('Error updating appointment status:', error);
      
      // Show detailed error message
      let errorMessage = 'Failed to update appointment';
      if (error?.response?.data) {
        const errorData = error.response.data;
        if (errorData.status) {
          errorMessage = errorData.status[0] || errorMessage;
        } else {
          errorMessage = JSON.stringify(errorData);
        }
      }
      alert(errorMessage);
    } finally {
      setIsSaving(false);
    }
  };

  // Handle completing appointment with proper workflow
  const handleCompleteAppointment = async () => {
    const currentStatus = appointment.status;
    
    // If status is 'pending', need to confirm first
    if (currentStatus === 'pending') {
      if (confirm('This appointment is pending. Do you want to confirm it first before completing?')) {
        await handleQuickStatusUpdate('confirmed');
        // Note: User will need to click complete again after confirmation
        alert('Please click "Mark as Completed" again to complete the appointment.');
      }
      return;
    }
    
    // If status is 'confirmed', try to complete directly
    // If backend doesn't allow this, you'll get an error message
    await handleQuickStatusUpdate('completed');
  };

  // Get available actions based on current status
  const getAvailableActions = () => {
    const status = appointment.status;
    
    return {
      canConfirm: status === 'pending',
      canCheckIn: status === 'confirmed',
      canStart: status === 'checked_in',
      canComplete: status === 'in_progress' || status === 'confirmed', // Allow direct complete from confirmed
      canCancel: !['cancelled', 'completed', 'no_show'].includes(status),
      canMarkNoShow: status === 'confirmed' || status === 'checked_in'
    };
  };

  const availableActions = getAvailableActions();

  return (
    <LayoutWrapper title="Appointment Details">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <Link href="/appointments">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Appointments
            </Button>
          </Link>
          
          {!isEditing ? (
            <Button onClick={() => setIsEditing(true)}>
              <Edit2 className="h-4 w-4 mr-2" />
              Edit Appointment
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="ghost" onClick={handleCancel}>
                <X className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button onClick={handleSave} isLoading={isSaving}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          )}
        </div>

        {/* Patient Information */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-[#333333] mb-4">Patient Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-[#666666]">Name</p>
              <p className="font-medium text-[#333333]">
                {patient?.firstName} {patient?.lastName}
              </p>
            </div>
            <div>
              <p className="text-sm text-[#666666]">Patient ID</p>
              <p className="font-medium text-[#333333]">{patient?.id}</p>
            </div>
            <div>
              <p className="text-sm text-[#666666]">Phone</p>
              <p className="font-medium text-[#333333]">{patient?.phone || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm text-[#666666]">Email</p>
              <p className="font-medium text-[#333333]">{patient?.email || 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm text-[#666666]">Age / Gender</p>
              <p className="font-medium text-[#333333] capitalize">
                {patient?.age} years / {patient?.gender}
              </p>
            </div>
            {patient?.medicalAid && (
              <div>
                <p className="text-sm text-[#666666]">Medical Aid</p>
                <p className="font-medium text-[#333333]">{patient?.medicalAid?.provider}</p>
              </div>
            )}
          </div>
          <div className="mt-4">
            <Link href={`/patients/${patient?.id}`}>
              <Button variant="secondary" size="sm">
                View Patient Profile
              </Button>
            </Link>
          </div>
        </div>

        {/* Appointment Details */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-[#333333] mb-4">Appointment Details</h3>
          
          {isEditing ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Date"
                  type="date"
                  value={editData.date}
                  onChange={(e) => setEditData({ ...editData, date: e.target.value })}
                  required
                />
                <Input
                  label="Time"
                  type="time"
                  value={editData.time}
                  onChange={(e) => setEditData({ ...editData, time: e.target.value })}
                  required
                />
                <Select
                  label="Duration"
                  value={editData.duration.toString()}
                  onChange={(e) => setEditData({ ...editData, duration: parseInt(e.target.value) })}
                  options={[
                    { value: '15', label: '15 minutes' },
                    { value: '30', label: '30 minutes' },
                    { value: '45', label: '45 minutes' },
                    { value: '60', label: '60 minutes' }
                  ]}
                  required
                />
                <Select
                  label="Appointment Type"
                  value={editData.type}
                  onChange={(e) => setEditData({ ...editData, type: e.target.value as any })}
                  options={[
                    { value: 'consultation', label: 'Consultation' },
                    { value: 'follow_up', label: 'Follow-up' },
                    { value: 'check_up', label: 'Check-up' },
                    { value: 'emergency', label: 'Emergency' },
                    { value: 'procedure', label: 'Procedure' }
                  ]}
                  required
                />
                <Select
                  label="Status"
                  value={editData.status}
                  onChange={(e) => setEditData({ ...editData, status: e.target.value as any })}
                  options={[
                    { value: 'pending', label: 'Pending' },
                    { value: 'confirmed', label: 'Confirmed' },
                    { value: 'checked_in', label: 'Checked In' },
                    { value: 'in_progress', label: 'In Progress' },
                    { value: 'completed', label: 'Completed' },
                    { value: 'cancelled', label: 'Cancelled' },
                    { value: 'no_show', label: 'No Show' }
                  ]}
                  required
                />
              </div>
              <Textarea
                label="Reason for Visit"
                value={editData.reason}
                onChange={(e) => setEditData({ ...editData, reason: e.target.value })}
                placeholder="Brief description of the reason for this appointment..."
              />
              <Textarea
                label="Internal Notes"
                value={editData.notes}
                onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
                placeholder="Any special instructions or notes for staff..."
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-[#666666]">Doctor</p>
                <p className="font-medium text-[#333333]">{doctor?.name || 'Unknown Doctor'}</p>
              </div>
              <div>
                <p className="text-sm text-[#666666]">Date</p>
                <p className="font-medium text-[#333333]">
                  {appointment?.date ? format(new Date(appointment.date), 'MMMM d, yyyy') : 'Not set'}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#666666]">Time</p>
                <p className="font-medium text-[#333333]">{appointment?.time}</p>
              </div>
              <div>
                <p className="text-sm text-[#666666]">Duration</p>
                <p className="font-medium text-[#333333]">{appointment?.duration} minutes</p>
              </div>
              <div>
                <p className="text-sm text-[#666666]">Type</p>
                <p className="font-medium text-[#333333] capitalize">
                  {appointment?.type?.replace('_', ' ')}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#666666]">Status</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  appointment?.status === 'confirmed' ? 'bg-[#d4edda] text-[#155724]' :
                  appointment?.status === 'pending' ? 'bg-[#fff3cd] text-[#856404]' :
                  appointment?.status === 'cancelled' ? 'bg-[#f8d7da] text-[#721c24]' :
                  appointment?.status === 'completed' ? 'bg-[#d1ecf1] text-[#0c5460]' :
                  appointment?.status === 'checked_in' ? 'bg-[#cce5ff] text-[#004085]' :
                  appointment?.status === 'in_progress' ? 'bg-[#d4edda] text-[#155724]' :
                  appointment?.status === 'no_show' ? 'bg-[#f8d7da] text-[#721c24]' :
                  'bg-gray-200 text-gray-800'
                }`}>
                  {appointment?.status?.replace('_', ' ')}
                </span>
              </div>
              {appointment?.reason && (
                <div className="md:col-span-2">
                  <p className="text-sm text-[#666666]">Reason for Visit</p>
                  <p className="font-medium text-[#333333]">{appointment?.reason}</p>
                </div>
              )}
              {appointment?.notes && (
                <div className="md:col-span-2">
                  <p className="text-sm text-[#666666]">Internal Notes</p>
                  <p className="font-medium text-[#333333]">{appointment?.notes}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions - With Workflow Awareness */}
        {!isEditing && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-[#333333] mb-4">Quick Actions</h3>
            
            {/* Show workflow hint */}
            {appointment.status === 'confirmed' && (
              <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Workflow:</strong> Confirmed → Check In → Start → Complete
                  <br />
                  <strong>Note:</strong> You can also use "Edit Appointment" above to change status directly.
                </p>
              </div>
            )}
            
            <div className="flex flex-wrap gap-3">
              {availableActions.canConfirm && (
                <Button
                  variant="secondary"
                  onClick={() => handleQuickStatusUpdate('confirmed')}
                  disabled={isSaving}
                  isLoading={isSaving}
                >
                  Confirm Appointment
                </Button>
              )}
              
              {availableActions.canCheckIn && (
                <Button
                  variant="secondary"
                  onClick={() => handleQuickStatusUpdate('checked_in')}
                  disabled={isSaving}
                  isLoading={isSaving}
                >
                  Check In Patient
                </Button>
              )}
              
              {availableActions.canStart && (
                <Button
                  variant="secondary"
                  onClick={() => handleQuickStatusUpdate('in_progress')}
                  disabled={isSaving}
                  isLoading={isSaving}
                >
                  Start Consultation
                </Button>
              )}
              
              {availableActions.canComplete && (
                <Button
                  variant="secondary"
                  onClick={() => handleQuickStatusUpdate('completed')}
                  disabled={isSaving}
                  isLoading={isSaving}
                >
                  Mark as Completed
                </Button>
              )}
              
              {availableActions.canMarkNoShow && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    if (confirm('Mark this patient as a no-show?')) {
                      handleQuickStatusUpdate('no_show');
                    }
                  }}
                  disabled={isSaving}
                  isLoading={isSaving}
                >
                  No Show
                </Button>
              )}
              
              {availableActions.canCancel && (
                <Button
                  variant="secondary"
                  onClick={() => {
                    if (confirm('Are you sure you want to cancel this appointment?')) {
                      handleQuickStatusUpdate('cancelled');
                    }
                  }}
                  disabled={isSaving}
                  isLoading={isSaving}
                >
                  Cancel Appointment
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </LayoutWrapper>
  );
}