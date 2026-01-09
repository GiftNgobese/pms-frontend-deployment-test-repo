// @ts-nocheck
'use client';
export const dynamic = 'force-dynamic';


// import { normalizePatientData } from '@/lib/utils';


import React, { useState, useEffect, useMemo } from 'react';
import LayoutWrapper from '@/components/layout-wrapper';
import Button from '@/components/button';
import Input from '@/components/input';
import StatusBadge from '@/components/status-badge';
import Modal from '@/components/modal';
import LoadingSpinner from '@/components/loading-spinner';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/table';
import { useApp } from '@/lib/context';
import { Search, Plus, Eye, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function PatientsPage() {
  const router = useRouter();
  const { patients, patientsLoading, deletePatient, searchPatients } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; patientId: string | null }>({ isOpen: false, patientId: null });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [isDeleting, setIsDeleting] = useState(false);

  // Search and filter patients
  const filteredPatients = useMemo(() => {
    if (!searchQuery?.trim()) return patients ?? [];
    return searchPatients(searchQuery ?? '');
  }, [searchQuery, patients, searchPatients]);

  // Pagination
  const totalPages = Math.ceil((filteredPatients?.length ?? 0) / itemsPerPage);
  const paginatedPatients = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return (filteredPatients ?? []).slice(startIndex, startIndex + itemsPerPage);
  }, [filteredPatients, currentPage]);

  const handleDelete = async () => {
    if (deleteModal?.patientId) {
      try {
        setIsDeleting(true);
        await deletePatient(deleteModal.patientId);
        setDeleteModal({ isOpen: false, patientId: null });
      } catch (error) {
        // Error is already handled in the context
      } finally {
        setIsDeleting(false);
      }
    }
  };

  // useEffect(() => {
  //   // Normalize all patients data when it loads
  //   if (patients && patients.length > 0) {
  //     console.log('📊 Sample patient data (first patient):', patients[0]);
  //     console.log('📊 Normalized sample:', normalizePatientData(patients[0]));
  //   }
  // }, [patients]);



  return (
    <LayoutWrapper title="Patient Management">
      <div className="space-y-6">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#666666]" />
            <Input
              type="text"
              placeholder="Search patients by name, ID, phone, or email..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10"
            />
          </div>
          <Link href="/patients/new">
            <Button>
              <Plus className="h-5 w-5 mr-2" />
              Register New Patient
            </Button>
          </Link>
        </div>

        {/* Patients Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-[#333333]">All Patients</h2>
            <p className="text-sm text-[#666666] mt-1">
              Showing {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, filteredPatients?.length ?? 0)} of {filteredPatients?.length ?? 0} patients
            </p>
          </div>
          
          {patientsLoading ? (
            <div className="p-12">
              <LoadingSpinner text="Loading patients..." />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Age/Gender</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Medical Aid</TableHead>
                  <TableHead>Last Visit</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedPatients.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-12">
                      <p className="text-[#666666]">
                        {searchQuery ? 'No patients found matching your search.' : 'No patients registered yet.'}
                      </p>
                    </TableCell>
                  </TableRow>
                ) : (
                  (paginatedPatients ?? []).map((patient) => (
                <TableRow key={patient?.id}>
                  <TableCell className="font-medium">{patient?.id ?? ''}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{patient?.firstName ?? ''} {patient?.lastName ?? ''}</p>
                      <p className="text-xs text-[#666666]">{patient?.email ?? 'No email'}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    {patient?.age ?? 0} / {patient?.gender?.[0]?.toUpperCase() ?? ''}
                  </TableCell>
                  <TableCell>{patient?.phone ?? ''}</TableCell>
                  <TableCell>
                    {patient?.medicalAid?.provider ?? 'No Medical Aid'}
                  </TableCell>
                  <TableCell>{patient?.lastVisit ?? 'Never'}</TableCell>
                  <TableCell>
                    <StatusBadge status={patient?.status ?? 'inactive'} />
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <button
                        onClick={() => router.push(`/patients/${patient?.id ?? ''}`)}
                        className="p-1 hover:bg-[#e8f4f7] rounded transition-colors"
                        title="View"
                      >
                        <Eye className="h-4 w-4 text-[#4a9aaf]" />
                      </button>
                      <button
                        onClick={() => router.push(`/patients/${patient?.id ?? ''}/edit`)}
                        className="p-1 hover:bg-[#e8f4f7] rounded transition-colors"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4 text-[#4a9aaf]" />
                      </button>
                      <button
                        onClick={() => setDeleteModal({ isOpen: true, patientId: patient?.id ?? null })}
                        className="p-1 hover:bg-red-50 rounded transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4 text-[#dc3545]" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
                ))
              )}
              </TableBody>
            </Table>
          )}

          {/* Pagination */}
          {!patientsLoading && totalPages > 1 && (
            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
              <Button
                variant="ghost"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <div className="flex gap-2">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = i + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`px-3 py-1 rounded ${
                        currentPage === pageNum
                          ? 'bg-[#4a9aaf] text-white'
                          : 'bg-white text-[#333333] hover:bg-[#e8f4f7]'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>
              <Button
                variant="ghost"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deleteModal?.isOpen ?? false}
        onClose={() => setDeleteModal({ isOpen: false, patientId: null })}
        title="Delete Patient"
      >
        <div className="space-y-4">
          <p className="text-[#666666]">
            Are you sure you want to delete this patient? This action cannot be undone.
          </p>
          <div className="flex gap-3 justify-end">
            <Button
              variant="ghost"
              onClick={() => setDeleteModal({ isOpen: false, patientId: null })}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete} disabled={isDeleting}>
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </Modal>
    </LayoutWrapper>
  );
}



