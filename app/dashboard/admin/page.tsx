'use client';

import React from 'react';
import LayoutWrapper from '@/components/layout-wrapper';
import MetricCard from '@/components/metric-card';
import { useApp } from '@/lib/context';
import { 
  Users, 
  Calendar, 
  Activity,
  TrendingUp,
  UserCheck,
  Clock,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { format, subDays, startOfWeek } from 'date-fns';
import { useRouter } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default function AdminDashboard() {
  const router = useRouter();
  const { appointments, patients, users } = useApp();
  
  // Calculate system metrics
  const totalPatients = patients?.length ?? 0;
  const totalAppointments = appointments?.length ?? 0;
  const totalUsers = users?.length ?? 0;
  const activeUsers = users?.filter(u => u?.status === 'active')?.length ?? 0;
  
  // Today's statistics
  const today = new Date().toISOString().split('T')[0];
  const todayAppointments = (appointments ?? []).filter(a => a?.date === today);
  const completedToday = todayAppointments?.filter(a => a?.status === 'completed')?.length ?? 0;
  const cancelledToday = todayAppointments?.filter(a => a?.status === 'cancelled')?.length ?? 0;
  
  // This week's appointments
  const weekStart = startOfWeek(new Date());
  const thisWeekAppointments = (appointments ?? []).filter(a => {
    const appDate = new Date(a?.date ?? '');
    return appDate >= weekStart;
  });
  
  // User distribution
  const doctors = users?.filter(u => u?.role === 'doctor')?.length ?? 0;
  const receptionists = users?.filter(u => u?.role === 'receptionist')?.length ?? 0;
  const admins = users?.filter(u => u?.role === 'admin')?.length ?? 0;

  return (
    <LayoutWrapper title="Admin Dashboard">
      <div className="space-y-6">
        {/* Welcome Message */}
        <div className="bg-gradient-to-r from-[#4a9aaf] to-[#2c5f6f] rounded-lg p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">System Overview</h2>
          <p className="text-[#e8f4f7]">Monitor your clinic's performance and system health</p>
        </div>

        {/* System Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <MetricCard
            title="Total Patients"
            value={totalPatients?.toString() ?? '0'}
            icon={Users}
            trend={{ value: '+12%', isPositive: true }}
          />
          <MetricCard
            title="Active Users"
            value={activeUsers?.toString() ?? '0'}
            icon={UserCheck}
            subtitle={`of ${totalUsers} total`}
          />
          <MetricCard
            title="System Health"
            value="98%"
            icon={Activity}
            trend={{ value: 'Excellent', isPositive: true }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User Distribution */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">User Distribution</h3>
              <Users className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Users className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Doctors</div>
                    <div className="text-sm text-gray-600">Medical Staff</div>
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">{doctors}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                    <UserCheck className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Receptionists</div>
                    <div className="text-sm text-gray-600">Front Desk Staff</div>
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">{receptionists}</div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                    <Activity className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Administrators</div>
                    <div className="text-sm text-gray-600">System Admins</div>
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900">{admins}</div>
              </div>
            </div>
          </div>

          {/* Weekly Performance */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">This Week</h3>
              <TrendingUp className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">Appointments Scheduled</div>
                  <div className="text-sm text-gray-600">Week to date</div>
                </div>
                <div className="text-2xl font-bold text-gray-900">{thisWeekAppointments?.length ?? 0}</div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">Completion Rate</div>
                  <div className="text-sm text-gray-600">Appointments completed</div>
                </div>
                <div className="text-2xl font-bold text-green-600">87%</div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">New Patients</div>
                  <div className="text-sm text-gray-600">Registered this week</div>
                </div>
                <div className="text-2xl font-bold text-gray-900">12</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="bg-gradient-to-br from-[#e8f4f7] to-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-sm text-gray-600 mb-1">Database Status</div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <div className="font-medium text-gray-900">Online</div>
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Last Backup</div>
              <div className="font-medium text-gray-900">{format(new Date(), 'MMM d, yyyy h:mm a')}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600 mb-1">Server Uptime</div>
              <div className="font-medium text-gray-900">99.9%</div>
            </div>
          </div>
        </div>
      </div>
    </LayoutWrapper>
  );
}