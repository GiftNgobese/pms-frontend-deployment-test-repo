// @ts-nocheck
// // 'use client';
// // export const dynamic = 'force-dynamic';

// // import React, { useState, useMemo } from 'react';
// // import LayoutWrapper from '@/components/layout-wrapper';
// // import Button from '@/components/button';
// // import Select from '@/components/select';
// // import { useApp } from '@/lib/context';
// // import { Appointment } from '@/lib/types';
// // import { Plus, Search, Calendar, Clock } from 'lucide-react';
// // import Link from 'next/link';
// // import RescheduleAppointmentModal from '@/components/reschedule-appointment-modal';

// // export default function AppointmentsPage() {
// //   const { appointments, patients, users, updateAppointment } = useApp();
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [statusFilter, setStatusFilter] = useState<string>('all');
// //   const [dateFilter, setDateFilter] = useState<string>('all');
// //   const [rescheduleAppointment, setRescheduleAppointment] = useState<Appointment | null>(null);

// //   const doctors = users?.filter(u => u.role === 'doctor') || [];

// //   const filteredAppointments = useMemo(() => {
// //     let filtered = appointments || [];

// //     if (searchTerm) {
// //       filtered = filtered.filter(apt => {
// //         const patient = patients?.find(p => p?.id === apt?.patientId);
// //         const doctor = doctors?.find(d => d?.id === apt?.doctorId);
// //         const searchLower = searchTerm.toLowerCase();
        
// //         return (
// //           patient?.firstName?.toLowerCase().includes(searchLower) ||
// //           patient?.lastName?.toLowerCase().includes(searchLower) ||
// //           patient?.id?.toLowerCase().includes(searchLower) ||
// //           doctor?.name?.toLowerCase().includes(searchLower) ||
// //           apt?.reason?.toLowerCase().includes(searchLower)
// //         );
// //       });
// //     }

// //     if (statusFilter !== 'all') {
// //       filtered = filtered.filter(apt => apt?.status === statusFilter);
// //     }

// //     const today = new Date();
// //     today.setHours(0, 0, 0, 0);
    
// //     if (dateFilter === 'today') {
// //       filtered = filtered.filter(apt => {
// //         const aptDate = new Date(apt?.date ?? '');
// //         aptDate.setHours(0, 0, 0, 0);
// //         return aptDate.getTime() === today.getTime();
// //       });
// //     } else if (dateFilter === 'upcoming') {
// //       filtered = filtered.filter(apt => {
// //         const aptDate = new Date(apt?.date ?? '');
// //         return aptDate >= today;
// //       });
// //     } else if (dateFilter === 'past') {
// //       filtered = filtered.filter(apt => {
// //         const aptDate = new Date(apt?.date ?? '');
// //         return aptDate < today;
// //       });
// //     }

// //     return filtered.sort((a, b) => {
// //       const dateCompare = (a?.date ?? '').localeCompare(b?.date ?? '');
// //       if (dateCompare !== 0) return dateCompare;
// //       return (a?.time ?? '').localeCompare(b?.time ?? '');
// //     });
// //   }, [appointments, patients, doctors, searchTerm, statusFilter, dateFilter]);

// //   const handleStatusChange = async (appointmentId: string, newStatus: string, appointment: Appointment) => {
// //     try {
// //       // Send all required fields to avoid validation errors
// //       await updateAppointment(appointmentId, {
// //         date: appointment.date,
// //         time: appointment.time,
// //         duration: appointment.duration,
// //         type: appointment.type,
// //         status: newStatus,
// //         reason: appointment.reason || '',
// //         notes: appointment.notes || ''
// //       });
// //     } catch (error) {
// //       console.error('Error updating appointment status:', error);
// //       alert('Failed to update status. Please check the console for details.');
// //     }
// //   };

// //   const handleReschedule = async (newDate: string, newTime: string) => {
// //     if (!rescheduleAppointment) return;
    
// //     try {
// //       await updateAppointment(rescheduleAppointment.id, {
// //         date: newDate,
// //         time: newTime,
// //         duration: rescheduleAppointment.duration,
// //         type: rescheduleAppointment.type,
// //         status: rescheduleAppointment.status,
// //         reason: rescheduleAppointment.reason || '',
// //         notes: rescheduleAppointment.notes || ''
// //       });
// //       setRescheduleAppointment(null);
// //     } catch (error) {
// //       console.error('Error rescheduling appointment:', error);
// //     }
// //   };

