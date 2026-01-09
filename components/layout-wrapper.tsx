'use client';

import React, { ReactNode } from 'react';
import Sidebar from './sidebar';
import Header from './header';

interface LayoutWrapperProps {
  children: ReactNode;
  title?: string;
}

export default function LayoutWrapper({ children, title }: LayoutWrapperProps) {
  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="lg:pl-64">
        {/* Header */}
        <Header title={title} />

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
