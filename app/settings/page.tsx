'use client';
export const dynamic = 'force-dynamic';

import React from 'react';
import LayoutWrapper from '@/components/layout-wrapper';
import { useApp } from '@/lib/context';
import { User, Bell, Shield, Database } from 'lucide-react';

export default function SettingsPage() {
  const { user } = useApp();

  return (
    <LayoutWrapper title="Settings">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* User Profile */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4 mb-6">
            <User className="h-6 w-6 text-[#4a9aaf]" />
            <h2 className="text-xl font-semibold text-[#333333]">User Profile</h2>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-[#666666]">Name</p>
              <p className="text-[#333333] font-medium">{user?.name ?? 'User'}</p>
            </div>
            <div>
              <p className="text-sm text-[#666666]">Email</p>
              <p className="text-[#333333]">{user?.email ?? 'Not provided'}</p>
            </div>
            <div>
              <p className="text-sm text-[#666666]">Role</p>
              <p className="text-[#333333] capitalize">{user?.role ?? 'Not specified'}</p>
            </div>
            {user?.registrationNumber && (
              <div>
                <p className="text-sm text-[#666666]">Registration Number</p>
                <p className="text-[#333333]">{user?.registrationNumber ?? ''}</p>
              </div>
            )}
            {user?.specialty && (
              <div>
                <p className="text-sm text-[#666666]">Specialty</p>
                <p className="text-[#333333]">{user?.specialty ?? ''}</p>
              </div>
            )}
          </div>
        </div>

        {/* Notifications */}
        {/* <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4 mb-6">
            <Bell className="h-6 w-6 text-[#4a9aaf]" />
            <h2 className="text-xl font-semibold text-[#333333]">Notifications</h2>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <span className="text-[#333333]">Email notifications</span>
              <input
                type="checkbox"
                defaultChecked
                className="rounded border-gray-300 text-[#4a9aaf] focus:ring-[#4a9aaf]"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-[#333333]">SMS notifications</span>
              <input
                type="checkbox"
                defaultChecked
                className="rounded border-gray-300 text-[#4a9aaf] focus:ring-[#4a9aaf]"
              />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-[#333333]">Appointment reminders</span>
              <input
                type="checkbox"
                defaultChecked
                className="rounded border-gray-300 text-[#4a9aaf] focus:ring-[#4a9aaf]"
              />
            </label>
          </div>
        </div> */}

        {/* Security */}
        {/* <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4 mb-6">
            <Shield className="h-6 w-6 text-[#4a9aaf]" />
            <h2 className="text-xl font-semibold text-[#333333]">Security</h2>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-[#666666] mb-2">Password</p>
              <button className="px-4 py-2 bg-[#4a9aaf] text-white rounded-lg hover:bg-[#2c5f6f] transition-colors">
                Change Password
              </button>
            </div>
            <label className="flex items-center justify-between">
              <span className="text-[#333333]">Two-factor authentication</span>
              <input
                type="checkbox"
                className="rounded border-gray-300 text-[#4a9aaf] focus:ring-[#4a9aaf]"
              />
            </label>
          </div>
        </div> */}

        {/* System Info */}
        {/* <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-4 mb-6">
            <Database className="h-6 w-6 text-[#4a9aaf]" />
            <h2 className="text-xl font-semibold text-[#333333]">System Information</h2>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-[#666666]">
              <span className="font-medium">Version:</span> 1.0.0 (Frontend Demo)
            </p>
            <p className="text-sm text-[#666666]">
              <span className="font-medium">Mode:</span> Frontend Only (No Backend)
            </p>
            <p className="text-sm text-[#666666]">
              <span className="font-medium">Data Storage:</span> Local (In-Memory)
            </p>
          </div>
        </div> */}
      </div>
    </LayoutWrapper>
  );
}
