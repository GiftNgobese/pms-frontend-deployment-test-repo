// 'use client';

// import React, { useState, useEffect } from 'react';
// import { useRouter, useParams } from 'next/navigation';
// import { useApp } from '@/lib/context';
// import { User, UserRole } from '@/lib/types';
// import Button from '@/components/button';
// import Input from '@/components/input';
// import Select from '@/components/select';
// import LoadingSpinner from '@/components/loading-spinner';
// import { ArrowLeft } from 'lucide-react';
// import { toast } from 'react-hot-toast';

// export default function EditUserPage() {
//   const router = useRouter();
//   const params = useParams();
//   const userId = params?.id as string;
//   const { users, getUserById, updateUser, user: currentUser } = useApp();
//   const [loading, setLoading] = useState(true);
//   const [user, setUser] = useState<User | null>(null);
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     role: 'receptionist' as UserRole,
//     department: '',
//     specialty: '',
//     registrationNumber: '',
//     status: 'active' as 'active' | 'inactive'
//   });

//   useEffect(() => {
//     if (userId) {
//       const foundUser = getUserById(userId);
//       if (foundUser) {
//         setUser(foundUser);
//         setFormData({
//           name: foundUser?.name ?? '',
//           email: foundUser?.email ?? '',
//           phone: foundUser?.phone ?? '',
//           role: foundUser?.role ?? 'receptionist',
//           department: foundUser?.department ?? '',
//           specialty: foundUser?.specialty ?? '',
//           registrationNumber: foundUser?.registrationNumber ?? '',
//           status: foundUser?.status ?? 'active'
//         });
//       }
//       setLoading(false);
//     }
//   }, [userId, getUserById, users]);

//   const handleSubmit = (e: React.FormEvent) => {
//     e?.preventDefault();

//     // Validation
//     if (!formData?.name?.trim()) {
//       toast.error('Name is required');
//       return;
//     }
//     if (!formData?.email?.trim()) {
//       toast.error('Email is required');
//       return;
//     }
//     if (!formData?.phone?.trim()) {
//       toast.error('Phone is required');
//       return;
//     }

//     // Update user
//     const updatedUser: Partial<User> = {
//       name: formData?.name?.trim() ?? '',
//       email: formData?.email?.trim() ?? '',
//       phone: formData?.phone?.trim() ?? '',
//       role: formData?.role ?? 'receptionist',
//       department: formData?.department?.trim() || undefined,
//       specialty: formData?.role === 'doctor' && formData?.specialty?.trim() ? formData.specialty : undefined,
//       registrationNumber: formData?.role === 'doctor' && formData?.registrationNumber?.trim() ? formData.registrationNumber : undefined,
//       status: formData?.status ?? 'active'
//     };

//     updateUser(userId, updatedUser);
//     toast.success(`User ${updatedUser?.name ?? ''} updated successfully`);
//     router.push('/users');
//   };

//   const handleChange = (field: string, value: string) => {
//     setFormData(prev => ({ ...prev, [field]: value }));
//   };

//   // Check if current user is admin
//   if (currentUser?.role !== 'admin') {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
//           <p className="text-gray-600">You don't have permission to access this page.</p>
//         </div>
//       </div>
//     );
//   }

//   if (loading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <LoadingSpinner size="lg" />
//       </div>
//     );
//   }

//   if (!user) {
//     return (
//       <div className="flex items-center justify-center min-h-screen">
//         <div className="text-center">
//           <h1 className="text-2xl font-bold text-gray-900 mb-2">User Not Found</h1>
//           <p className="text-gray-600 mb-4">The user you're looking for doesn't exist.</p>
//           <Button onClick={() => router.push('/users')}>Back to Users</Button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex items-center gap-4">
//         <button
//           onClick={() => router.back()}
//           className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
//         >
//           <ArrowLeft className="h-5 w-5 text-gray-600" />
//         </button>
//         <div>
//           <h1 className="text-2xl font-bold text-gray-900">Edit User</h1>
//           <p className="text-gray-600 mt-1">Update user information and permissions</p>
//         </div>
//       </div>

