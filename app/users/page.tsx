// // 'use client';

// // import React, { useState, useMemo } from 'react';
// // import { useRouter } from 'next/navigation';
// // import { useApp } from '@/lib/context';
// // import { User, UserRole } from '@/lib/types';
// // import Button from '@/components/button';
// // import Table from '@/components/table';
// // import StatusBadge from '@/components/status-badge';
// // import Modal from '@/components/modal';
// // import { UserPlus, Edit, Trash2, Search } from 'lucide-react';
// // import { format } from 'date-fns';
// // import { toast } from 'react-hot-toast';

// // export default function UsersPage() {
// //   const router = useRouter();
// //   const { users, deleteUser, searchUsers, user: currentUser } = useApp();
// //   const [searchQuery, setSearchQuery] = useState('');
// //   const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
// //   const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
// //   const [deleteModalOpen, setDeleteModalOpen] = useState(false);
// //   const [userToDelete, setUserToDelete] = useState<User | null>(null);

// //   // Filter users
// //   const filteredUsers = useMemo(() => {
// //     let result = searchQuery?.trim() ? searchUsers(searchQuery) : users ?? [];
    
// //     if (roleFilter !== 'all') {
// //       result = result?.filter(u => u?.role === roleFilter) ?? [];
// //     }
    
// //     if (statusFilter !== 'all') {
// //       result = result?.filter(u => u?.status === statusFilter) ?? [];
// //     }
    
// //     return result;
// //   }, [users, searchQuery, roleFilter, statusFilter, searchUsers]);

// //   const handleDelete = () => {
// //     if (userToDelete?.id) {
// //       deleteUser(userToDelete.id);
// //       toast.success(`User ${userToDelete?.name ?? ''} deleted successfully`);
// //       setDeleteModalOpen(false);
// //       setUserToDelete(null);
// //     }
// //   };

// //   const getRoleBadgeColor = (role: UserRole) => {
// //     switch (role) {
// //       case 'doctor':
// //         return 'bg-blue-100 text-blue-800';
// //       case 'receptionist':
// //         return 'bg-green-100 text-green-800';
// //       case 'admin':
// //         return 'bg-purple-100 text-purple-800';
// //       default:
// //         return 'bg-gray-100 text-gray-800';
// //     }
// //   };

// //   const formatRole = (role: UserRole) => {
// //     return role?.charAt(0)?.toUpperCase() + role?.slice(1) ?? '';
// //   };

// //   // Check if current user is admin
// //   if (currentUser?.role !== 'admin') {
// //     return (
// //       <div className="flex items-center justify-center min-h-screen">
// //         <div className="text-center">
// //           <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
// //           <p className="text-gray-600">You don't have permission to access this page.</p>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="space-y-6">
// //       {/* Header */}
// //       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
// //         <div>
// //           <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
// //           <p className="text-gray-600 mt-1">Manage system users and their permissions</p>
// //         </div>
// //         <Button
// //           onClick={() => router.push('/users/new')}
// //           className="bg-[#4a9aaf] hover:bg-[#3a8a9f] text-white flex items-center gap-2"
// //         >
// //           <UserPlus className="h-5 w-5" />
// //           Add New User
// //         </Button>
// //       </div>

// //       {/* Filters */}
// //       <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
// //         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //           {/* Search */}
// //           <div className="relative">
// //             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
// //             <input
// //               type="text"
// //               placeholder="Search users..."
// //               value={searchQuery}
// //               onChange={(e) => setSearchQuery(e?.target?.value ?? '')}
// //               className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#4a9aaf] focus:border-transparent"
// //             />
// //           </div>

// //           {/* Role Filter */}
// //           <select
// //             value={roleFilter}
// //             onChange={(e) => setRoleFilter(e?.target?.value as ('all' | UserRole))}
// //             className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#4a9aaf] focus:border-transparent"
// //           >
// //             <option value="all">All Roles</option>
// //             <option value="doctor">Doctor</option>
// //             <option value="receptionist">Receptionist</option>
// //             <option value="admin">Admin</option>
// //           </select>

// //           {/* Status Filter */}
// //           <select
// //             value={statusFilter}
// //             onChange={(e) => setStatusFilter(e?.target?.value as ('all' | 'active' | 'inactive'))}
// //             className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#4a9aaf] focus:border-transparent"
// //           >
// //             <option value="all">All Status</option>
// //             <option value="active">Active</option>
// //             <option value="inactive">Inactive</option>
// //           </select>
// //         </div>
// //       </div>

