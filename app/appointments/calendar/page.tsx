'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useMemo } from 'react';
import LayoutWrapper from '@/components/layout-wrapper';
import Button from '@/components/button';
import { useApp } from '@/lib/context';
import { Appointment } from '@/lib/types';
import { ChevronLeft, ChevronRight, Plus, Clock, User } from 'lucide-react';
import Link from 'next/link';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths, startOfWeek, endOfWeek, isSameMonth } from 'date-fns';

export default function CalendarPage() {
  const { appointments, patients, users } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

  // Get doctors from users
  const doctors = users?.filter(u => u.role === 'doctor') || [];

  // Get calendar days
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  // Get appointments for selected date
  const selectedDateAppointments = useMemo(() => {
    if (!selectedDate) return [];
    return (appointments || []).filter(apt => 
      isSameDay(new Date(apt?.date ?? ''), selectedDate)
    ).sort((a, b) => (a?.time ?? '').localeCompare(b?.time ?? ''));
  }, [appointments, selectedDate]);

  // Get appointment for a specific day
  const getAppointmentsForDay = (day: Date) => {
    return (appointments || []).filter(apt => 
      isSameDay(new Date(apt?.date ?? ''), day)
    );
  };

  const handlePreviousMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const handleToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };

  const appointment = selectedAppointment;
  const patient = appointment ? patients?.find(p => p?.id === (appointment?.patientId ?? '')) : null;
  const doctor = appointment ? doctors?.find(d => d?.id === (appointment?.doctorId ?? '')) : null;

  return (
    <LayoutWrapper title="Appointment Calendar">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={handlePreviousMonth}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <h2 className="text-2xl font-semibold text-[#333333]">
              {format(currentDate, 'MMMM yyyy')}
            </h2>
            <Button variant="ghost" size="sm" onClick={handleNextMonth}>
              <ChevronRight className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleToday}>
              Today
            </Button>
          </div>
          <Link href="/appointments/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Appointment
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            {/* Day headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center text-sm font-medium text-[#666666] py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar days */}
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day, index) => {
                const dayAppointments = getAppointmentsForDay(day);
                const isToday = isSameDay(day, new Date());
                const isSelected = selectedDate && isSameDay(day, selectedDate);
                const isCurrentMonth = isSameMonth(day, currentDate);

                return (
                  <button
                    key={index}
                    onClick={() => setSelectedDate(day)}
                    className={`
                      min-h-[80px] p-2 rounded-lg border transition-all
                      ${isSelected ? 'border-[#4a9aaf] bg-[#e8f4f7]' : 'border-gray-200 hover:border-[#4a9aaf]'}
                      ${!isCurrentMonth ? 'opacity-40' : ''}
                      ${isToday ? 'bg-[#fff9e6]' : ''}
                    `}
                  >
                    <div className={`text-sm font-medium mb-1 ${isToday ? 'text-[#f39c12]' : 'text-[#333333]'}`}>
                      {format(day, 'd')}
                    </div>
                    {dayAppointments.length > 0 && (
                      <div className="space-y-1">
                        {dayAppointments.slice(0, 2).map(apt => (
                          <div
                            key={apt?.id}
                            className={`text-xs px-1 py-0.5 rounded truncate ${
                              apt?.status === 'confirmed' ? 'bg-[#d4edda] text-[#155724]' :
                              apt?.status === 'pending' ? 'bg-[#fff3cd] text-[#856404]' :
                              apt?.status === 'cancelled' ? 'bg-[#f8d7da] text-[#721c24]' :
                              'bg-[#d1ecf1] text-[#0c5460]'
                            }`}
                          >
                            {apt?.time}
                          </div>
                        ))}
                        {dayAppointments.length > 2 && (
                          <div className="text-xs text-[#666666]">
                            +{dayAppointments.length - 2} more
                          </div>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sidebar - Selected Date Appointments */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-[#333333] mb-4">
              {selectedDate ? format(selectedDate, 'MMMM d, yyyy') : 'Select a date'}
            </h3>

            {selectedDate && selectedDateAppointments.length === 0 && (
              <p className="text-[#666666] text-sm">No appointments scheduled</p>
            )}

            <div className="space-y-3">
              {selectedDateAppointments.map(apt => {
                const aptPatient = patients?.find(p => p?.id === apt?.patientId);
                const aptDoctor = doctors?.find(d => d?.id === apt?.doctorId);
                
                return (
                  <button
                    key={apt?.id}
                    onClick={() => setSelectedAppointment(apt)}
                    className={`
                      w-full text-left p-3 rounded-lg border transition-all
                      ${selectedAppointment?.id === apt?.id ? 'border-[#4a9aaf] bg-[#e8f4f7]' : 'border-gray-200 hover:border-[#4a9aaf]'}
                    `}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-medium text-[#333333]">
                        {aptPatient?.firstName} {aptPatient?.lastName}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        apt?.status === 'confirmed' ? 'bg-[#d4edda] text-[#155724]' :
                        apt?.status === 'pending' ? 'bg-[#fff3cd] text-[#856404]' :
                        apt?.status === 'cancelled' ? 'bg-[#f8d7da] text-[#721c24]' :
                        'bg-[#d1ecf1] text-[#0c5460]'
                      }`}>
                        {apt?.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#666666]">
                      <Clock className="h-4 w-4" />
                      <span>{apt?.time}</span>
                      <span>•</span>
                      <span>{apt?.duration} min</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#666666] mt-1">
                      <User className="h-4 w-4" />
                      <span>{aptDoctor?.name || 'Unknown Doctor'}</span>
                    </div>
                    {apt?.reason && (
                      <p className="text-sm text-[#666666] mt-2 line-clamp-2">
                        {apt?.reason}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Appointment Details */}
            {selectedAppointment && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-[#333333] mb-3">Appointment Details</h4>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-[#666666]">Patient:</span>
                    <p className="font-medium text-[#333333]">
                      {patient?.firstName} {patient?.lastName}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#666666]">Doctor:</span>
                    <p className="font-medium text-[#333333]">
                      {doctor?.name || 'Unknown Doctor'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#666666]">Type:</span>
                    <p className="font-medium text-[#333333] capitalize">
                      {selectedAppointment?.type?.replace('_', ' ')}
                    </p>
                  </div>
                  {selectedAppointment?.reason && (
                    <div>
                      <span className="text-[#666666]">Reason:</span>
                      <p className="font-medium text-[#333333]">
                        {selectedAppointment?.reason}
                      </p>
                    </div>
                  )}
                  {selectedAppointment?.notes && (
                    <div>
                      <span className="text-[#666666]">Notes:</span>
                      <p className="font-medium text-[#333333]">
                        {selectedAppointment?.notes}
                      </p>
                    </div>
                  )}
                </div>
                <div className="mt-4">
                  <Link href={`/appointments/${selectedAppointment?.id}`}>
                    <Button size="sm" className="w-full">
                      View Full Details
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  );
}