//       {/* Form */}
//       <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Basic Information */}
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <Input
//                 label="Full Name"
//                 value={formData?.name ?? ''}
//                 onChange={(e) => handleChange('name', e?.target?.value ?? '')}
//                 placeholder="John Doe"
//                 required
//               />
//               <Input
//                 label="Email Address"
//                 type="email"
//                 value={formData?.email ?? ''}
//                 onChange={(e) => handleChange('email', e?.target?.value ?? '')}
//                 placeholder="john.doe@clinic.com"
//                 required
//               />
//               <Input
//                 label="Phone Number"
//                 value={formData?.phone ?? ''}
//                 onChange={(e) => handleChange('phone', e?.target?.value ?? '')}
//                 placeholder="+27 82 555 0000"
//                 required
//               />
//               <Select
//                 label="Role"
//                 value={formData?.role ?? ''}
//                 onChange={(e) => handleChange('role', e?.target?.value ?? '')}
//                 options={[
//                   { value: 'doctor', label: 'Doctor' },
//                   { value: 'receptionist', label: 'Receptionist' },
//                   { value: 'admin', label: 'Administrator' }
//                 ]}
//                 required
//               />
//             </div>
//           </div>

//           {/* Role-Specific Information */}
//           {formData?.role === 'doctor' && (
//             <div>
//               <h3 className="text-lg font-semibold text-gray-900 mb-4">Doctor Information</h3>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <Input
//                   label="Medical Registration Number"
//                   value={formData?.registrationNumber ?? ''}
//                   onChange={(e) => handleChange('registrationNumber', e?.target?.value ?? '')}
//                   placeholder="MP123456"
//                 />
//                 <Input
//                   label="Specialty"
//                   value={formData?.specialty ?? ''}
//                   onChange={(e) => handleChange('specialty', e?.target?.value ?? '')}
//                   placeholder="General Practice"
//                 />
//               </div>
//             </div>
//           )}

//           {/* Department and Status */}
//           <div>
//             <h3 className="text-lg font-semibold text-gray-900 mb-4">Department & Status</h3>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <Input
//                 label="Department"
//                 value={formData?.department ?? ''}
//                 onChange={(e) => handleChange('department', e?.target?.value ?? '')}
//                 placeholder="Front Desk, Administration, etc."
//               />
//               <Select
//                 label="Status"
//                 value={formData?.status ?? ''}
//                 onChange={(e) => handleChange('status', e?.target?.value ?? '')}
//                 options={[
//                   { value: 'active', label: 'Active' },
//                   { value: 'inactive', label: 'Inactive' }
//                 ]}
//                 required
//               />
//             </div>
//           </div>

//           {/* Actions */}
//           <div className="flex justify-end gap-3 pt-4 border-t">
//             <Button
//               type="button"
//               variant="secondary"
//               onClick={() => router.back()}
//             >
//               Cancel
//             </Button>
//             <Button
//               type="submit"
//               className="bg-[#4a9aaf] hover:bg-[#3a8a9f] text-white"
//             >
//               Update User
//             </Button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }




// File: app/users/[id]/edit/page.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useApp } from '@/lib/context';
import { api, endpoints } from '@/lib/api';
import Button from '@/components/button';
import Input from '@/components/input';
import Select from '@/components/select';
import LoadingSpinner from '@/components/loading-spinner';
import LayoutWrapper from '@/components/layout-wrapper';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface BackendUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string | null;
  role: string;
  status: 'active' | 'inactive';
  specialization: string | null;
  license_number: string | null;
}