// //       {/* Users Table */}
// //       <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
// //         <Table>
// //           <thead className="bg-gray-50">
// //             <tr>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
// //               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody className="bg-white divide-y divide-gray-200">
// //             {filteredUsers?.length === 0 ? (
// //               <tr>
// //                 <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
// //                   No users found
// //                 </td>
// //               </tr>
// //             ) : (
// //               filteredUsers?.map((u) => (
// //                 <tr key={u?.id} className="hover:bg-gray-50">
// //                   <td className="px-6 py-4 whitespace-nowrap">
// //                     <div className="flex items-center">
// //                       <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#4a9aaf] to-[#2c5f6f] flex items-center justify-center text-white font-semibold">
// //                         {u?.name?.charAt(0)?.toUpperCase() ?? 'U'}
// //                       </div>
// //                       <div className="ml-4">
// //                         <div className="text-sm font-medium text-gray-900">{u?.name ?? 'Unknown'}</div>
// //                         <div className="text-sm text-gray-500">{u?.email ?? 'No email'}</div>
// //                       </div>
// //                     </div>
// //                   </td>
// //                   <td className="px-6 py-4 whitespace-nowrap">
// //                     <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleBadgeColor(u?.role)}`}>
// //                       {formatRole(u?.role)}
// //                     </span>
// //                   </td>
// //                   <td className="px-6 py-4 whitespace-nowrap">
// //                     <div className="text-sm text-gray-900">{u?.department ?? '-'}</div>
// //                     {u?.specialty && (
// //                       <div className="text-sm text-gray-500">{u?.specialty}</div>
// //                     )}
// //                   </td>
// //                   <td className="px-6 py-4 whitespace-nowrap">
// //                     <StatusBadge status={u?.status === 'active' ? 'confirmed' : 'cancelled'} />
// //                   </td>
// //                   <td className="px-6 py-4 whitespace-nowrap">
// //                     <div className="text-sm text-gray-900">
// //                       {u?.lastLogin ? format(new Date(u.lastLogin), 'MMM d, yyyy') : 'Never'}
// //                     </div>
// //                     {u?.lastLogin && (
// //                       <div className="text-sm text-gray-500">
// //                         {format(new Date(u.lastLogin), 'h:mm a')}
// //                       </div>
// //                     )}
// //                   </td>
// //                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// //                     <div className="flex items-center gap-2">
// //                       <button
// //                         onClick={() => router.push(`/users/${u?.id}/edit`)}
// //                         className="text-[#4a9aaf] hover:text-[#3a8a9f] transition-colors"
// //                       >
// //                         <Edit className="h-4 w-4" />
// //                       </button>
// //                       <button
// //                         onClick={() => {
// //                           setUserToDelete(u);
// //                           setDeleteModalOpen(true);
// //                         }}
// //                         className="text-red-600 hover:text-red-800 transition-colors"
// //                         disabled={u?.id === currentUser?.id}
// //                       >
// //                         <Trash2 className="h-4 w-4" />
// //                       </button>
// //                     </div>
// //                   </td>
// //                 </tr>
// //               ))
// //             )}
// //           </tbody>
// //         </Table>
// //       </div>

// //       {/* Delete Confirmation Modal */}
// //       <Modal
// //         isOpen={deleteModalOpen}
// //         onClose={() => {
// //           setDeleteModalOpen(false);
// //           setUserToDelete(null);
// //         }}
// //         title="Delete User"
// //       >
// //         <div className="space-y-4">
// //           <p className="text-gray-600">
// //             Are you sure you want to delete <strong>{userToDelete?.name ?? ''}</strong>? This action cannot be undone.
// //           </p>
// //           <div className="flex justify-end gap-3">
// //             <Button
// //               variant="secondary"
// //               onClick={() => {
// //                 setDeleteModalOpen(false);
// //                 setUserToDelete(null);
// //               }}
// //             >
// //               Cancel
// //             </Button>
// //             <Button
// //               onClick={handleDelete}
// //               className="bg-red-600 hover:bg-red-700 text-white"
// //             >
// //               Delete User
// //             </Button>
// //           </div>
// //         </div>
// //       </Modal>
// //     </div>
// //   );
// // }