// //   // Helper function to get status badge styling
// //   const getStatusBadgeClass = (status: string) => {
// //     switch (status) {
// //       case 'confirmed':
// //         return 'bg-[#d4edda] text-[#155724]';
// //       case 'pending':
// //         return 'bg-[#fff3cd] text-[#856404]';
// //       case 'cancelled':
// //         return 'bg-[#f8d7da] text-[#721c24]';
// //       case 'completed':
// //         return 'bg-[#d1ecf1] text-[#0c5460]';
// //       case 'checked_in':
// //         return 'bg-[#cce5ff] text-[#004085]';
// //       case 'in_progress':
// //         return 'bg-[#d4edda] text-[#155724]';
// //       case 'no_show':
// //         return 'bg-[#f8d7da] text-[#721c24]';
// //       default:
// //         return 'bg-gray-200 text-gray-800';
// //     }
// //   };

// //   return (
// //     <LayoutWrapper title="Appointments">
// //       <div className="space-y-6">
// //         {/* Header */}
// //         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
// //           <div>
// //             <h1 className="text-2xl font-bold text-[#333333]">Appointments</h1>
// //             <p className="text-[#666666] mt-1">
// //               {filteredAppointments.length} appointment{filteredAppointments.length !== 1 ? 's' : ''}
// //             </p>
// //           </div>
// //           <div className="flex gap-3">
// //             <Link href="/appointments/calendar">
// //               <Button variant="secondary">
// //                 <Calendar className="h-4 w-4 mr-2" />
// //                 Calendar View
// //               </Button>
// //             </Link>
// //             <Link href="/appointments/new">
// //               <Button>
// //                 <Plus className="h-4 w-4 mr-2" />
// //                 New Appointment
// //               </Button>
// //             </Link>
// //           </div>
// //         </div>

// //         {/* Filters */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
// //           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
// //             <div className="md:col-span-2">
// //               <div className="relative">
// //                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#666666]" />
// //                 <input
// //                   type="text"
// //                   placeholder="Search by patient name, ID, or reason..."
// //                   value={searchTerm}
// //                   onChange={(e) => setSearchTerm(e.target.value)}
// //                   className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
// //                 />
// //               </div>
// //             </div>
// //             <Select
// //               label=""
// //               value={statusFilter}
// //               onChange={(e) => setStatusFilter(e.target.value)}
// //               options={[
// //                 { value: 'all', label: 'All Statuses' },
// //                 { value: 'pending', label: 'Pending' },
// //                 { value: 'confirmed', label: 'Confirmed' },
// //                 { value: 'checked_in', label: 'Checked In' },
// //                 { value: 'in_progress', label: 'In Progress' },
// //                 { value: 'completed', label: 'Completed' },
// //                 { value: 'cancelled', label: 'Cancelled' },
// //                 { value: 'no_show', label: 'No Show' }
// //               ]}
// //             />
// //             <Select
// //               label=""
// //               value={dateFilter}
// //               onChange={(e) => setDateFilter(e.target.value)}
// //               options={[
// //                 { value: 'all', label: 'All Dates' },
// //                 { value: 'today', label: 'Today' },
// //                 { value: 'upcoming', label: 'Upcoming' },
// //                 { value: 'past', label: 'Past' }
// //               ]}
// //             />
// //           </div>
// //         </div>

// //         {/* Appointments List */}
// //         <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
// //           {filteredAppointments.length === 0 ? (
// //             <div className="text-center py-12">
// //               <Calendar className="h-12 w-12 text-[#cccccc] mx-auto mb-4" />
// //               <p className="text-[#666666]">No appointments found</p>
// //             </div>
// //           ) : (
// //             <div className="overflow-x-auto">
// //               <table className="w-full">
// //                 <thead className="bg-[#f8f9fa] border-b border-gray-200">
// //                   <tr>
// //                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
// //                       Patient
// //                     </th>
// //                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
// //                       Doctor
// //                     </th>
// //                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
// //                       Date & Time
// //                     </th>
// //                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
// //                       Type
// //                     </th>
// //                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
// //                       Status
// //                     </th>
// //                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
// //                       Actions
// //                     </th>
// //                   </tr>
// //                 </thead>
// //                 <tbody className="divide-y divide-gray-200">
// //                   {filteredAppointments.map((appt) => {
// //                     const patient = patients?.find(p => p?.id === appt?.patientId);
// //                     const doctor = doctors?.find(d => d?.id === appt?.doctorId);

