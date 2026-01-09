'use client';

import React from 'react';
import { Bell, Search } from 'lucide-react';
import { useApp } from '@/lib/context';

interface HeaderProps {
  title?: string;
}

export default function Header({ title }: HeaderProps) {
  const { user } = useApp();

  return (
    <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
      {/* Page Title */}
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-[#333333]">{title ?? 'Dashboard'}</h1>
      </div>

      {/* Right Section: Search, Notifications, User */}
      <div className="flex items-center gap-4">
        {/* Search - For future implementation */}
        <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#f8f9fa] rounded-lg">
          <Search className="h-4 w-4 text-[#666666]" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm text-[#333333] placeholder:text-[#666666] w-48"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-[#f8f9fa] transition-colors">
          <Bell className="h-5 w-5 text-[#666666]" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-[#dc3545] rounded-full" />
        </button>

        {/* User Avatar */}
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-[#4a9aaf] flex items-center justify-center">
            <span className="text-xs font-bold text-white">
              {user?.name?.split(' ')?.map(n => n?.[0])?.join('') ?? 'U'}
            </span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-[#333333]">{user?.name ?? 'User'}</p>
            <p className="text-xs text-[#666666] capitalize">{user?.role ?? 'Role'}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