// 'use client';

// import React, { useState, useMemo } from 'react';
// import { useRouter } from 'next/navigation';
// import { useApp } from '@/lib/context';
// import { User, UserRole } from '@/lib/types';
// import Button from '@/components/button';
// import Table from '@/components/table';
// import StatusBadge from '@/components/status-badge';
// import Modal from '@/components/modal';
// import LayoutWrapper from '@/components/layout-wrapper';
// import { UserPlus, Edit, Trash2, Search } from 'lucide-react';
// import { format } from 'date-fns';
// import { toast } from 'react-hot-toast';

// export default function UsersPage() {
//   const router = useRouter();
//   const { users, deleteUser, searchUsers, user: currentUser } = useApp();
//   const [searchQuery, setSearchQuery] = useState('');
//   const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
//   const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
//   const [deleteModalOpen, setDeleteModalOpen] = useState(false);
//   const [userToDelete, setUserToDelete] = useState<User | null>(null);

//   // Filter users
//   const filteredUsers = useMemo(() => {
//     let result = searchQuery?.trim() ? searchUsers(searchQuery) : users ?? [];
    
//     if (roleFilter !== 'all') {
//       result = result?.filter(u => u?.role === roleFilter) ?? [];
//     }
    
//     if (statusFilter !== 'all') {
//       result = result?.filter(u => u?.status === statusFilter) ?? [];
//     }
    
//     return result;
//   }, [users, searchQuery, roleFilter, statusFilter, searchUsers]);

//   const handleDelete = () => {
//     if (userToDelete?.id) {
//       deleteUser(userToDelete.id);
//       toast.success(`User ${userToDelete?.name ?? ''} deleted successfully`);
//       setDeleteModalOpen(false);
//       setUserToDelete(null);
//     }
//   };

//   const getRoleBadgeColor = (role: UserRole) => {
//     switch (role) {
//       case 'doctor':
//         return 'bg-blue-100 text-blue-800';
//       case 'receptionist':
//         return 'bg-green-100 text-green-800';
//       case 'admin':
//         return 'bg-purple-100 text-purple-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   const formatRole = (role: UserRole) => {
//     return role?.charAt(0)?.toUpperCase() + role?.slice(1) ?? '';
//   };

//   // Check if current user is admin
//   if (currentUser?.role !== 'admin') {
//     return (
//       <LayoutWrapper title="Access Denied">
//         <div className="flex items-center justify-center min-h-[60vh]">
//           <div className="text-center">
//             <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
//             <p className="text-gray-600">You don't have permission to access this page.</p>
//           </div>
//         </div>
//       </LayoutWrapper>
//     );
//   }

//   return (
//     <LayoutWrapper title="User Management">
//       <div className="space-y-6">
//         {/* Header */}
//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <div>
//             <p className="text-gray-600 mt-1">Manage system users and their permissions</p>
//           </div>
//           <Button
//             onClick={() => router.push('/users/new')}
//             className="bg-[#4a9aaf] hover:bg-[#3a8a9f] text-white flex items-center gap-2"
//           >
//             <UserPlus className="h-5 w-5" />
//             Add New User
//           </Button>
//         </div>

//         {/* Filters */}
//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {/* Search */}
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search users..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e?.target?.value ?? '')}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#4a9aaf] focus:border-transparent"
//               />
//             </div>

//             {/* Role Filter */}
//             <select
//               value={roleFilter}
//               onChange={(e) => setRoleFilter(e?.target?.value as ('all' | UserRole))}
//               className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#4a9aaf] focus:border-transparent"
//             >
//               <option value="all">All Roles</option>
//               <option value="doctor">Doctor</option>
//               <option value="receptionist">Receptionist</option>
//               <option value="admin">Admin</option>
//             </select>

//             {/* Status Filter */}
//             <select
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e?.target?.value as ('all' | 'active' | 'inactive'))}
//               className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#4a9aaf] focus:border-transparent"
//             >
//               <option value="all">All Status</option>
//               <option value="active">Active</option>
//               <option value="inactive">Inactive</option>
//             </select>
//           </div>
//         </div>