// //                     return (
// //                       <tr key={appt?.id} className="hover:bg-[#f8f9fa] transition-colors">
// //                         <td className="px-6 py-4 whitespace-nowrap">
// //                           <div>
// //                             <div className="font-medium text-[#333333]">
// //                               {patient?.firstName} {patient?.lastName}
// //                             </div>
// //                             <div className="text-sm text-[#666666]">
// //                               {patient?.id}
// //                             </div>
// //                           </div>
// //                         </td>
// //                         <td className="px-6 py-4 whitespace-nowrap">
// //                           <div className="text-sm text-[#333333]">
// //                             {doctor?.name || 'Unknown Doctor'}
// //                           </div>
// //                         </td>
// //                         <td className="px-6 py-4 whitespace-nowrap">
// //                           <div className="flex items-center gap-2 text-sm text-[#333333]">
// //                             <Calendar className="h-4 w-4 text-[#666666]" />
// //                             <span>{appt?.date}</span>
// //                           </div>
// //                           <div className="flex items-center gap-2 text-sm text-[#666666] mt-1">
// //                             <Clock className="h-4 w-4" />
// //                             <span>{appt?.time} ({appt?.duration} min)</span>
// //                           </div>
// //                         </td>
// //                         <td className="px-6 py-4 whitespace-nowrap">
// //                           <span className="text-sm text-[#333333] capitalize">
// //                             {appt?.type?.replace('_', ' ')}
// //                           </span>
// //                         </td>
// //                         <td className="px-6 py-4 whitespace-nowrap">
// //                           <select
// //                             value={appt?.status}
// //                             onChange={(e) => handleStatusChange(appt?.id ?? '', e.target.value, appt)}
// //                             className={`text-xs px-3 py-1 rounded-full border-0 font-medium cursor-pointer ${getStatusBadgeClass(appt?.status)}`}
// //                           >
// //                             <option value="pending">Pending</option>
// //                             <option value="confirmed">Confirmed</option>
// //                             <option value="checked_in">Checked In</option>
// //                             <option value="in_progress">In Progress</option>
// //                             <option value="completed">Completed</option>
// //                             <option value="cancelled">Cancelled</option>
// //                             <option value="no_show">No Show</option>
// //                           </select>
// //                         </td>
// //                         <td className="px-6 py-4 whitespace-nowrap text-sm">
// //                           <div className="flex gap-2">
// //                             <Link href={`/appointments/${appt?.id}`}>
// //                               <Button size="sm" variant="secondary">
// //                                 View
// //                               </Button>
// //                             </Link>
// //                             <Button 
// //                               size="sm" 
// //                               variant="ghost"
// //                               onClick={() => setRescheduleAppointment(appt)}
// //                             >
// //                               Reschedule
// //                             </Button>
// //                           </div>
// //                         </td>
// //                       </tr>
// //                     );
// //                   })}
// //                 </tbody>
// //               </table>
// //             </div>
// //           )}
// //         </div>
// //       </div>

// //       {/* Reschedule Modal */}
// //       {rescheduleAppointment && (
// //         <RescheduleAppointmentModal
// //           isOpen={true}
// //           onClose={() => setRescheduleAppointment(null)}
// //           appointment={rescheduleAppointment}
// //           onReschedule={handleReschedule}
// //         />
// //       )}
// //     </LayoutWrapper>
// //   );
// // }






// 'use client';
// export const dynamic = 'force-dynamic';

// import React, { useState, useMemo } from 'react';
// import LayoutWrapper from '@/components/layout-wrapper';
// import Button from '@/components/button';
// import Select from '@/components/select';
// import { useApp } from '@/lib/context';
// import { Appointment } from '@/lib/types';
// import { Plus, Search, Calendar, Clock } from 'lucide-react';
// import Link from 'next/link';
// import RescheduleAppointmentModal from '@/components/reschedule-appointment-modal';

// export default function AppointmentsPage() {
//   const { appointments, patients, users, updateAppointment } = useApp();
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState<string>('all');
//   const [dateFilter, setDateFilter] = useState<string>('all');
//   const [rescheduleAppointment, setRescheduleAppointment] = useState<Appointment | null>(null);

//   const doctors = users?.filter(u => u.role === 'doctor') || [];

//   const filteredAppointments = useMemo(() => {
//     let filtered = appointments || [];

