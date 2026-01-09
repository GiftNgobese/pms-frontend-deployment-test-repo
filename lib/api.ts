'use client';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://pms-drf-latest-backend.onrender.com';

interface RequestOptions extends RequestInit {
  requiresAuth?: boolean;
} 

/**
 * Get stored auth tokens from localStorage
 */
function getTokens() {
  if (typeof window === 'undefined') return null;
  
  try {
    const tokens = localStorage.getItem('clinic_auth_tokens');
    return tokens ? JSON.parse(tokens) : null;
  } catch (error) {
    console.error('Error getting tokens:', error);
    return null;
  }
}

/**
 * Refresh access token using refresh token
 */
async function refreshToken(): Promise<string | null> {
  try {
    const tokens = getTokens();
    if (!tokens?.refresh) return null;

    const response = await fetch(`${API_BASE_URL}/api/auth/token/refresh/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh: tokens.refresh }),
    });

    if (!response.ok) throw new Error('Token refresh failed');

    const data = await response.json();
    const newTokens = {
      access: data.access,
      refresh: tokens.refresh,
    };

    localStorage.setItem('clinic_auth_tokens', JSON.stringify(newTokens));
    return data.access;
  } catch (error) {
    console.error('Token refresh error:', error);
    // Clear invalid tokens
    localStorage.removeItem('clinic_auth_tokens');
    localStorage.removeItem('clinic_user_data');
    // Redirect to login
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    return null;
  }
}

/**
 * Make an authenticated API request
 */
export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { requiresAuth = true, headers = {}, ...restOptions } = options;

  // Build full URL
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;

  // Prepare headers
  const requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(headers as Record<string, string>),
  };

  // Add auth token if required
  if (requiresAuth) {
    const tokens = getTokens();
    if (tokens?.access) {
      requestHeaders['Authorization'] = `Bearer ${tokens.access}`;
    }
  }

  try {
    // Make initial request
    let response = await fetch(url, {
      ...restOptions,
      headers: requestHeaders,
    });

    // If unauthorized and requires auth, try to refresh token
    if (response.status === 401 && requiresAuth) {
      const newAccessToken = await refreshToken();
      
      if (newAccessToken) {
        // Retry request with new token
        requestHeaders['Authorization'] = `Bearer ${newAccessToken}`;
        response = await fetch(url, {
          ...restOptions,
          headers: requestHeaders,
        });
      } else {
        throw new Error('Authentication failed');
      }
    }

    // Handle non-JSON responses
    const contentType = response.headers.get('content-type');
    if (contentType && !contentType.includes('application/json')) {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return (await response.text()) as unknown as T;
    }

    // Parse JSON response
    const data = await response.json();

    // Check if response is ok
    if (!response.ok) {
      throw new Error(data.message || data.error || `HTTP error! status: ${response.status}`);
    }

    return data as T;
  } catch (error: any) {
    console.error('API request error:', error);
    throw error;
  }
}

/**
 * Convenience methods for common HTTP verbs
 */
export const api = {
  get: <T = any>(endpoint: string, options?: RequestOptions) =>
    apiRequest<T>(endpoint, { ...options, method: 'GET' }),

  post: <T = any>(endpoint: string, data?: any, options?: RequestOptions) =>
    apiRequest<T>(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(data),
    }),

  put: <T = any>(endpoint: string, data?: any, options?: RequestOptions) =>
    apiRequest<T>(endpoint, {
      ...options,
      method: 'PUT',
      body: JSON.stringify(data),
    }),

  patch: <T = any>(endpoint: string, data?: any, options?: RequestOptions) =>
    apiRequest<T>(endpoint, {
      ...options,
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  delete: <T = any>(endpoint: string, options?: RequestOptions) =>
    apiRequest<T>(endpoint, { ...options, method: 'DELETE' }),
};

/**
 * API endpoints for the application (matching Django backend)
 */
export const endpoints = {
  // Authentication
  auth: {
    login: '/auth/login/',     
    logout: '/auth/logout/',
    refresh: '/auth/token/refresh/',  
    profile: '/auth/profile/',
    changePassword: '/auth/change-password/',
  },

  // Patients
  patients: {
    list: '/api/patients/',
    detail: (id: string) => `/api/patients/${id}/`,
    create: '/api/patients/create/',
    update: (id: string) => `/api/patients/${id}/update/`,
    delete: (id: string) => `/api/patients/${id}/delete/`,
    statistics: '/api/patients/statistics/',
    medicalHistory: (patientId: string) => `/api/patients/${patientId}/medical-history/`,
    // Patient allergies
    allergies: (patientId: string) => `/api/patients/${patientId}/allergies/`,
    allergyDetail: (patientId: string, id: string) => `/api/patients/${patientId}/allergies/${id}/`,
    // Patient medications
    medications: (patientId: string) => `/api/patients/${patientId}/medications/`,
    medicationDetail: (patientId: string, id: string) => `/api/patients/${patientId}/medications/${id}/`,
    // Patient conditions
    conditions: (patientId: string) => `/api/patients/${patientId}/conditions/`,
    conditionDetail: (patientId: string, id: string) => `/api/patients/${patientId}/conditions/${id}/`,
  },

  // Appointments
  appointments: {
    list: '/api/appointments/', 
    detail: (id: string) => `/api/appointments/${id}/`,
    create: '/api/appointments/create/',
    update: (id: string) => `/api/appointments/${id}/update/`,
    delete: (id: string) => `/api/appointments/${id}/delete/`,
    today: '/api/appointments/today/',
    statistics: '/api/appointments/statistics/',
    checkAvailability: '/api/appointments/check-availability/',
    reschedule: (id: string) => `/api/appointments/${id}/reschedule/`,
    cancel: (id: string) => `/api/appointments/${id}/cancel/`,
    doctorSchedule: (doctorId: string) => `/api/appointments/doctors/${doctorId}/schedule/`,
  },

  // Clinical Notes
  clinicalNotes: {
    list: '/api/clinical-notes/',
    detail: (id: string) => `/api/clinical-notes/${id}/`,
    create: '/api/clinical-notes/create/',
    update: (id: string) => `/api/clinical-notes/${id}/update/`,
    delete: (id: string) => `/api/clinical-notes/${id}/delete/`,
  },

  // Vital Signs
  vitalSigns: {
    list: '/api/vital-signs/',
    detail: (id: string) => `/api/vital-signs/${id}/`,
    create: '/api/vital-signs/create/',
  },

  // Staff/Users
  staff: {
    list: '/api/users/',
    detail: (id: string) => `/api/users/${id}/`,
    create: '/api/users/create/',
    update: (id: string) => `/api/users/${id}/update/`,
    delete: (id: string) => `/api/users/${id}/delete/`,
  },

  users: {
    list: '/api/users/',
    detail: (id: string) => `/api/users/${id}/`,
    create: '/api/users/create/',
    update: (id: string) => `/api/users/${id}/update/`,
    delete: (id: string) => `/api/users/${id}/delete/`,
  },

  // Activities
  activities: {
    list: '/api/activities/',
    recent: '/api/activities/recent/',
    create: '/api/activities/create/',
  },
};

/**
 * Helper function to handle file uploads
 */
export async function uploadFile(
  endpoint: string,
  file: File,
  additionalData?: Record<string, any>
): Promise<any> {
  const tokens = getTokens();
  const formData = new FormData();
  formData.append('file', file);

  if (additionalData) {
    Object.entries(additionalData).forEach(([key, value]) => {
      formData.append(key, value);
    });
  }

  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${tokens?.access}`,
    },
    body: formData,
  });

  if (response.status === 401) {
    const newAccessToken = await refreshToken();
    if (newAccessToken) {
      const retryResponse = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${newAccessToken}`,
        },
        body: formData,
      });
      return retryResponse.json();
    }
  }

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'File upload failed');
  }

  return response.json();
}
