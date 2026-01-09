'use client';

import React, { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@/lib/auth-context';
import { AppProvider } from '@/lib/context';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <AppProvider>
        {children}
        <Toaster position="top-right" />
      </AppProvider>
    </AuthProvider>
  );
}
