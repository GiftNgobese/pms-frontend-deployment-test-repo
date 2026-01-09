'use client';

import React, { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  trend?: {
    value: string;
    isPositive?: boolean;
  };
}

export default function MetricCard({ title, value, subtitle, icon: Icon, trend }: MetricCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-[#666666] mb-1">{title ?? ''}</p>
          <p className="text-3xl font-bold text-[#2c5f6f] mb-2">{value ?? '0'}</p>
          {subtitle && (
            <p className="text-sm text-[#666666]">{subtitle}</p>
          )}
          {trend && (
            <p className={`text-sm font-medium mt-2 ${trend?.isPositive ? 'text-[#28a745]' : 'text-[#dc3545]'}`}>
              {trend?.isPositive ? '↑' : '↓'} {trend?.value ?? ''}
            </p>
          )}
        </div>
        {Icon && (
          <div className="h-12 w-12 rounded-lg bg-[#e8f4f7] flex items-center justify-center">
            <Icon className="h-6 w-6 text-[#4a9aaf]" />
          </div>
        )}
      </div>
    </div>
  );
}