export default function EditUserPage() {
  const router = useRouter();
  const params = useParams();
  const userId = params?.id as string;
  const { user: currentUser } = useApp();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<BackendUser | null>(null);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    role: 'receptionist',
    status: 'active' as 'active' | 'inactive',
    specialization: '',
    license_number: '',
    password: ''
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await api.get<BackendUser>(endpoints.users.detail(userId));
        setUser(response);
        
        // Populate form
        setFormData({
          first_name: response.first_name || '',
          last_name: response.last_name || '',
          email: response.email || '',
          phone_number: response.phone_number || '',
          role: response.role || 'receptionist',
          status: response.status || 'active',
          specialization: response.specialization || '',
          license_number: response.license_number || '',
          password: ''
        });
      } catch (error: any) {
        console.error('Error fetching user:', error);
        toast.error(error?.message || 'Failed to load user');
        router.push('/users');
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchUser();
    }
  }, [userId, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!formData.first_name.trim()) {
      toast.error('First name is required');
      return;
    }
    if (!formData.last_name.trim()) {
      toast.error('Last name is required');
      return;
    }
    if (!formData.email.trim()) {
      toast.error('Email is required');
      return;
    }
    if (!formData.phone_number.trim()) {
      toast.error('Phone number is required');
      return;
    }

    try {
      setSaving(true);

      // Prepare update data
      const updateData: any = {
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        email: formData.email.trim(),
        phone_number: formData.phone_number.trim(),
        role: formData.role,
        status: formData.status
      };

      // Add doctor-specific fields
      if (formData.role === 'doctor') {
        updateData.specialization = formData.specialization.trim() || null;
        updateData.license_number = formData.license_number.trim() || null;
      }

      // Add password only if provided
      if (formData.password.trim()) {
        updateData.password = formData.password.trim();
      }

      await api.patch(endpoints.users.update(userId), updateData);
      
      toast.success(`User ${formData.first_name} ${formData.last_name} updated successfully`);
      router.push('/users');
    } catch (error: any) {
      console.error('Error updating user:', error);
      toast.error(error?.message || 'Failed to update user');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Check if current user is admin
  if (currentUser?.role !== 'admin') {
    return (
      <LayoutWrapper title="Access Denied">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
            <p className="text-gray-600">You don't have permission to access this page.</p>
          </div>
        </div>
      </LayoutWrapper>
    );
  }

  if (loading) {
    return (
      <LayoutWrapper title="Edit User">
        <div className="flex items-center justify-center min-h-[60vh]">
          <LoadingSpinner size="lg" />
        </div>
      </LayoutWrapper>
    );
  }

  if (!user) {
    return (
      <LayoutWrapper title="User Not Found">
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">User Not Found</h1>
            <p className="text-gray-600 mb-4">The user you're looking for doesn't exist.</p>
            <Button onClick={() => router.push('/users')}>Back to Users</Button>
          </div>
        </div>
      </LayoutWrapper>
    );
  }

  return (
    <LayoutWrapper title="Edit User">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div>
            <p className="text-gray-600 mt-1">Update user information and permissions</p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="First Name"
                  value={formData.first_name}
                  onChange={(e) => handleChange('first_name', e.target.value)}
                  placeholder="John"
                  required
                />
                <Input
                  label="Last Name"
                  value={formData.last_name}
                  onChange={(e) => handleChange('last_name', e.target.value)}
                  placeholder="Doe"
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="john.doe@clinic.com"
                  required
                />
                <Input
                  label="Phone Number"
                  value={formData.phone_number}
                  onChange={(e) => handleChange('phone_number', e.target.value)}
                  placeholder="0812345678"
                  required
                />
              </div>
            </div>

            {/* Role and Status */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Role & Access</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Select
                  label="Role"
                  value={formData.role}
                  onChange={(e) => handleChange('role', e.target.value)}
                  options={[
                    { value: 'receptionist', label: 'Receptionist' },
                    { value: 'doctor', label: 'Doctor' },
                    { value: 'admin', label: 'Administrator' }
                  ]}
                  required
                />
                <Select
                  label="Status"
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value)}
                  options={[
                    { value: 'active', label: 'Active' },
                    { value: 'inactive', label: 'Inactive' }
                  ]}
                  required
                />
              </div>
            </div>

            {/* Doctor-Specific Information */}
            {formData.role === 'doctor' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Doctor Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Medical Registration Number"
                    value={formData.license_number}
                    onChange={(e) => handleChange('license_number', e.target.value)}
                    placeholder="MP123456"
                  />
                  <Input
                    label="Specialization"
                    value={formData.specialization}
                    onChange={(e) => handleChange('specialization', e.target.value)}
                    placeholder="General Practice"
                  />
                </div>
              </div>
            )}

            {/* Change Password */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Change Password</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="New Password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                  placeholder="Leave blank to keep current password"
                  helperText="Only fill this if you want to change the password"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t">
              <Button
                type="button"
                variant="secondary"
                onClick={() => router.back()}
                disabled={saving}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-[#4a9aaf] hover:bg-[#3a8a9f] text-white"
                disabled={saving}
              >
                {saving ? 'Updating...' : 'Update User'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </LayoutWrapper>
  );
}