//     if (searchTerm) {
//       filtered = filtered.filter(apt => {
//         const patient = patients?.find(p => p?.id === apt?.patientId);
//         const doctor = doctors?.find(d => d?.id === apt?.doctorId);
//         const searchLower = searchTerm.toLowerCase();
        
//         return (
//           patient?.firstName?.toLowerCase().includes(searchLower) ||
//           patient?.lastName?.toLowerCase().includes(searchLower) ||
//           patient?.id?.toLowerCase().includes(searchLower) ||
//           doctor?.name?.toLowerCase().includes(searchLower) ||
//           apt?.reason?.toLowerCase().includes(searchLower)
//         );
//       });
//     }

//     if (statusFilter !== 'all') {
//       filtered = filtered.filter(apt => apt?.status === statusFilter);
//     }

//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
    
//     if (dateFilter === 'today') {
//       filtered = filtered.filter(apt => {
//         const aptDate = new Date(apt?.date ?? '');
//         aptDate.setHours(0, 0, 0, 0);
//         return aptDate.getTime() === today.getTime();
//       });
//     } else if (dateFilter === 'upcoming') {
//       filtered = filtered.filter(apt => {
//         const aptDate = new Date(apt?.date ?? '');
//         return aptDate >= today;
//       });
//     } else if (dateFilter === 'past') {
//       filtered = filtered.filter(apt => {
//         const aptDate = new Date(apt?.date ?? '');
//         return aptDate < today;
//       });
//     }

//     return filtered.sort((a, b) => {
//       const dateCompare = (a?.date ?? '').localeCompare(b?.date ?? '');
//       if (dateCompare !== 0) return dateCompare;
//       return (a?.time ?? '').localeCompare(b?.time ?? '');
//     });
//   }, [appointments, patients, doctors, searchTerm, statusFilter, dateFilter]);

//   const handleStatusChange = async (appointmentId: string, newStatus: string, appointment: Appointment) => {
//     try {
//       // Send all required fields to avoid validation errors
//       await updateAppointment(appointmentId, {
//         date: appointment.date,
//         time: appointment.time,
//         duration: appointment.duration,
//         type: appointment.type,
//         status: newStatus,
//         reason: appointment.reason || '',
//         notes: appointment.notes || ''
//       });
//     } catch (error) {
//       console.error('Error updating appointment status:', error);
//       alert('Failed to update status. Please check the console for details.');
//     }
//   };

//   const handleReschedule = async (newDate: string, newTime: string) => {
//     if (!rescheduleAppointment) return;
    
//     try {
//       await updateAppointment(rescheduleAppointment.id, {
//         date: newDate,
//         time: newTime,
//         duration: rescheduleAppointment.duration,
//         type: rescheduleAppointment.type,
//         status: rescheduleAppointment.status,
//         reason: rescheduleAppointment.reason || '',
//         notes: rescheduleAppointment.notes || ''
//       });
//       setRescheduleAppointment(null);
//     } catch (error) {
//       console.error('Error rescheduling appointment:', error);
//     }
//   };

//   // Helper function to get status badge styling
//   const getStatusBadgeClass = (status: string) => {
//     switch (status) {
//       case 'confirmed':
//         return 'bg-[#d4edda] text-[#155724]';
//       case 'pending':
//         return 'bg-[#fff3cd] text-[#856404]';
//       case 'cancelled':
//         return 'bg-[#f8d7da] text-[#721c24]';
//       case 'completed':
//         return 'bg-[#d1ecf1] text-[#0c5460]';
//       case 'checked_in':
//         return 'bg-[#cce5ff] text-[#004085]';
//       case 'in_progress':
//         return 'bg-[#d4edda] text-[#155724]';
//       case 'no_show':
//         return 'bg-[#f8d7da] text-[#721c24]';
//       default:
//         return 'bg-gray-200 text-gray-800';
//     }
//   };

//   return (
//     <LayoutWrapper title="Appointments">
//       <div className="space-y-6">
//         {/* Header */}
//         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//           <div>
//             <h1 className="text-2xl font-bold text-[#333333]">Appointments</h1>
//             <p className="text-[#666666] mt-1">
//               {filteredAppointments.length} appointment{filteredAppointments.length !== 1 ? 's' : ''}
//             </p>
//           </div>
//           <div className="flex gap-3">
//             <Link href="/appointments/calendar">
//               <Button variant="secondary">
//                 <Calendar className="h-4 w-4 mr-2" />
//                 Calendar View
//               </Button>
//             </Link>
//             <Link href="/appointments/new">
//               <Button>
//                 <Plus className="h-4 w-4 mr-2" />
//                 New Appointment
//               </Button>
//             </Link>
//           </div>
//         </div>

