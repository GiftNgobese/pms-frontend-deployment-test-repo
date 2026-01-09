'use client';

import React, { useState, useMemo } from 'react';
import Modal from './modal';
import Button from './button';
import Input from './input';
import Select from './select';
import { Appointment } from '@/lib/types';
import { format, addDays, parse } from 'date-fns';
import { mockDoctors } from '@/lib/mock-data';
import { toast } from 'react-hot-toast';

interface RescheduleAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  appointment: Appointment;
  onReschedule: (newDate: string, newTime: string) => void;
}

const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30'
];

export default function RescheduleAppointmentModal({
  isOpen,
  onClose,
  appointment,
  onReschedule
}: RescheduleAppointmentModalProps) {
  const [newDate, setNewDate] = useState(appointment?.date ?? '');
  const [newTime, setNewTime] = useState(appointment?.time ?? '');
  const [reason, setReason] = useState('');

  const doctor = mockDoctors?.find(d => d?.id === appointment?.doctorId);

  // Get next 30 days as options
  const dateOptions = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 30 }, (_, i) => {
      const date = addDays(today, i);
      const dateStr = format(date, 'yyyy-MM-dd');
      return {
        value: dateStr,
        label: format(date, 'EEEE, MMMM d, yyyy')
      };
    });
  }, []);

  const handleReschedule = () => {
    if (!newDate || !newTime) {
      toast.error('Please select both date and time');
      return;
    }

    onReschedule(newDate, newTime);
    toast.success('Appointment rescheduled successfully!');
    onClose();
  };

  const handleClose = () => {
    setNewDate(appointment?.date ?? '');
    setNewTime(appointment?.time ?? '');
    setReason('');
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Reschedule Appointment"
      size="lg"
    >
      <div className="space-y-6">
        {/* Current Appointment Info */}
        <div className="bg-[#e8f4f7] rounded-lg p-4">
          <h3 className="text-sm font-semibold text-[#2c5f6f] mb-2">Current Appointment</h3>
          <div className="space-y-1 text-sm">
            <p className="text-[#333333]">
              <span className="font-medium">Date:</span> {appointment?.date ? format(new Date(appointment.date), 'MMMM d, yyyy') : ''}
            </p>
            <p className="text-[#333333]">
              <span className="font-medium">Time:</span> {appointment?.time ?? ''}
            </p>
            <p className="text-[#333333]">
              <span className="font-medium">Doctor:</span> {doctor?.name ?? 'Unknown'}
            </p>
            <p className="text-[#333333] capitalize">
              <span className="font-medium">Type:</span> {appointment?.type?.replace('_', ' ') ?? ''}
            </p>
          </div>
        </div>

        {/* New Date Selection */}
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-2">
            New Date *
          </label>
          <Select
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            options={[
              { value: '', label: 'Select a date...' },
              ...dateOptions
            ]}
          />
        </div>

        {/* New Time Selection */}
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-2">
            New Time *
          </label>
          <Select
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            options={[
              { value: '', label: 'Select a time...' },
              ...timeSlots.map(time => ({ value: time, label: time }))
            ]}
          />
        </div>

        {/* Reason */}
        <div>
          <label className="block text-sm font-medium text-[#333333] mb-2">
            Reason for Rescheduling (Optional)
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
            rows={3}
            placeholder="Enter reason for rescheduling..."
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
          <Button
            variant="ghost"
            onClick={handleClose}
          >
            Cancel
          </Button>
          <Button
            onClick={handleReschedule}
          >
            Confirm Reschedule
          </Button>
        </div>
      </div>
    </Modal>
  );
}
 