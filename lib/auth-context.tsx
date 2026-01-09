'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import toast from 'react-hot-toast';

interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string | null;
  role: string;
  role_display: string;
  preferred_language: string;
  profile_picture: string | null;
  is_email_verified: boolean;
  created_at: string;
}

interface AuthTokens {
  access: string;
  refresh: string;
}

interface AuthContextType {
  user: User | null;
  tokens: AuthTokens | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  refreshAccessToken: () => Promise<string | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_STORAGE_KEY = 'clinic_auth_tokens';
const USER_STORAGE_KEY = 'clinic_user_data';

// Map backend roles to frontend roles
const ROLE_MAPPING: Record<string, string> = {
  'super_admin': 'admin',
  'admin': 'admin',
  'doctor': 'doctor',
  'receptionist': 'receptionist',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [tokens, setTokens] = useState<AuthTokens | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  // Load auth data from localStorage on mount
  useEffect(() => {
    const loadAuthData = () => {
      try {
        const storedTokens = localStorage.getItem(TOKEN_STORAGE_KEY);
        const storedUser = localStorage.getItem(USER_STORAGE_KEY);

        if (storedTokens && storedUser) {
          const parsedTokens = JSON.parse(storedTokens);
          const parsedUser = JSON.parse(storedUser);
          setTokens(parsedTokens);
          setUser(parsedUser);
        }
      } catch (error) {
        console.error('Error loading auth data:', error);
        // Clear corrupted data
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        localStorage.removeItem(USER_STORAGE_KEY);
      } finally {
        setIsLoading(false);
      }
    };

    loadAuthData();
  }, []);

  // Redirect logic based on authentication state
  useEffect(() => {
    if (isLoading) return;

    const publicPaths = ['/', '/login'];
    const isPublicPath = publicPaths.includes(pathname);

    if (!user && !isPublicPath) {
      // User not authenticated, redirect to login
      router.push('/login');
    } else if (user && isPublicPath) {
      // User authenticated but on public page, redirect to dashboard
      const mappedRole = ROLE_MAPPING[user.role] || 'doctor';
      if (mappedRole === 'admin') {
        router.push('/dashboard/admin');
      } else if (mappedRole === 'receptionist') {
        router.push('/dashboard/receptionist');
      } else {
        router.push('/dashboard');
      }
    }
  }, [user, pathname, router, isLoading]);

  const login = async (email: string, password: string) => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://pms-drf-latest-backend.onrender.com';
      const response = await fetch(`${apiUrl}/auth/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }

      const data = await response.json();
      
      // Store tokens and user data
      localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(data.tokens));
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
      
      setTokens(data.tokens);
      setUser(data.user);

      toast.success('Login successful!');

      // Redirect based on role
      const mappedRole = ROLE_MAPPING[data.user.role] || 'doctor';
      if (mappedRole === 'admin') {
        router.push('/dashboard/admin');
      } else if (mappedRole === 'receptionist') {
        router.push('/dashboard/receptionist');
      } else {
        router.push('/dashboard');
      }
    } catch (error: any) {
      console.error('Login error:', error);
      toast.error(error.message || 'Failed to login. Please check your credentials.');
      throw error;
    }
  };

  const logout = () => {
    // Clear tokens and user data
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY);
    setTokens(null);
    setUser(null);
    
    toast.success('Logged out successfully');
    router.push('/login');
  };

  const refreshAccessToken = async (): Promise<string | null> => {
    try {
      if (!tokens?.refresh) {
        throw new Error('No refresh token available');
      }

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://pms-drf-latest-backend.onrender.com';
      const response = await fetch(`${apiUrl}/api/auth/token/refresh/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh: tokens.refresh }),
      });

      if (!response.ok) {
        throw new Error('Token refresh failed');
      }

      const data = await response.json();
      const newTokens = {
        access: data.access,
        refresh: tokens.refresh, // Keep the same refresh token
      };

      localStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(newTokens));
      setTokens(newTokens);

      return data.access;
    } catch (error) {
      console.error('Token refresh error:', error);
      // If refresh fails, logout user
      logout();
      return null;
    }
  };

  const value: AuthContextType = {
    user,
    tokens,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    refreshAccessToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

// Helper to get mapped role for routing
export function getMappedRole(backendRole: string): 'doctor' | 'receptionist' | 'admin' {
  return (ROLE_MAPPING[backendRole] || 'doctor') as 'doctor' | 'receptionist' | 'admin';
}









