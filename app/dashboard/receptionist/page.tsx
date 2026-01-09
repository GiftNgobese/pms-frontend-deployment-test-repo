'use client';

import React from 'react';
import LayoutWrapper from '@/components/layout-wrapper';
import MetricCard from '@/components/metric-card';
import StatusBadge from '@/components/status-badge';
import Button from '@/components/button';
import { useApp } from '@/lib/context';
import { 
  Users, 
  Calendar, 
  Clock,
  UserPlus,
  CheckCircle,
  UserCheck
} from 'lucide-react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default function ReceptionistDashboard() {
  const router = useRouter();
  const { getTodayAppointments, getPatientById, patients } = useApp();
  const todayAppointments = getTodayAppointments();
  
  // Calculate metrics
  const checkedIn = (todayAppointments ?? []).filter(a => a?.status === 'checked_in')?.length ?? 0;
  const waiting = (todayAppointments ?? []).filter(a => a?.status === 'checked_in' || a?.status === 'confirmed')?.length ?? 0;
  const completed = (todayAppointments ?? []).filter(a => a?.status === 'completed')?.length ?? 0;
  const totalPatients = patients?.length ?? 0;

  // Get upcoming check-ins (next 5)
  const upcomingCheckIns = (todayAppointments ?? [])
    .filter(a => a?.status === 'confirmed')
    .sort((a, b) => (a?.time ?? '').localeCompare(b?.time ?? ''))
    .slice(0, 5);

  // Get checked-in patients
  const checkedInPatients = (todayAppointments ?? [])
    .filter(a => a?.status === 'checked_in')
    .sort((a, b) => (a?.checkedInAt ?? '').localeCompare(b?.checkedInAt ?? ''))
    .slice(0, 5);

  return (
    <LayoutWrapper title="Receptionist Dashboard">
      <div className="space-y-6">
        {/* Welcome Message */}
        <div className="bg-gradient-to-r from-[#4a9aaf] to-[#2c5f6f] rounded-lg p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">Good Morning!</h2>
          <p className="text-[#e8f4f7]">{todayAppointments?.length ?? 0} appointments scheduled today • {waiting} waiting</p>
        </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Today's Appointments"
          value={todayAppointments?.length?.toString() ?? '0'}
          icon={Calendar}
        />
        <MetricCard
          title="Checked In"
          value={checkedIn?.toString() ?? '0'}
          icon={CheckCircle}
        />
        <MetricCard
          title="Waiting Room"
          value={waiting?.toString() ?? '0'}
          icon={Clock}
        />
        <MetricCard
          title="Total Patients"
          value={totalPatients?.toString() ?? '0'}
          icon={Users}
          trend={{ value: '+5%', isPositive: true }}
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button
            onClick={() => router.push('/patients/new')}
            className="flex flex-col items-center gap-2 h-auto py-4 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300"
          >
            <UserPlus className="h-6 w-6 text-[#4a9aaf]" />
            <span className="text-sm font-medium">Register Patient</span>
          </Button>
          <Button
            onClick={() => router.push('/appointments/new')}
            className="flex flex-col items-center gap-2 h-auto py-4 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300"
          >
            <Calendar className="h-6 w-6 text-[#4a9aaf]" />
            <span className="text-sm font-medium">Book Appointment</span>
          </Button>
          <Button
            onClick={() => router.push('/patients')}
            className="flex flex-col items-center gap-2 h-auto py-4 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300"
          >
            <Users className="h-6 w-6 text-[#4a9aaf]" />
            <span className="text-sm font-medium">Patient Search</span>
          </Button>
          <Button
            onClick={() => router.push('/appointments')}
            className="flex flex-col items-center gap-2 h-auto py-4 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300"
          >
            <Calendar className="h-6 w-6 text-[#4a9aaf]" />
            <span className="text-sm font-medium">View Schedule</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Checked-In Patients */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Checked-In Patients</h3>
            <UserCheck className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {checkedInPatients?.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No checked-in patients</p>
            ) : (
              checkedInPatients?.map((appointment) => {
                const patient = getPatientById(appointment?.patientId ?? '');
                return (
                  <div
                    key={appointment?.id}
                    className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg hover:bg-green-100 transition-colors cursor-pointer"
                    onClick={() => router.push(`/appointments`)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white font-semibold">
                        {patient?.firstName?.charAt(0) ?? 'P'}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {patient?.firstName ?? ''} {patient?.lastName ?? ''}
                        </div>
                        <div className="text-sm text-gray-600">
                          Checked in {appointment?.checkedInAt ? format(new Date(appointment.checkedInAt), 'h:mm a') : 'recently'}
                        </div>
                      </div>
                    </div>
                    <StatusBadge status={appointment?.status ?? 'confirmed'} />
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Upcoming Check-Ins */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Check-Ins</h3>
            <Clock className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {upcomingCheckIns?.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No upcoming check-ins</p>
            ) : (
              upcomingCheckIns?.map((appointment) => {
                const patient = getPatientById(appointment?.patientId ?? '');
                return (
                  <div
                    key={appointment?.id}
                    className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                    onClick={() => router.push(`/appointments`)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#4a9aaf] flex items-center justify-center text-white font-semibold">
                        {patient?.firstName?.charAt(0) ?? 'P'}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {patient?.firstName ?? ''} {patient?.lastName ?? ''}
                        </div>
                        <div className="text-sm text-gray-600">
                          {format(new Date(`2024-01-01T${appointment?.time ?? '09:00'}`), 'h:mm a')}
                        </div>
                      </div>
                    </div>
                    <StatusBadge status={appointment?.status ?? 'confirmed'} />
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
      </div>
    </LayoutWrapper>
  );
}
