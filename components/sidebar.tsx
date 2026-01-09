// @ts-nocheck
// 'use client';

// import React, { useState } from 'react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { 
//   LayoutDashboard, 
//   Users, 
//   Calendar, 
//   Settings,
//   LogOut,
//   Menu,
//   X,
//   Stethoscope,
//   UserCog
// } from 'lucide-react';
// import { useApp } from '@/lib/context';
// import { useAuth } from '@/lib/auth-context';
// import { cn } from '@/lib/utils';
// import { UserRole } from '@/lib/types';

// export default function Sidebar() {
//   const pathname = usePathname();
//   const { user } = useApp();
//   const { logout } = useAuth();
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

//   // Dynamic navigation based on user role
//   const navigation = [
//     { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['doctor', 'receptionist', 'admin'] as UserRole[] },
//     { name: 'Patients', href: '/patients', icon: Users, roles: ['doctor', 'receptionist', 'admin'] as UserRole[] },
//     { name: 'Appointments', href: '/appointments', icon: Calendar, roles: ['doctor', 'receptionist', 'admin'] as UserRole[] },
//     { name: 'User Management', href: '/users', icon: UserCog, roles: ['admin'] as UserRole[] },
//     { name: 'Settings', href: '/settings', icon: Settings, roles: ['doctor', 'receptionist', 'admin'] as UserRole[] },
//   ].filter(item => user?.role && item?.roles?.includes(user.role));

//   const handleLogout = () => {
//     logout();
//   };

//   return (
//     <>
//       {/* Mobile menu button */}
//       <button
//         type="button"
//         className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-[#4a9aaf] text-white"
//         onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//       >
//         {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//       </button>

//       {/* Sidebar */}
//       <aside
//         className={cn(
//           'fixed inset-y-0 left-0 z-40 w-64 bg-[#2c5f6f] text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0',
//           isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
//         )}
//       >
//         {/* Logo and Clinic Name */}
//         <div className="h-16 flex items-center justify-center border-b border-white/10 px-6">
//           <Stethoscope className="h-8 w-8 text-[#e8f4f7] mr-2" />
//           <h1 className="text-xl font-bold text-white">Clinic System</h1>
//         </div>

//         {/* Navigation */}
//         <nav className="flex-1 px-4 py-6 space-y-2">
//           {(navigation ?? []).map((item) => {
//             const isActive = pathname === item?.href || pathname?.startsWith(item?.href + '/');
//             const Icon = item?.icon;
            
//             return (
//               <Link
//                 key={item?.name}
//                 href={item?.href ?? '#'}
//                 onClick={() => setIsMobileMenuOpen(false)}
//                 className={cn(
//                   'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200',
//                   isActive
//                     ? 'bg-[#4a9aaf] text-white font-medium'
//                     : 'text-white/80 hover:bg-white/10 hover:text-white'
//                 )}
//               >
//                 {Icon && <Icon className="h-5 w-5" />}
//                 <span>{item?.name ?? ''}</span>
//               </Link>
//             );
//           })}
//         </nav>

//         {/* User Profile Section */}
//         <div className="border-t border-white/10 p-4">
//           <div className="flex items-center gap-3 mb-4">
//             <div className="h-10 w-10 rounded-full bg-[#4a9aaf] flex items-center justify-center">
//               <span className="text-sm font-bold">
//                 {user?.name?.split(' ')?.map(n => n?.[0])?.join('') ?? 'U'}
//               </span>
//             </div>
//             <div className="flex-1 min-w-0">
//               <p className="text-sm font-medium text-white truncate">{user?.name ?? 'User'}</p>
//               <p className="text-xs text-white/60 truncate">{user?.role ?? 'Role'}</p>
//             </div>
//           </div>
//           <button
//             onClick={handleLogout}
//             className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-colors duration-200"
//           >
//             <LogOut className="h-4 w-4" />
//             <span>Logout</span>
//           </button>
//         </div>
//       </aside>

//       {/* Overlay for mobile */}
//       {isMobileMenuOpen && (
//         <div
//           className="lg:hidden fixed inset-0 z-30 bg-black/50"
//           onClick={() => setIsMobileMenuOpen(false)}
//         />
//       )}
//     </>
//   );
// }


'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  Settings,
  LogOut,
  Menu,
  X,
  Stethoscope,
  UserCog
} from 'lucide-react';
import { useApp } from '@/lib/context';
import { useAuth } from '@/lib/auth-context';
import { cn } from '@/lib/utils';
import { UserRole } from '@/lib/types';

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useApp();
  const { logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Check if user is admin or superuser
  const isAdminRole = user?.role === 'admin' || user?.role === 'super_admin';

  // Dynamic navigation based on user role
  const allNavigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['doctor', 'receptionist', 'admin'] as UserRole[] },
    { name: 'Patients', href: '/patients', icon: Users, roles: ['doctor', 'receptionist'] as UserRole[] },
    { name: 'Appointments', href: '/appointments', icon: Calendar, roles: ['doctor', 'receptionist'] as UserRole[] },
    { name: 'User Management', href: '/users', icon: UserCog, roles: ['admin'] as UserRole[] },
    { name: 'Settings', href: '/settings', icon: Settings, roles: ['doctor', 'receptionist', 'admin'] as UserRole[] },
  ];

  // Filter navigation based on role
  const navigation = isAdminRole 
    ? allNavigation.filter(item => ['Dashboard', 'User Management', 'Settings'].includes(item.name))
    : allNavigation.filter(item => user?.role && item?.roles?.includes(user.role));

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        type="button"
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-md bg-[#4a9aaf] text-white"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 bg-[#2c5f6f] text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0',
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Logo and Clinic Name */}
        <div className="h-16 flex items-center justify-center border-b border-white/10 px-6">
          <Stethoscope className="h-8 w-8 text-[#e8f4f7] mr-2" />
          <h1 className="text-xl font-bold text-white">Clinic System</h1>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {(navigation ?? []).map((item) => {
            const isActive = pathname === item?.href || pathname?.startsWith(item?.href + '/');
            const Icon = item?.icon;
            
            return (
              <Link
                key={item?.name}
                href={item?.href ?? '#'}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200',
                  isActive
                    ? 'bg-[#4a9aaf] text-white font-medium'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                )}
              >
                {Icon && <Icon className="h-5 w-5" />}
                <span>{item?.name ?? ''}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile Section */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-full bg-[#4a9aaf] flex items-center justify-center">
              <span className="text-sm font-bold">
                {user?.name?.split(' ')?.map(n => n?.[0])?.join('') ?? 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.name ?? 'User'}</p>
              <p className="text-xs text-white/60 truncate capitalize">
                {user?.role === 'admin' ? 'Administrator' : user?.role ?? 'Role'}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-white/80 hover:bg-white/10 hover:text-white transition-colors duration-200"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/50"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}