//         {/* Users Table */}
//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
//           <Table>
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {filteredUsers?.length === 0 ? (
//                 <tr>
//                   <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
//                     No users found
//                   </td>
//                 </tr>
//               ) : (
//                 filteredUsers?.map((u) => (
//                   <tr key={u?.id} className="hover:bg-gray-50">
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="flex items-center">
//                         <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#4a9aaf] to-[#2c5f6f] flex items-center justify-center text-white font-semibold">
//                           {u?.name?.charAt(0)?.toUpperCase() ?? 'U'}
//                         </div>
//                         <div className="ml-4">
//                           <div className="text-sm font-medium text-gray-900">{u?.name ?? 'Unknown'}</div>
//                           <div className="text-sm text-gray-500">{u?.email ?? 'No email'}</div>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleBadgeColor(u?.role)}`}>
//                         {formatRole(u?.role)}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">{u?.department ?? '-'}</div>
//                       {u?.specialty && (
//                         <div className="text-sm text-gray-500">{u?.specialty}</div>
//                       )}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <StatusBadge status={u?.status === 'active' ? 'confirmed' : 'cancelled'} />
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap">
//                       <div className="text-sm text-gray-900">
//                         {u?.lastLogin ? format(new Date(u.lastLogin), 'MMM d, yyyy') : 'Never'}
//                       </div>
//                       {u?.lastLogin && (
//                         <div className="text-sm text-gray-500">
//                           {format(new Date(u.lastLogin), 'h:mm a')}
//                         </div>
//                       )}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                       <div className="flex items-center gap-2">
//                         <button
//                           onClick={() => router.push(`/users/${u?.id}/edit`)}
//                           className="text-[#4a9aaf] hover:text-[#3a8a9f] transition-colors"
//                         >
//                           <Edit className="h-4 w-4" />
//                         </button>
//                         <button
//                           onClick={() => {
//                             setUserToDelete(u);
//                             setDeleteModalOpen(true);
//                           }}
//                           className="text-red-600 hover:text-red-800 transition-colors"
//                           disabled={u?.id === currentUser?.id}
//                         >
//                           <Trash2 className="h-4 w-4" />
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </Table>
//         </div>

//         {/* Delete Confirmation Modal */}
//         <Modal
//           isOpen={deleteModalOpen}
//           onClose={() => {
//             setDeleteModalOpen(false);
//             setUserToDelete(null);
//           }}
//           title="Delete User"
//         >
//           <div className="space-y-4">
//             <p className="text-gray-600">
//               Are you sure you want to delete <strong>{userToDelete?.name ?? ''}</strong>? This action cannot be undone.
//             </p>
//             <div className="flex justify-end gap-3">
//               <Button
//                 variant="secondary"
//                 onClick={() => {
//                   setDeleteModalOpen(false);
//                   setUserToDelete(null);
//                 }}
//               >
//                 Cancel
//               </Button>
//               <Button
//                 onClick={handleDelete}
//                 className="bg-red-600 hover:bg-red-700 text-white"
//               >
//                 Delete User
//               </Button>
//             </div>
//           </div>
//         </Modal>
//       </div>
//     </LayoutWrapper>
//   );
// }



'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context';
import { api, endpoints } from '@/lib/api';
import { UserRole } from '@/lib/types';
import Button from '@/components/button';
import Table from '@/components/table';
import StatusBadge from '@/components/status-badge';
import Modal from '@/components/modal';
import LayoutWrapper from '@/components/layout-wrapper';
import LoadingSpinner from '@/components/loading-spinner';
import { UserPlus, Edit, Trash2, Search } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'react-hot-toast';

interface BackendUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  name: string;
  phone_number: string | null;
  role: string;
  role_display: string;
  status: 'active' | 'inactive';
  department: string;
  specialty: string | null;
  lastLogin: string | null;
  created_at: string;
}

export default function UsersPage() {
  const router = useRouter();
  const { user: currentUser } = useApp();
  const [users, setUsers] = useState<BackendUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<BackendUser | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Fetch users from API
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      if (roleFilter !== 'all') {
        params.append('role', roleFilter);
      }
      if (statusFilter !== 'all') {
        params.append('status', statusFilter);
      }
      if (searchQuery.trim()) {
        params.append('search', searchQuery.trim());
      }

      const queryString = params.toString();
      const endpoint = queryString ? `${endpoints.users.list}?${queryString}` : endpoints.users.list;
      
      const response = await api.get<BackendUser[]>(endpoint);
      
      // Handle different response formats
      if (Array.isArray(response)) {
        setUsers(response);
      } else if (response && typeof response === 'object' && 'results' in response) {
        // Handle paginated response
        setUsers((response as any).results || []);
      } else {
        console.error('Unexpected response format:', response);
        setUsers([]);
      }
    } catch (error: any) {
      console.error('Error fetching users:', error);
      toast.error(error?.message || 'Failed to load users');
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [roleFilter, statusFilter]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchUsers();
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleDelete = async () => {
    if (!userToDelete?.id) return;

    try {
      setDeleting(true);
      await api.delete(endpoints.users.delete(userToDelete.id));
      toast.success(`User ${userToDelete.name} deleted successfully`);
      setDeleteModalOpen(false);
      setUserToDelete(null);
      // Refresh the list
      fetchUsers();
    } catch (error: any) {
      console.error('Error deleting user:', error);
      toast.error(error?.message || 'Failed to delete user');
    } finally {
      setDeleting(false);
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'doctor':
        return 'bg-blue-100 text-blue-800';
      case 'receptionist':
        return 'bg-green-100 text-green-800';
      case 'admin':
      case 'super_admin':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatRole = (role: string) => {
    return role?.charAt(0)?.toUpperCase() + role?.slice(1).replace('_', ' ') ?? '';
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

  return (
    <LayoutWrapper title="User Management">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-gray-600 mt-1">Manage system users and their permissions</p>
          </div>
          <Button
            onClick={() => router.push('/users/new')}
            className="bg-[#4a9aaf] hover:bg-[#3a8a9f] text-white flex items-center gap-2"
          >
            <UserPlus className="h-5 w-5" />
            Add New User
          </Button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#4a9aaf] focus:border-transparent"
              />
            </div>

            {/* Role Filter */}
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value as ('all' | UserRole))}
              className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#4a9aaf] focus:border-transparent"
            >
              <option value="all">All Roles</option>
              <option value="doctor">Doctor</option>
              <option value="receptionist">Receptionist</option>
              <option value="admin">Admin</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ('all' | 'active' | 'inactive'))}
              className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#4a9aaf] focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : (
            <Table>
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                      No users found
                    </td>
                  </tr>
                ) : (
                  users.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#4a9aaf] to-[#2c5f6f] flex items-center justify-center text-white font-semibold">
                            {u.name?.charAt(0)?.toUpperCase() || u.first_name?.charAt(0)?.toUpperCase() || 'U'}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{u.name || `${u.first_name} ${u.last_name}`}</div>
                            <div className="text-sm text-gray-500">{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleBadgeColor(u.role)}`}>
                          {u.role_display || formatRole(u.role)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{u.department || '-'}</div>
                        {u.specialty && (
                          <div className="text-sm text-gray-500">{u.specialty}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={u.status === 'active' ? 'confirmed' : 'cancelled'} />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {u.lastLogin ? format(new Date(u.lastLogin), 'MMM d, yyyy') : 'Never'}
                        </div>
                        {u.lastLogin && (
                          <div className="text-sm text-gray-500">
                            {format(new Date(u.lastLogin), 'h:mm a')}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => router.push(`/users/${u.id}/edit`)}
                            className="text-[#4a9aaf] hover:text-[#3a8a9f] transition-colors"
                            title="Edit user"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => {
                              setUserToDelete(u);
                              setDeleteModalOpen(true);
                            }}
                            className="text-red-600 hover:text-red-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            disabled={u.id === currentUser?.id}
                            title={u.id === currentUser?.id ? "Can't delete your own account" : "Delete user"}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          )}
        </div>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={deleteModalOpen}
          onClose={() => {
            if (!deleting) {
              setDeleteModalOpen(false);
              setUserToDelete(null);
            }
          }}
          title="Delete User"
        >
          <div className="space-y-4">
            <p className="text-gray-600">
              Are you sure you want to delete <strong>{userToDelete?.name || `${userToDelete?.first_name} ${userToDelete?.last_name}`}</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <Button
                variant="secondary"
                onClick={() => {
                  setDeleteModalOpen(false);
                  setUserToDelete(null);
                }}
                disabled={deleting}
              >
                Cancel
              </Button>
              <Button
                onClick={handleDelete}
                className="bg-red-600 hover:bg-red-700 text-white"
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete User'}
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </LayoutWrapper>
  );
}