//         {/* Filters */}
//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//             <div className="md:col-span-2">
//               <div className="relative">
//                 <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#666666]" />
//                 <input
//                   type="text"
//                   placeholder="Search by patient name, ID, or reason..."
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
//                 />
//               </div>
//             </div>
//             <Select
//               label=""
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e.target.value)}
//               options={[
//                 { value: 'all', label: 'All Statuses' },
//                 { value: 'pending', label: 'Pending' },
//                 { value: 'confirmed', label: 'Confirmed' },
//                 { value: 'checked_in', label: 'Checked In' },
//                 { value: 'in_progress', label: 'In Progress' },
//                 { value: 'completed', label: 'Completed' },
//                 { value: 'cancelled', label: 'Cancelled' },
//                 { value: 'no_show', label: 'No Show' }
//               ]}
//             />
//             <Select
//               label=""
//               value={dateFilter}
//               onChange={(e) => setDateFilter(e.target.value)}
//               options={[
//                 { value: 'all', label: 'All Dates' },
//                 { value: 'today', label: 'Today' },
//                 { value: 'upcoming', label: 'Upcoming' },
//                 { value: 'past', label: 'Past' }
//               ]}
//             />
//           </div>
//         </div>

//         {/* Appointments List */}
//         <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
//           {filteredAppointments.length === 0 ? (
//             <div className="text-center py-12">
//               <Calendar className="h-12 w-12 text-[#cccccc] mx-auto mb-4" />
//               <p className="text-[#666666]">No appointments found</p>
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full">
//                 <thead className="bg-[#f8f9fa] border-b border-gray-200">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
//                       Patient
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
//                       Doctor
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
//                       Date & Time
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
//                       Type
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
//                       Status
//                     </th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-gray-200">
//                   {filteredAppointments.map((appt) => {
//                     const patient = patients?.find(p => p?.id === appt?.patientId);
//                     const doctor = doctors?.find(d => d?.id === appt?.doctorId);

//                     return (
//                       <tr key={appt?.id} className="hover:bg-[#f8f9fa] transition-colors">
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div>
//                             <div className="font-medium text-[#333333]">
//                               {patient?.firstName && patient?.lastName 
//                                 ? `${patient.firstName} ${patient.lastName}`
//                                 : patient?.firstName || patient?.lastName || 'Unknown Patient'}
//                             </div>
//                             <div className="text-sm text-[#666666]">
//                               {patient?.id || appt?.patientId}
//                             </div>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="text-sm text-[#333333]">
//                             {doctor?.name || 'Unknown Doctor'}
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <div className="flex items-center gap-2 text-sm text-[#333333]">
//                             <Calendar className="h-4 w-4 text-[#666666]" />
//                             <span>{appt?.date}</span>
//                           </div>
//                           <div className="flex items-center gap-2 text-sm text-[#666666] mt-1">
//                             <Clock className="h-4 w-4" />
//                             <span>{appt?.time} ({appt?.duration} min)</span>
//                           </div>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <span className="text-sm text-[#333333] capitalize">
//                             {appt?.type?.replace('_', ' ')}
//                           </span>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap">
//                           <select
//                             value={appt?.status}
//                             onChange={(e) => handleStatusChange(appt?.id ?? '', e.target.value, appt)}
//                             className={`text-xs px-3 py-1 rounded-full border-0 font-medium cursor-pointer ${getStatusBadgeClass(appt?.status)}`}
//                           >
//                             <option value="pending">Pending</option>
//                             <option value="confirmed">Confirmed</option>
//                             <option value="checked_in">Checked In</option>
//                             <option value="in_progress">In Progress</option>
//                             <option value="completed">Completed</option>
//                             <option value="cancelled">Cancelled</option>
//                             <option value="no_show">No Show</option>
//                           </select>
//                         </td>
//                         <td className="px-6 py-4 whitespace-nowrap text-sm">
//                           <div className="flex gap-2">
//                             <Link href={`/appointments/${appt?.id}`}>
//                               <Button size="sm" variant="secondary">
//                                 View
//                               </Button>
//                             </Link>
//                             <Button 
//                               size="sm" 
//                               variant="ghost"
//                               onClick={() => setRescheduleAppointment(appt)}
//                             >
//                               Reschedule
//                             </Button>
//                           </div>
//                         </td>
//                       </tr>
//                     );
//                   })}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Reschedule Modal */}
//       {rescheduleAppointment && (
//         <RescheduleAppointmentModal
//           isOpen={true}
//           onClose={() => setRescheduleAppointment(null)}
//           appointment={rescheduleAppointment}
//           onReschedule={handleReschedule}
//         />
//       )}
//     </LayoutWrapper>
//   );
// }



