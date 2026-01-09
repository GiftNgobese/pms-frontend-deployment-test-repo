'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context';
import LayoutWrapper from '@/components/layout-wrapper';
import MetricCard from '@/components/metric-card';
import StatusBadge from '@/components/status-badge';
import Button from '@/components/button';
import { 
  Users, 
  Calendar, 
  ClipboardList, 
  Clock,
  UserPlus,
  CalendarPlus,
  Search,
  FileText
} from 'lucide-react';
import { format } from 'date-fns';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useApp();

  // Redirect to role-specific dashboard
  useEffect(() => {
    if (user?.role === 'receptionist') {
      router.replace('/dashboard/receptionist');
    } else if (user?.role === 'admin') {
      router.replace('/dashboard/admin');
    }
    // Doctor stays on /dashboard (this page)
  }, [user, router]);

  // If not doctor, show loading while redirecting
  if (user?.role !== 'doctor') {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#4a9aaf] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return <DoctorDashboard />;
}

// Doctor Dashboard Component
function DoctorDashboard() {
  const { 
    getTodayAppointments, 
    getPatientById, 
    activities, 
    appointmentsLoading,
    activitiesLoading 
  } = useApp();
  const todayAppointments = getTodayAppointments();
  
  // Calculate metrics
  const completedToday = (todayAppointments ?? []).filter(a => a?.status === 'completed')?.length ?? 0;
  const nextAppointment = (todayAppointments ?? [])
    .filter(a => a?.status !== 'completed' && a?.status !== 'cancelled')
    .sort((a, b) => (a?.time ?? '').localeCompare(b?.time ?? ''))?.[0];
  
  const pendingNotes = 0; // To be calculated from clinical notes API
  const followUps = 0; // To be calculated from appointments API

  // Get upcoming appointments (next 3)
  const upcomingAppointments = (todayAppointments ?? [])
    .filter(a => a?.status !== 'completed' && a?.status !== 'cancelled')
    .sort((a, b) => (a?.time ?? '').localeCompare(b?.time ?? ''))
    .slice(0, 3);

  return (
    <LayoutWrapper title="Doctor Dashboard">
      <div className="space-y-6">
      {/* Welcome Message */}
      <div className="bg-gradient-to-r from-[#4a9aaf] to-[#2c5f6f] rounded-lg p-6 text-white">
        <h2 className="text-2xl font-bold mb-2">Good Morning, Dr. Johnson!</h2>
        <p className="text-[#e8f4f7]">You have {todayAppointments?.length ?? 0} appointments scheduled for today.</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="TODAY'S PATIENTS"
          value={todayAppointments?.length ?? 0}
          subtitle={`${completedToday} completed`}
          icon={Users}
        />
        <MetricCard
          title="NEXT APPOINTMENT"
          value={nextAppointment?.time ?? 'None'}
          subtitle={nextAppointment ? 'In progress' : 'No appointments'}
          icon={Clock}
        />
        <MetricCard
          title="PENDING NOTES"
          value={pendingNotes}
          subtitle="Requires attention"
          icon={ClipboardList}
        />
        <MetricCard
          title="FOLLOW-UPS"
          value={followUps}
          subtitle="This week"
          icon={Calendar}
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-[#333333] mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link href="/appointments/new">
            <Button variant="secondary" fullWidth className="h-full">
              <div className="flex flex-col items-center gap-2 py-2">
                <CalendarPlus className="h-6 w-6" />
                <span>New Appointment</span>
              </div>
            </Button>
          </Link>
          <Link href="/appointments">
            <Button variant="secondary" fullWidth className="h-full">
              <div className="flex flex-col items-center gap-2 py-2">
                <Calendar className="h-6 w-6" />
                <span>View Schedule</span>
              </div>
            </Button>
          </Link>
          <Link href="/patients">
            <Button variant="secondary" fullWidth className="h-full">
              <div className="flex flex-col items-center gap-2 py-2">
                <Search className="h-6 w-6" />
                <span>Patient Search</span>
              </div>
            </Button>
          </Link>
          <Link href="/patients/new">
            <Button variant="secondary" fullWidth className="h-full">
              <div className="flex flex-col items-center gap-2 py-2">
                <UserPlus className="h-6 w-6" />
                <span>New Patient</span>
              </div>
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-[#333333]">Today's Schedule</h3>
            <Link href="/appointments">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingAppointments?.length > 0 ? (
              (upcomingAppointments ?? []).map((appointment) => {
                const patient = getPatientById(appointment?.patientId ?? '');
                return (
                  <div 
                    key={appointment?.id}
                    className="flex items-center justify-between p-3 bg-[#f8f9fa] rounded-lg hover:bg-[#e8f4f7] transition-colors"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-[#333333]">
                        {patient?.firstName ?? ''} {patient?.lastName ?? ''}
                      </p>
                      <p className="text-sm text-[#666666] capitalize">
                        {appointment?.type?.replace('_', ' ') ?? ''}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-[#333333]">{appointment?.time ?? ''}</p>
                      <StatusBadge status={appointment?.status ?? ''} className="mt-1" />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-center text-[#666666] py-8">No upcoming appointments</p>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-[#333333] mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {(activities ?? []).slice(0, 5).map((activity) => (
              <div key={activity?.id} className="flex items-start gap-3 p-3 bg-[#f8f9fa] rounded-lg">
                <div className="h-8 w-8 rounded-full bg-[#e8f4f7] flex items-center justify-center flex-shrink-0">
                  <FileText className="h-4 w-4 text-[#4a9aaf]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#333333]">
                    {activity?.description ?? ''}
                  </p>
                  <p className="text-sm text-[#666666] truncate">
                    {activity?.patientName ?? ''}
                    {activity?.doctorName && ` • ${activity?.doctorName ?? ''}`}
                  </p>
                  <p className="text-xs text-[#999999] mt-1">
                    {activity?.timestamp ? format(new Date(activity.timestamp), 'HH:mm') : ''}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Tasks */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-[#333333] mb-4">Pending Tasks</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 border-l-4 border-[#ffc107] bg-[#fffbf0] rounded">
            <div>
              <p className="font-medium text-[#333333]">Complete Clinical Notes</p>
              <p className="text-sm text-[#666666]">Patient: Robert Wilson • Date: Today</p>
            </div>
            <Button size="sm">Complete</Button>
          </div>
          <div className="flex items-center justify-between p-4 border-l-4 border-[#dc3545] bg-[#fff5f5] rounded">
            <div>
              <p className="font-medium text-[#333333]">Review Lab Results</p>
              <p className="text-sm text-[#666666]">Patient: Emma Thompson • Urgent</p>
            </div>
            <Button size="sm">Review</Button>
          </div>
        </div>
      </div>
      </div>
    </LayoutWrapper>
  );
}



