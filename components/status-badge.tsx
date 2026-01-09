'use client';

import React from 'react';
import { AppointmentStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

interface StatusBadgeProps {
  status: AppointmentStatus | string;
  className?: string;
}

const statusStyles: Record<string, string> = {
  confirmed: 'bg-blue-100 text-blue-800',
  pending: 'bg-yellow-100 text-yellow-800',
  cancelled: 'bg-red-100 text-red-800',
  checked_in: 'bg-green-100 text-green-800',
  completed: 'bg-gray-100 text-gray-800',
  active: 'bg-green-100 text-green-800',
  inactive: 'bg-gray-100 text-gray-800',
};

const statusLabels: Record<string, string> = {
  confirmed: 'Confirmed',
  pending: 'Pending',
  cancelled: 'Cancelled',
  checked_in: 'Checked In',
  completed: 'Completed',
  active: 'Active',
  inactive: 'Inactive',
};

export default function StatusBadge({ status, className }: StatusBadgeProps) {
  const styles = statusStyles?.[status ?? ''] ?? 'bg-gray-100 text-gray-800';
  const label = statusLabels?.[status ?? ''] ?? status ?? 'Unknown';

  return (
    <span className={cn('px-2 py-1 rounded text-xs font-medium inline-block', styles, className)}>
      {label}
    </span>
  );
}