'use client';
export const dynamic = 'force-dynamic';

import React, { useState, useMemo } from 'react';
import LayoutWrapper from '@/components/layout-wrapper';
import Button from '@/components/button';
import Select from '@/components/select';
import { useApp } from '@/lib/context';
import { Appointment } from '@/lib/types';
import { Plus, Search, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';
import RescheduleAppointmentModal from '@/components/reschedule-appointment-modal';

export default function AppointmentsPage() {
  const { appointments, patients, users, updateAppointment } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');
  const [rescheduleAppointment, setRescheduleAppointment] = useState<Appointment | null>(null);

  const doctors = users?.filter(u => u.role === 'doctor') || [];

  const filteredAppointments = useMemo(() => {
    let filtered = appointments || [];

    if (searchTerm) {
      filtered = filtered.filter(apt => {
        const patient = patients?.find(p => p?.id === apt?.patientId);
        const doctor = doctors?.find(d => d?.id === apt?.doctorId);
        const searchLower = searchTerm.toLowerCase();
        
        // Check if appointment has patientName directly from API
        const patientName = apt?.patientName || 
          (patient ? `${patient?.firstName} ${patient?.lastName}` : '');
        
        return (
          patientName.toLowerCase().includes(searchLower) ||
          patient?.firstName?.toLowerCase().includes(searchLower) ||
          patient?.lastName?.toLowerCase().includes(searchLower) ||
          patient?.id?.toLowerCase().includes(searchLower) ||
          doctor?.name?.toLowerCase().includes(searchLower) ||
          apt?.reason?.toLowerCase().includes(searchLower)
        );
      });
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter(apt => apt?.status === statusFilter);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (dateFilter === 'today') {
      filtered = filtered.filter(apt => {
        const aptDate = new Date(apt?.date ?? '');
        aptDate.setHours(0, 0, 0, 0);
        return aptDate.getTime() === today.getTime();
      });
    } else if (dateFilter === 'upcoming') {
      filtered = filtered.filter(apt => {
        const aptDate = new Date(apt?.date ?? '');
        return aptDate >= today;
      });
    } else if (dateFilter === 'past') {
      filtered = filtered.filter(apt => {
        const aptDate = new Date(apt?.date ?? '');
        return aptDate < today;
      });
    }

    return filtered.sort((a, b) => {
      const dateCompare = (a?.date ?? '').localeCompare(b?.date ?? '');
      if (dateCompare !== 0) return dateCompare;
      return (a?.time ?? '').localeCompare(b?.time ?? '');
    });
  }, [appointments, patients, doctors, searchTerm, statusFilter, dateFilter]);

  const handleStatusChange = async (appointmentId: string, newStatus: string, appointment: Appointment) => {
    try {
      // Send all required fields to avoid validation errors
      await updateAppointment(appointmentId, {
        date: appointment.date,
        time: appointment.time,
        duration: appointment.duration,
        type: appointment.type,
        status: newStatus,
        reason: appointment.reason || '',
        notes: appointment.notes || ''
      });
    } catch (error) {
      console.error('Error updating appointment status:', error);
      alert('Failed to update status. Please check the console for details.');
    }
  };

  const handleReschedule = async (newDate: string, newTime: string) => {
    if (!rescheduleAppointment) return;
    
    try {
      await updateAppointment(rescheduleAppointment.id, {
        date: newDate,
        time: newTime,
        duration: rescheduleAppointment.duration,
        type: rescheduleAppointment.type,
        status: rescheduleAppointment.status,
        reason: rescheduleAppointment.reason || '',
        notes: rescheduleAppointment.notes || ''
      });
      setRescheduleAppointment(null);
    } catch (error) {
      console.error('Error rescheduling appointment:', error);
    }
  };

  // Helper function to get status badge styling
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-[#d4edda] text-[#155724]';
      case 'pending':
        return 'bg-[#fff3cd] text-[#856404]';
      case 'cancelled':
        return 'bg-[#f8d7da] text-[#721c24]';
      case 'completed':
        return 'bg-[#d1ecf1] text-[#0c5460]';
      case 'checked_in':
        return 'bg-[#cce5ff] text-[#004085]';
      case 'in_progress':
        return 'bg-[#d4edda] text-[#155724]';
      case 'no_show':
        return 'bg-[#f8d7da] text-[#721c24]';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };

  return (
    <LayoutWrapper title="Appointments">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#333333]">Appointments</h1>
            <p className="text-[#666666] mt-1">
              {filteredAppointments.length} appointment{filteredAppointments.length !== 1 ? 's' : ''}
            </p>
          </div>
          <div className="flex gap-3">
            <Link href="/appointments/calendar">
              <Button variant="secondary">
                <Calendar className="h-4 w-4 mr-2" />
                Calendar View
              </Button>
            </Link>
            <Link href="/appointments/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Appointment
              </Button>
            </Link>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#666666]" />
                <input
                  type="text"
                  placeholder="Search by patient name, ID, or reason..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4a9aaf]"
                />
              </div>
            </div>
            <Select
              label=""
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Statuses' },
                { value: 'pending', label: 'Pending' },
                { value: 'confirmed', label: 'Confirmed' },
                { value: 'checked_in', label: 'Checked In' },
                { value: 'in_progress', label: 'In Progress' },
                { value: 'completed', label: 'Completed' },
                { value: 'cancelled', label: 'Cancelled' },
                { value: 'no_show', label: 'No Show' }
              ]}
            />
            <Select
              label=""
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              options={[
                { value: 'all', label: 'All Dates' },
                { value: 'today', label: 'Today' },
                { value: 'upcoming', label: 'Upcoming' },
                { value: 'past', label: 'Past' }
              ]}
            />
          </div>
        </div>

        {/* Appointments List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {filteredAppointments.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-[#cccccc] mx-auto mb-4" />
              <p className="text-[#666666]">No appointments found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#f8f9fa] border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
                      Patient
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
                      Doctor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
                      Date & Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
                      Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-[#666666] uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredAppointments.map((appt) => {
                    const patient = patients?.find(p => p?.id === appt?.patientId);
                    const doctor = doctors?.find(d => d?.id === appt?.doctorId);
                    
                    // Get patient name from appointment data (from API) or fallback to patient object
                    const patientName = appt?.patientName || 
                      (patient ? `${patient?.firstName || ''} ${patient?.lastName || ''}`.trim() : null);
                    
                    // Get doctor name from appointment data (from API) or fallback to doctor object
                    const doctorName = appt?.doctorName || doctor?.name || 'Unknown Doctor';

                    return (
                      <tr key={appt?.id} className="hover:bg-[#f8f9fa] transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="font-medium text-[#333333]">
                              {patientName || 'Unknown Patient'}
                            </div>
                            <div className="text-sm text-[#666666]">
                              {patient?.id || appt?.patientId}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-[#333333]">
                            {doctorName}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2 text-sm text-[#333333]">
                            <Calendar className="h-4 w-4 text-[#666666]" />
                            <span>{appt?.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-[#666666] mt-1">
                            <Clock className="h-4 w-4" />
                            <span>{appt?.time} ({appt?.duration} min)</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm text-[#333333] capitalize">
                            {appt?.type?.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <select
                            value={appt?.status}
                            onChange={(e) => handleStatusChange(appt?.id ?? '', e.target.value, appt)}
                            className={`text-xs px-3 py-1 rounded-full border-0 font-medium cursor-pointer ${getStatusBadgeClass(appt?.status)}`}
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="checked_in">Checked In</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                            <option value="no_show">No Show</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <div className="flex gap-2">
                            <Link href={`/appointments/${appt?.id}`}>
                              <Button size="sm" variant="secondary">
                                View
                              </Button>
                            </Link>
                            <Button 
                              size="sm" 
                              variant="ghost"
                              onClick={() => setRescheduleAppointment(appt)}
                            >
                              Reschedule
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Reschedule Modal */}
      {rescheduleAppointment && (
        <RescheduleAppointmentModal
          isOpen={true}
          onClose={() => setRescheduleAppointment(null)}
          appointment={rescheduleAppointment}
          onReschedule={handleReschedule}
        />
      )}
    </LayoutWrapper>
  );
}


