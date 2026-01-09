// Mock data for frontend-only implementation
import { Patient, Doctor, Appointment, User, ActivityItem } from './types';

// Current logged-in user (Doctor)
export const currentUser: User = {
  id: 'U-001',
  name: 'Dr. Sarah Johnson',
  email: 'sarah.johnson@clinic.com',
  role: 'doctor',
  phone: '+27 82 555 0001',
  registrationNumber: 'MP123456',
  specialty: 'General Practice',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  status: 'active',
  department: 'General Practice',
  lastLogin: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  createdAt: '2023-01-15T08:00:00Z'
};

// Mock Doctors
export const mockDoctors: Doctor[] = [
  {
    id: 'D-001',
    name: 'Dr. Sarah Johnson',
    specialty: 'General Practice',
    registrationNumber: 'MP123456',
    email: 'sarah.johnson@clinic.com',
    phone: '+27 82 555 0001',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
  },
  {
    id: 'D-002',
    name: 'Dr. Michael Williams',
    specialty: 'Internal Medicine',
    registrationNumber: 'MP234567',
    email: 'michael.williams@clinic.com',
    phone: '+27 82 555 0002',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael'
  },
  {
    id: 'D-003',
    name: 'Dr. Emily Chen',
    specialty: 'Pediatrics',
    registrationNumber: 'MP345678',
    email: 'emily.chen@clinic.com',
    phone: '+27 82 555 0003',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily'
  },
  {
    id: 'D-004',
    name: 'Dr. David Martinez',
    specialty: 'Cardiology',
    registrationNumber: 'MP456789',
    email: 'david.martinez@clinic.com',
    phone: '+27 82 555 0004',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David'
  }
];

// Mock Patients (20 patients)
export const mockPatients: Patient[] = [
  {
    id: 'P-001247',
    firstName: 'John',
    lastName: 'Smith',
    dateOfBirth: '1979-03-15',
    age: 45,
    gender: 'male',
    idNumber: '7903155123084',
    phone: '+27 82 123 4567',
    email: 'john.smith@email.com',
    address: {
      street: '123 Oak Street',
      suburb: 'Sandton',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2196'
    },
    medicalAid: {
      provider: 'Discovery Health',
      memberNumber: 'DH123456789',
      plan: 'Executive Plan'
    },
    allergies: ['Penicillin'],
    chronicConditions: ['Hypertension'],
    emergencyContact: {
      name: 'Jane Smith',
      relationship: 'Wife',
      phone: '+27 82 234 5678'
    },
    lastVisit: '2024-12-05',
    registrationDate: '2020-01-15',
    status: 'active'
  },
  {
    id: 'P-001246',
    firstName: 'Mary',
    lastName: 'Johnson',
    dateOfBirth: '1992-07-22',
    age: 32,
    gender: 'female',
    idNumber: '9207225234089',
    phone: '+27 83 234 5678',
    email: 'mary.johnson@email.com',
    address: {
      street: '45 Pine Avenue',
      suburb: 'Rosebank',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2196'
    },
    medicalAid: {
      provider: 'Bonitas',
      memberNumber: 'BO987654321',
      plan: 'Standard Plan'
    },
    allergies: [],
    chronicConditions: [],
    emergencyContact: {
      name: 'Robert Johnson',
      relationship: 'Husband',
      phone: '+27 83 345 6789'
    },
    lastVisit: '2024-12-03',
    registrationDate: '2021-03-10',
    status: 'active'
  },
  {
    id: 'P-001245',
    firstName: 'David',
    lastName: 'Brown',
    dateOfBirth: '1996-11-08',
    age: 28,
    gender: 'male',
    idNumber: '9611085345093',
    phone: '+27 84 345 6789',
    email: 'david.brown@email.com',
    address: {
      street: '78 Maple Road',
      suburb: 'Morningside',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2057'
    },
    allergies: [],
    chronicConditions: [],
    emergencyContact: {
      name: 'Susan Brown',
      relationship: 'Mother',
      phone: '+27 84 456 7890'
    },
    lastVisit: '2024-11-28',
    registrationDate: '2022-06-20',
    status: 'active'
  },
  {
    id: 'P-001244',
    firstName: 'Sarah',
    lastName: 'Davis',
    dateOfBirth: '1969-05-30',
    age: 55,
    gender: 'female',
    idNumber: '6905305456087',
    phone: '+27 85 456 7890',
    email: 'sarah.davis@email.com',
    address: {
      street: '12 Birch Lane',
      suburb: 'Hyde Park',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2196'
    },
    medicalAid: {
      provider: 'Momentum Health',
      memberNumber: 'MH456789123',
      plan: 'Custom Plan'
    },
    allergies: ['Sulfa drugs'],
    chronicConditions: ['Type 2 Diabetes', 'Osteoarthritis'],
    emergencyContact: {
      name: 'Michael Davis',
      relationship: 'Husband',
      phone: '+27 85 567 8901'
    },
    lastVisit: '2024-11-25',
    registrationDate: '2019-08-05',
    status: 'active'
  },
  {
    id: 'P-001243',
    firstName: 'Robert',
    lastName: 'Wilson',
    dateOfBirth: '1957-09-12',
    age: 67,
    gender: 'male',
    idNumber: '5709125567082',
    phone: '+27 86 567 8901',
    email: 'robert.wilson@email.com',
    address: {
      street: '56 Cedar Court',
      suburb: 'Parktown',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2193'
    },
    medicalAid: {
      provider: 'Discovery Health',
      memberNumber: 'DH789123456',
      plan: 'Classic Plan'
    },
    allergies: [],
    chronicConditions: ['Hypertension', 'High Cholesterol', 'Heart Disease'],
    emergencyContact: {
      name: 'Linda Wilson',
      relationship: 'Wife',
      phone: '+27 86 678 9012'
    },
    lastVisit: '2024-11-20',
    registrationDate: '2018-02-14',
    status: 'active'
  },
  {
    id: 'P-001242',
    firstName: 'Emma',
    lastName: 'Thompson',
    dateOfBirth: '1988-01-25',
    age: 36,
    gender: 'female',
    idNumber: '8801255678091',
    phone: '+27 87 678 9012',
    email: 'emma.thompson@email.com',
    address: {
      street: '89 Willow Street',
      suburb: 'Melrose',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2196'
    },
    medicalAid: {
      provider: 'Medihelp',
      memberNumber: 'MH321654987',
      plan: 'Necesse Plan'
    },
    allergies: ['Latex'],
    chronicConditions: [],
    emergencyContact: {
      name: 'James Thompson',
      relationship: 'Brother',
      phone: '+27 87 789 0123'
    },
    lastVisit: '2024-11-15',
    registrationDate: '2020-11-30',
    status: 'active'
  },
  {
    id: 'P-001241',
    firstName: 'James',
    lastName: 'Anderson',
    dateOfBirth: '1975-06-18',
    age: 49,
    gender: 'male',
    idNumber: '7506185789086',
    phone: '+27 88 789 0123',
    email: 'james.anderson@email.com',
    address: {
      street: '34 Elm Drive',
      suburb: 'Craighall',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2196'
    },
    medicalAid: {
      provider: 'Bonitas',
      memberNumber: 'BO654987321',
      plan: 'BonComprehensive'
    },
    allergies: [],
    chronicConditions: ['Asthma'],
    emergencyContact: {
      name: 'Patricia Anderson',
      relationship: 'Wife',
      phone: '+27 88 890 1234'
    },
    lastVisit: '2024-11-10',
    registrationDate: '2019-05-22',
    status: 'active'
  },
  {
    id: 'P-001240',
    firstName: 'Lisa',
    lastName: 'Martinez',
    dateOfBirth: '1994-10-03',
    age: 30,
    gender: 'female',
    idNumber: '9410035890095',
    phone: '+27 89 890 1234',
    email: 'lisa.martinez@email.com',
    address: {
      street: '67 Spruce Avenue',
      suburb: 'Bryanston',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2021'
    },
    allergies: [],
    chronicConditions: [],
    emergencyContact: {
      name: 'Carlos Martinez',
      relationship: 'Father',
      phone: '+27 89 901 2345'
    },
    lastVisit: '2024-11-05',
    registrationDate: '2023-01-08',
    status: 'active'
  },
  {
    id: 'P-001239',
    firstName: 'William',
    lastName: 'Taylor',
    dateOfBirth: '1982-04-27',
    age: 42,
    gender: 'male',
    idNumber: '8204275901089',
    phone: '+27 71 901 2345',
    email: 'william.taylor@email.com',
    address: {
      street: '23 Poplar Close',
      suburb: 'Illovo',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2196'
    },
    medicalAid: {
      provider: 'Discovery Health',
      memberNumber: 'DH987321654',
      plan: 'KeyCare Plan'
    },
    allergies: ['Shellfish'],
    chronicConditions: [],
    emergencyContact: {
      name: 'Jennifer Taylor',
      relationship: 'Wife',
      phone: '+27 71 012 3456'
    },
    lastVisit: '2024-10-30',
    registrationDate: '2020-09-17',
    status: 'active'
  },
  {
    id: 'P-001238',
    firstName: 'Olivia',
    lastName: 'Thomas',
    dateOfBirth: '1991-12-14',
    age: 33,
    gender: 'female',
    idNumber: '9112145012093',
    phone: '+27 72 012 3456',
    email: 'olivia.thomas@email.com',
    address: {
      street: '91 Ash Road',
      suburb: 'Parkhurst',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2193'
    },
    medicalAid: {
      provider: 'Momentum Health',
      memberNumber: 'MH159753468',
      plan: 'Ingwe Plan'
    },
    allergies: [],
    chronicConditions: [],
    emergencyContact: {
      name: 'Sophia Thomas',
      relationship: 'Sister',
      phone: '+27 72 123 4567'
    },
    lastVisit: '2024-10-25',
    registrationDate: '2021-07-11',
    status: 'active'
  },
  {
    id: 'P-001237',
    firstName: 'Daniel',
    lastName: 'Jackson',
    dateOfBirth: '1968-08-05',
    age: 56,
    gender: 'male',
    idNumber: '6808055123087',
    phone: '+27 73 123 4567',
    email: 'daniel.jackson@email.com',
    address: {
      street: '15 Chestnut Street',
      suburb: 'Greenside',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2193'
    },
    medicalAid: {
      provider: 'Medihelp',
      memberNumber: 'MH753951468',
      plan: 'Maxima Plus'
    },
    allergies: ['Aspirin'],
    chronicConditions: ['Hypertension', 'Type 2 Diabetes'],
    emergencyContact: {
      name: 'Nancy Jackson',
      relationship: 'Wife',
      phone: '+27 73 234 5678'
    },
    lastVisit: '2024-10-20',
    registrationDate: '2018-11-03',
    status: 'active'
  },
  {
    id: 'P-001236',
    firstName: 'Sophia',
    lastName: 'White',
    dateOfBirth: '1985-02-19',
    age: 39,
    gender: 'female',
    idNumber: '8502195234092',
    phone: '+27 74 234 5678',
    email: 'sophia.white@email.com',
    address: {
      street: '42 Sycamore Lane',
      suburb: 'Rivonia',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2128'
    },
    medicalAid: {
      provider: 'Bonitas',
      memberNumber: 'BO357159852',
      plan: 'BonEssential'
    },
    allergies: [],
    chronicConditions: [],
    emergencyContact: {
      name: 'Matthew White',
      relationship: 'Husband',
      phone: '+27 74 345 6789'
    },
    lastVisit: '2024-10-15',
    registrationDate: '2022-03-25',
    status: 'active'
  },
  {
    id: 'P-001235',
    firstName: 'Matthew',
    lastName: 'Harris',
    dateOfBirth: '1999-07-11',
    age: 25,
    gender: 'male',
    idNumber: '9907115345098',
    phone: '+27 75 345 6789',
    email: 'matthew.harris@email.com',
    address: {
      street: '88 Beech Court',
      suburb: 'Norwood',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2192'
    },
    allergies: [],
    chronicConditions: [],
    emergencyContact: {
      name: 'Karen Harris',
      relationship: 'Mother',
      phone: '+27 75 456 7890'
    },
    lastVisit: '2024-10-10',
    registrationDate: '2023-08-14',
    status: 'active'
  },
  {
    id: 'P-001234',
    firstName: 'Isabella',
    lastName: 'Martin',
    dateOfBirth: '1973-03-28',
    age: 51,
    gender: 'female',
    idNumber: '7303285456091',
    phone: '+27 76 456 7890',
    email: 'isabella.martin@email.com',
    address: {
      street: '33 Fir Avenue',
      suburb: 'Oaklands',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2192'
    },
    medicalAid: {
      provider: 'Discovery Health',
      memberNumber: 'DH951753486',
      plan: 'Priority Plan'
    },
    allergies: [],
    chronicConditions: ['Arthritis'],
    emergencyContact: {
      name: 'Christopher Martin',
      relationship: 'Husband',
      phone: '+27 76 567 8901'
    },
    lastVisit: '2024-10-05',
    registrationDate: '2019-12-19',
    status: 'active'
  },
  {
    id: 'P-001233',
    firstName: 'Christopher',
    lastName: 'Garcia',
    dateOfBirth: '1987-11-22',
    age: 37,
    gender: 'male',
    idNumber: '8711225567095',
    phone: '+27 77 567 8901',
    email: 'christopher.garcia@email.com',
    address: {
      street: '19 Hickory Drive',
      suburb: 'Killarney',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2193'
    },
    medicalAid: {
      provider: 'Momentum Health',
      memberNumber: 'MH486219753',
      plan: 'Summit Plan'
    },
    allergies: [],
    chronicConditions: [],
    emergencyContact: {
      name: 'Amanda Garcia',
      relationship: 'Wife',
      phone: '+27 77 678 9012'
    },
    lastVisit: '2024-09-30',
    registrationDate: '2021-05-07',
    status: 'active'
  },
  {
    id: 'P-001232',
    firstName: 'Ava',
    lastName: 'Rodriguez',
    dateOfBirth: '1995-05-16',
    age: 29,
    gender: 'female',
    idNumber: '9505165678094',
    phone: '+27 78 678 9012',
    email: 'ava.rodriguez@email.com',
    address: {
      street: '52 Magnolia Street',
      suburb: 'Orange Grove',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2192'
    },
    allergies: ['Peanuts'],
    chronicConditions: [],
    emergencyContact: {
      name: 'Maria Rodriguez',
      relationship: 'Mother',
      phone: '+27 78 789 0123'
    },
    lastVisit: '2024-09-25',
    registrationDate: '2023-02-28',
    status: 'active'
  },
  {
    id: 'P-001231',
    firstName: 'Joseph',
    lastName: 'Lee',
    dateOfBirth: '1980-09-09',
    age: 44,
    gender: 'male',
    idNumber: '8009095789092',
    phone: '+27 79 789 0123',
    email: 'joseph.lee@email.com',
    address: {
      street: '76 Redwood Place',
      suburb: 'Dunkeld',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2196'
    },
    medicalAid: {
      provider: 'Bonitas',
      memberNumber: 'BO753486219',
      plan: 'BonFit'
    },
    allergies: [],
    chronicConditions: ['High Cholesterol'],
    emergencyContact: {
      name: 'Michelle Lee',
      relationship: 'Wife',
      phone: '+27 79 890 1234'
    },
    lastVisit: '2024-09-20',
    registrationDate: '2020-04-12',
    status: 'active'
  },
  {
    id: 'P-001230',
    firstName: 'Mia',
    lastName: 'Walker',
    dateOfBirth: '1993-01-30',
    age: 31,
    gender: 'female',
    idNumber: '9301305890097',
    phone: '+27 61 890 1234',
    email: 'mia.walker@email.com',
    address: {
      street: '29 Cypress Court',
      suburb: 'Houghton',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2198'
    },
    medicalAid: {
      provider: 'Medihelp',
      memberNumber: 'MH219864753',
      plan: 'Necesse Plus'
    },
    allergies: [],
    chronicConditions: [],
    emergencyContact: {
      name: 'Ethan Walker',
      relationship: 'Brother',
      phone: '+27 61 901 2345'
    },
    lastVisit: '2024-09-15',
    registrationDate: '2022-10-09',
    status: 'active'
  },
  {
    id: 'P-001229',
    firstName: 'Ethan',
    lastName: 'Hall',
    dateOfBirth: '1977-07-24',
    age: 47,
    gender: 'male',
    idNumber: '7707245901096',
    phone: '+27 62 901 2345',
    email: 'ethan.hall@email.com',
    address: {
      street: '64 Dogwood Lane',
      suburb: 'Waverley',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2090'
    },
    medicalAid: {
      provider: 'Discovery Health',
      memberNumber: 'DH864219753',
      plan: 'Classic Smart Plan'
    },
    allergies: [],
    chronicConditions: ['Hypertension'],
    emergencyContact: {
      name: 'Rebecca Hall',
      relationship: 'Wife',
      phone: '+27 62 012 3456'
    },
    lastVisit: '2024-09-10',
    registrationDate: '2019-06-30',
    status: 'active'
  },
  {
    id: 'P-001228',
    firstName: 'Charlotte',
    lastName: 'Allen',
    dateOfBirth: '1989-04-12',
    age: 35,
    gender: 'female',
    idNumber: '8904125012098',
    phone: '+27 63 012 3456',
    email: 'charlotte.allen@email.com',
    address: {
      street: '47 Laurel Drive',
      suburb: 'Forest Town',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2193'
    },
    medicalAid: {
      provider: 'Momentum Health',
      memberNumber: 'MH975318642',
      plan: 'Extender Plan'
    },
    allergies: ['Codeine'],
    chronicConditions: [],
    emergencyContact: {
      name: 'Benjamin Allen',
      relationship: 'Husband',
      phone: '+27 63 123 4567'
    },
    lastVisit: '2024-09-05',
    registrationDate: '2021-11-23',
    status: 'active'
  }
];

// Helper function to generate dates for appointments
const getDate = (daysOffset: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  return date.toISOString().split('T')[0];
};

// Mock Appointments (30 appointments - past, today, and future)
export const mockAppointments: Appointment[] = [
  // Today's appointments
  {
    id: 'A-001',
    patientId: 'P-001247',
    doctorId: 'D-001',
    date: getDate(0),
    time: '09:00',
    duration: 30,
    type: 'follow_up',
    status: 'completed',
    reason: 'Follow-up for lower back pain',
    notes: 'Patient showing improvement',
    createdAt: getDate(-7),
    checkedInAt: getDate(0) + 'T08:55:00'
  },
  {
    id: 'A-002',
    patientId: 'P-001246',
    doctorId: 'D-001',
    date: getDate(0),
    time: '09:30',
    duration: 30,
    type: 'consultation',
    status: 'checked_in',
    reason: 'Persistent headaches',
    notes: '',
    createdAt: getDate(-5),
    checkedInAt: getDate(0) + 'T09:25:00'
  },
  {
    id: 'A-003',
    patientId: 'P-001245',
    doctorId: 'D-001',
    date: getDate(0),
    time: '10:00',
    duration: 30,
    type: 'consultation',
    status: 'confirmed',
    reason: 'Annual physical examination',
    notes: '',
    createdAt: getDate(-10)
  },
  {
    id: 'A-004',
    patientId: 'P-001244',
    doctorId: 'D-001',
    date: getDate(0),
    time: '10:30',
    duration: 30,
    type: 'follow_up',
    status: 'confirmed',
    reason: 'Diabetes management review',
    notes: '',
    createdAt: getDate(-14)
  },
  {
    id: 'A-005',
    patientId: 'P-001243',
    doctorId: 'D-001',
    date: getDate(0),
    time: '14:00',
    duration: 30,
    type: 'check_up',
    status: 'confirmed',
    reason: 'Blood pressure monitoring',
    notes: '',
    createdAt: getDate(-12)
  },
  {
    id: 'A-006',
    patientId: 'P-001242',
    doctorId: 'D-001',
    date: getDate(0),
    time: '14:30',
    duration: 30,
    type: 'consultation',
    status: 'confirmed',
    reason: 'Skin rash evaluation',
    notes: '',
    createdAt: getDate(-8)
  },
  {
    id: 'A-007',
    patientId: 'P-001240',
    doctorId: 'D-002',
    date: getDate(0),
    time: '09:00',
    duration: 30,
    type: 'consultation',
    status: 'completed',
    reason: 'Stomach discomfort',
    notes: 'Prescribed medication',
    createdAt: getDate(-6),
    checkedInAt: getDate(0) + 'T08:50:00'
  },
  {
    id: 'A-008',
    patientId: 'P-001239',
    doctorId: 'D-002',
    date: getDate(0),
    time: '10:00',
    duration: 45,
    type: 'procedure',
    status: 'checked_in',
    reason: 'ECG test',
    notes: '',
    createdAt: getDate(-9),
    checkedInAt: getDate(0) + 'T09:55:00'
  },
  // Tomorrow's appointments
  {
    id: 'A-009',
    patientId: 'P-001238',
    doctorId: 'D-001',
    date: getDate(1),
    time: '09:00',
    duration: 30,
    type: 'consultation',
    status: 'confirmed',
    reason: 'Flu symptoms',
    notes: '',
    createdAt: getDate(-4)
  },
  {
    id: 'A-010',
    patientId: 'P-001237',
    doctorId: 'D-001',
    date: getDate(1),
    time: '09:30',
    duration: 30,
    type: 'follow_up',
    status: 'confirmed',
    reason: 'Diabetes follow-up',
    notes: '',
    createdAt: getDate(-11)
  },
  {
    id: 'A-011',
    patientId: 'P-001236',
    doctorId: 'D-001',
    date: getDate(1),
    time: '10:00',
    duration: 30,
    type: 'check_up',
    status: 'confirmed',
    reason: 'Routine check-up',
    notes: '',
    createdAt: getDate(-7)
  },
  {
    id: 'A-012',
    patientId: 'P-001235',
    doctorId: 'D-002',
    date: getDate(1),
    time: '14:00',
    duration: 30,
    type: 'consultation',
    status: 'pending',
    reason: 'Chest pain evaluation',
    notes: '',
    createdAt: getDate(-2)
  },
  // Next week's appointments
  {
    id: 'A-013',
    patientId: 'P-001234',
    doctorId: 'D-001',
    date: getDate(7),
    time: '09:00',
    duration: 30,
    type: 'follow_up',
    status: 'confirmed',
    reason: 'Arthritis management',
    notes: '',
    createdAt: getDate(-21)
  },
  {
    id: 'A-014',
    patientId: 'P-001233',
    doctorId: 'D-001',
    date: getDate(7),
    time: '10:00',
    duration: 30,
    type: 'check_up',
    status: 'confirmed',
    reason: 'Annual health screening',
    notes: '',
    createdAt: getDate(-28)
  },
  {
    id: 'A-015',
    patientId: 'P-001232',
    doctorId: 'D-003',
    date: getDate(7),
    time: '11:00',
    duration: 30,
    type: 'consultation',
    status: 'confirmed',
    reason: 'Allergy symptoms',
    notes: '',
    createdAt: getDate(-14)
  },
  // Past appointments
  {
    id: 'A-016',
    patientId: 'P-001247',
    doctorId: 'D-001',
    date: getDate(-14),
    time: '09:30',
    duration: 30,
    type: 'consultation',
    status: 'completed',
    reason: 'Lower back pain',
    notes: 'Initial consultation, prescribed pain medication',
    createdAt: getDate(-21),
    checkedInAt: getDate(-14) + 'T09:25:00'
  },
  {
    id: 'A-017',
    patientId: 'P-001246',
    doctorId: 'D-002',
    date: getDate(-7),
    time: '10:00',
    duration: 30,
    type: 'check_up',
    status: 'completed',
    reason: 'Routine blood work review',
    notes: 'All tests normal',
    createdAt: getDate(-21),
    checkedInAt: getDate(-7) + 'T09:50:00'
  },
  {
    id: 'A-018',
    patientId: 'P-001245',
    doctorId: 'D-001',
    date: getDate(-3),
    time: '14:00',
    duration: 30,
    type: 'consultation',
    status: 'cancelled',
    reason: 'Sore throat',
    notes: 'Patient cancelled - rescheduled',
    createdAt: getDate(-10)
  },
  {
    id: 'A-019',
    patientId: 'P-001231',
    doctorId: 'D-004',
    date: getDate(-5),
    time: '09:00',
    duration: 45,
    type: 'consultation',
    status: 'completed',
    reason: 'Cholesterol management',
    notes: 'Adjusted medication dosage',
    createdAt: getDate(-19),
    checkedInAt: getDate(-5) + 'T08:55:00'
  },
  {
    id: 'A-020',
    patientId: 'P-001230',
    doctorId: 'D-003',
    date: getDate(-2),
    time: '11:00',
    duration: 30,
    type: 'follow_up',
    status: 'completed',
    reason: 'Cold and flu symptoms',
    notes: 'Patient recovered well',
    createdAt: getDate(-16),
    checkedInAt: getDate(-2) + 'T10:55:00'
  },
  // Additional future appointments
  {
    id: 'A-021',
    patientId: 'P-001229',
    doctorId: 'D-001',
    date: getDate(2),
    time: '09:00',
    duration: 30,
    type: 'follow_up',
    status: 'confirmed',
    reason: 'Blood pressure check',
    notes: '',
    createdAt: getDate(-10)
  },
  {
    id: 'A-022',
    patientId: 'P-001228',
    doctorId: 'D-001',
    date: getDate(3),
    time: '10:30',
    duration: 30,
    type: 'consultation',
    status: 'confirmed',
    reason: 'Joint pain assessment',
    notes: '',
    createdAt: getDate(-6)
  },
  {
    id: 'A-023',
    patientId: 'P-001241',
    doctorId: 'D-001',
    date: getDate(4),
    time: '14:00',
    duration: 30,
    type: 'follow_up',
    status: 'confirmed',
    reason: 'Asthma medication review',
    notes: '',
    createdAt: getDate(-8)
  },
  {
    id: 'A-024',
    patientId: 'P-001227',
    doctorId: 'D-002',
    date: getDate(5),
    time: '09:30',
    duration: 30,
    type: 'consultation',
    status: 'pending',
    reason: 'Digestive issues',
    notes: '',
    createdAt: getDate(-3)
  },
  {
    id: 'A-025',
    patientId: 'P-001237',
    doctorId: 'D-004',
    date: getDate(8),
    time: '10:00',
    duration: 45,
    type: 'procedure',
    status: 'confirmed',
    reason: 'Blood sugar monitoring',
    notes: '',
    createdAt: getDate(-15)
  },
  {
    id: 'A-026',
    patientId: 'P-001236',
    doctorId: 'D-003',
    date: getDate(9),
    time: '11:00',
    duration: 30,
    type: 'consultation',
    status: 'confirmed',
    reason: 'Vaccination consultation',
    notes: '',
    createdAt: getDate(-12)
  },
  {
    id: 'A-027',
    patientId: 'P-001235',
    doctorId: 'D-001',
    date: getDate(10),
    time: '09:00',
    duration: 30,
    type: 'check_up',
    status: 'confirmed',
    reason: 'General wellness check',
    notes: '',
    createdAt: getDate(-18)
  },
  {
    id: 'A-028',
    patientId: 'P-001234',
    doctorId: 'D-002',
    date: getDate(11),
    time: '14:30',
    duration: 30,
    type: 'follow_up',
    status: 'pending',
    reason: 'Arthritis follow-up',
    notes: '',
    createdAt: getDate(-4)
  },
  {
    id: 'A-029',
    patientId: 'P-001233',
    doctorId: 'D-004',
    date: getDate(14),
    time: '10:00',
    duration: 30,
    type: 'consultation',
    status: 'confirmed',
    reason: 'Heart health assessment',
    notes: '',
    createdAt: getDate(-20)
  },
  {
    id: 'A-030',
    patientId: 'P-001232',
    doctorId: 'D-001',
    date: getDate(15),
    time: '15:00',
    duration: 30,
    type: 'follow_up',
    status: 'confirmed',
    reason: 'Allergy management',
    notes: '',
    createdAt: getDate(-25)
  }
];

// Mock Activity Feed
export const mockActivities: ActivityItem[] = [
  {
    id: 'ACT-001',
    type: 'appointment',
    description: 'Completed consultation',
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    patientName: 'John Smith',
    doctorName: 'Dr. Sarah Johnson'
  },
  {
    id: 'ACT-002',
    type: 'appointment',
    description: 'Patient checked in',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    patientName: 'Mary Johnson',
    doctorName: 'Dr. Sarah Johnson'
  },
  {
    id: 'ACT-003',
    type: 'patient_registered',
    description: 'New patient registered',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    patientName: 'Charlotte Allen'
  },
  {
    id: 'ACT-004',
    type: 'prescription',
    description: 'Prescription issued',
    timestamp: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    patientName: 'Robert Wilson',
    doctorName: 'Dr. Michael Williams'
  },
  {
    id: 'ACT-005',
    type: 'appointment',
    description: 'Appointment scheduled',
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    patientName: 'Emma Thompson',
    doctorName: 'Dr. Sarah Johnson'
  }
];

// Mock Users for User Management
export const mockUsers: User[] = [
  {
    id: 'U-001',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@clinic.com',
    role: 'doctor',
    phone: '+27 82 555 0001',
    registrationNumber: 'MP123456',
    specialty: 'General Practice',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    status: 'active',
    department: 'General Practice',
    lastLogin: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    createdAt: '2023-01-15T08:00:00Z'
  },
  {
    id: 'U-002',
    name: 'Dr. Michael Williams',
    email: 'michael.williams@clinic.com',
    role: 'doctor',
    phone: '+27 82 555 0002',
    registrationNumber: 'MP234567',
    specialty: 'Internal Medicine',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    status: 'active',
    department: 'Internal Medicine',
    lastLogin: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    createdAt: '2023-02-20T08:00:00Z'
  },
  {
    id: 'U-003',
    name: 'Dr. Emily Chen',
    email: 'emily.chen@clinic.com',
    role: 'doctor',
    phone: '+27 82 555 0003',
    registrationNumber: 'MP345678',
    specialty: 'Pediatrics',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    status: 'active',
    department: 'Pediatrics',
    lastLogin: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    createdAt: '2023-03-10T08:00:00Z'
  },
  {
    id: 'U-004',
    name: 'Dr. David Martinez',
    email: 'david.martinez@clinic.com',
    role: 'doctor',
    phone: '+27 82 555 0004',
    registrationNumber: 'MP456789',
    specialty: 'Cardiology',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    status: 'active',
    department: 'Cardiology',
    lastLogin: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    createdAt: '2023-04-05T08:00:00Z'
  },
  {
    id: 'U-005',
    name: 'Jennifer Adams',
    email: 'jennifer.adams@clinic.com',
    role: 'receptionist',
    phone: '+27 82 555 0005',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer',
    status: 'active',
    department: 'Front Desk',
    lastLogin: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    createdAt: '2023-05-12T08:00:00Z'
  },
  {
    id: 'U-006',
    name: 'Lisa Thompson',
    email: 'lisa.thompson@clinic.com',
    role: 'receptionist',
    phone: '+27 82 555 0006',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    status: 'active',
    department: 'Front Desk',
    lastLogin: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    createdAt: '2023-06-08T08:00:00Z'
  },
  {
    id: 'U-007',
    name: 'Mark Roberts',
    email: 'mark.roberts@clinic.com',
    role: 'receptionist',
    phone: '+27 82 555 0007',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mark',
    status: 'active',
    department: 'Front Desk',
    lastLogin: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    createdAt: '2023-07-15T08:00:00Z'
  },
  {
    id: 'U-008',
    name: 'James Anderson',
    email: 'james.anderson@clinic.com',
    role: 'admin',
    phone: '+27 82 555 0008',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    status: 'active',
    department: 'Administration',
    lastLogin: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    createdAt: '2023-01-05T08:00:00Z'
  },
  {
    id: 'U-009',
    name: 'Patricia Wilson',
    email: 'patricia.wilson@clinic.com',
    role: 'admin',
    phone: '+27 82 555 0009',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Patricia',
    status: 'active',
    department: 'Administration',
    lastLogin: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    createdAt: '2023-02-01T08:00:00Z'
  },
  {
    id: 'U-010',
    name: 'Dr. Rachel Green',
    email: 'rachel.green@clinic.com',
    role: 'doctor',
    phone: '+27 82 555 0010',
    registrationNumber: 'MP567890',
    specialty: 'Dermatology',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rachel',
    status: 'active',
    department: 'Dermatology',
    lastLogin: new Date(Date.now() - 1000 * 60 * 480).toISOString(),
    createdAt: '2023-08-22T08:00:00Z'
  },
  {
    id: 'U-011',
    name: 'Susan Miller',
    email: 'susan.miller@clinic.com',
    role: 'receptionist',
    phone: '+27 82 555 0011',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Susan',
    status: 'inactive',
    department: 'Front Desk',
    lastLogin: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
    createdAt: '2023-03-18T08:00:00Z'
  },
  {
    id: 'U-012',
    name: 'Dr. Thomas Lee',
    email: 'thomas.lee@clinic.com',
    role: 'doctor',
    phone: '+27 82 555 0012',
    registrationNumber: 'MP678901',
    specialty: 'Orthopedics',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Thomas',
    status: 'active',
    department: 'Orthopedics',
    lastLogin: new Date(Date.now() - 1000 * 60 * 150).toISOString(),
    createdAt: '2023-09-10T08:00:00Z'
  }
];

// Medical History Events
export const mockMedicalHistory = [
  // John Smith (P-001247) - Events
  {
    id: 'MH-001',
    patientId: 'P-001247',
    date: '2024-12-05',
    type: 'visit' as const,
    title: 'Annual Check-up',
    description: 'Routine annual physical examination. Patient in good health.',
    doctorId: 'U-001',
    doctorName: 'Dr. Sarah Johnson',
    metadata: {
      severity: 'low' as const,
    }
  },
  {
    id: 'MH-002',
    patientId: 'P-001247',
    date: '2024-11-20',
    type: 'lab_test' as const,
    title: 'Blood Work - Lipid Panel',
    description: 'Complete lipid panel to monitor cholesterol levels.',
    doctorId: 'U-001',
    doctorName: 'Dr. Sarah Johnson',
    metadata: {
      testResults: 'Total Cholesterol: 195 mg/dL (Normal), LDL: 120 mg/dL, HDL: 55 mg/dL',
      severity: 'low' as const,
    }
  },
  {
    id: 'MH-003',
    patientId: 'P-001247',
    date: '2024-10-15',
    type: 'prescription' as const,
    title: 'Hypertension Management',
    description: 'Prescribed medication for blood pressure control.',
    doctorId: 'U-001',
    doctorName: 'Dr. Sarah Johnson',
    metadata: {
      medication: 'Amlodipine',
      dosage: '5mg once daily',
      duration: '30 days',
    }
  },
  {
    id: 'MH-004',
    patientId: 'P-001247',
    date: '2024-08-10',
    type: 'diagnosis' as const,
    title: 'Hypertension Diagnosis',
    description: 'Diagnosed with Stage 1 Hypertension after multiple readings.',
    doctorId: 'U-001',
    doctorName: 'Dr. Sarah Johnson',
    metadata: {
      diagnosis: 'Essential Hypertension (Stage 1)',
      severity: 'medium' as const,
    }
  },
  {
    id: 'MH-005',
    patientId: 'P-001247',
    date: '2024-06-15',
    type: 'vaccination' as const,
    title: 'Flu Vaccination',
    description: 'Annual influenza vaccine administered.',
    doctorName: 'Nurse Mary Williams',
  },
  
  // Mary Johnson (P-001246) - Events
  {
    id: 'MH-006',
    patientId: 'P-001246',
    date: '2024-12-03',
    type: 'visit' as const,
    title: 'Follow-up Consultation',
    description: 'Follow-up for recent allergic reaction treatment.',
    doctorId: 'U-002',
    doctorName: 'Dr. Michael Chen',
  },
  {
    id: 'MH-007',
    patientId: 'P-001246',
    date: '2024-11-28',
    type: 'prescription' as const,
    title: 'Allergy Management',
    description: 'Antihistamine prescribed for allergic rhinitis.',
    doctorId: 'U-002',
    doctorName: 'Dr. Michael Chen',
    metadata: {
      medication: 'Cetirizine',
      dosage: '10mg once daily',
      duration: '14 days',
    }
  },
  {
    id: 'MH-008',
    patientId: 'P-001246',
    date: '2024-11-25',
    type: 'allergy_recorded' as const,
    title: 'New Allergy Identified',
    description: 'Patient developed allergic reaction to shellfish.',
    doctorId: 'U-002',
    doctorName: 'Dr. Michael Chen',
    metadata: {
      severity: 'high' as const,
    }
  },
  {
    id: 'MH-009',
    patientId: 'P-001246',
    date: '2024-09-10',
    type: 'lab_test' as const,
    title: 'Allergy Panel Test',
    description: 'Comprehensive allergy testing performed.',
    doctorId: 'U-002',
    doctorName: 'Dr. Michael Chen',
    metadata: {
      testResults: 'Positive reactions to shellfish, pollen, dust mites',
    }
  },
  
  // David Brown (P-001245) - Events
  {
    id: 'MH-010',
    patientId: 'P-001245',
    date: '2024-11-28',
    type: 'visit' as const,
    title: 'Sports Injury Consultation',
    description: 'Evaluation of knee pain from basketball injury.',
    doctorId: 'U-012',
    doctorName: 'Dr. Thomas Lee',
  },
  {
    id: 'MH-011',
    patientId: 'P-001245',
    date: '2024-11-20',
    type: 'procedure' as const,
    title: 'MRI Scan - Right Knee',
    description: 'MRI imaging to assess potential meniscus tear.',
    doctorId: 'U-012',
    doctorName: 'Dr. Thomas Lee',
    metadata: {
      testResults: 'Small meniscus tear detected. Conservative treatment recommended.',
    }
  },
  {
    id: 'MH-012',
    patientId: 'P-001245',
    date: '2024-11-15',
    type: 'diagnosis' as const,
    title: 'Meniscus Tear',
    description: 'Minor tear in medial meniscus confirmed.',
    doctorId: 'U-012',
    doctorName: 'Dr. Thomas Lee',
    metadata: {
      diagnosis: 'Medial Meniscus Tear (Grade 1)',
      severity: 'medium' as const,
    }
  },
  {
    id: 'MH-013',
    patientId: 'P-001245',
    date: '2024-08-05',
    type: 'vaccination' as const,
    title: 'Tetanus Booster',
    description: 'Tetanus booster vaccination administered.',
    doctorName: 'Nurse Mary Williams',
  },
  
  // Sarah Davis (P-001244) - Events  
  {
    id: 'MH-014',
    patientId: 'P-001244',
    date: '2024-11-25',
    type: 'visit' as const,
    title: 'Diabetes Management Check-up',
    description: 'Routine check-up for Type 2 Diabetes management.',
    doctorId: 'U-003',
    doctorName: 'Dr. Emily Rodriguez',
  },
  {
    id: 'MH-015',
    patientId: 'P-001244',
    date: '2024-11-20',
    type: 'lab_test' as const,
    title: 'HbA1c Test',
    description: 'Glycated hemoglobin test to monitor blood sugar control.',
    doctorId: 'U-003',
    doctorName: 'Dr. Emily Rodriguez',
    metadata: {
      testResults: 'HbA1c: 7.2% (Acceptable control)',
    }
  },
  {
    id: 'MH-016',
    patientId: 'P-001244',
    date: '2024-10-01',
    type: 'prescription' as const,
    title: 'Diabetes Medication Adjustment',
    description: 'Metformin dosage increased for better glycemic control.',
    doctorId: 'U-003',
    doctorName: 'Dr. Emily Rodriguez',
    metadata: {
      medication: 'Metformin',
      dosage: '1000mg twice daily',
      duration: '90 days',
    }
  },
  {
    id: 'MH-017',
    patientId: 'P-001244',
    date: '2024-06-15',
    type: 'diagnosis' as const,
    title: 'Type 2 Diabetes Mellitus',
    description: 'Diagnosed with Type 2 Diabetes based on elevated blood glucose levels.',
    doctorId: 'U-003',
    doctorName: 'Dr. Emily Rodriguez',
    metadata: {
      diagnosis: 'Type 2 Diabetes Mellitus',
      severity: 'medium' as const,
    }
  },
  {
    id: 'MH-018',
    patientId: 'P-001244',
    date: '2024-05-20',
    type: 'note' as const,
    title: 'Dietary Counseling',
    description: 'Patient received dietary counseling for pre-diabetes management.',
    doctorId: 'U-003',
    doctorName: 'Dr. Emily Rodriguez',
  },

  // Robert Wilson (P-001243) - Events
  {
    id: 'MH-019',
    patientId: 'P-001243',
    date: '2024-11-20',
    type: 'visit' as const,
    title: 'Geriatric Assessment',
    description: 'Comprehensive health assessment for elderly patient.',
    doctorId: 'U-004',
    doctorName: 'Dr. David Martinez',
  },
  {
    id: 'MH-020',
    patientId: 'P-001243',
    date: '2024-10-15',
    type: 'prescription' as const,
    title: 'Arthritis Pain Management',
    description: 'Pain medication prescribed for osteoarthritis.',
    doctorId: 'U-004',
    doctorName: 'Dr. David Martinez',
    metadata: {
      medication: 'Ibuprofen',
      dosage: '400mg three times daily with food',
      duration: '30 days',
    }
  },
  {
    id: 'MH-021',
    patientId: 'P-001243',
    date: '2024-09-01',
    type: 'diagnosis' as const,
    title: 'Osteoarthritis',
    description: 'Diagnosed with osteoarthritis in both knees.',
    doctorId: 'U-004',
    doctorName: 'Dr. David Martinez',
    metadata: {
      diagnosis: 'Bilateral Knee Osteoarthritis',
      severity: 'medium' as const,
    }
  },
  {
    id: 'MH-022',
    patientId: 'P-001243',
    date: '2024-07-10',
    type: 'vaccination' as const,
    title: 'Pneumonia Vaccine',
    description: 'Pneumococcal vaccination for senior citizen.',
    doctorName: 'Nurse Mary Williams',
  },

  // Emma Thompson (P-001242) - Events
  {
    id: 'MH-023',
    patientId: 'P-001242',
    date: '2024-11-15',
    type: 'visit' as const,
    title: 'Prenatal Check-up',
    description: 'Second trimester prenatal examination.',
    doctorId: 'U-005',
    doctorName: 'Dr. Amanda White',
  },
  {
    id: 'MH-024',
    patientId: 'P-001242',
    date: '2024-11-01',
    type: 'lab_test' as const,
    title: 'Prenatal Blood Work',
    description: 'Routine prenatal blood tests and ultrasound.',
    doctorId: 'U-005',
    doctorName: 'Dr. Amanda White',
    metadata: {
      testResults: 'All prenatal markers within normal range. Fetal development progressing well.',
    }
  },
  {
    id: 'MH-025',
    patientId: 'P-001242',
    date: '2024-10-15',
    type: 'prescription' as const,
    title: 'Prenatal Vitamins',
    description: 'Prescribed prenatal vitamin supplementation.',
    doctorId: 'U-005',
    doctorName: 'Dr. Amanda White',
    metadata: {
      medication: 'Prenatal Multivitamin with Folic Acid',
      dosage: 'One tablet daily',
      duration: '90 days',
    }
  },
  {
    id: 'MH-026',
    patientId: 'P-001242',
    date: '2024-09-01',
    type: 'note' as const,
    title: 'Pregnancy Confirmed',
    description: 'Pregnancy confirmed at 8 weeks. Expected delivery date calculated.',
    doctorId: 'U-005',
    doctorName: 'Dr. Amanda White',
  },
];

// Clinical Notes Mock Data
export const mockClinicalNotes: import('./types').ClinicalNote[] = [
  // John Smith (P-001247) - Clinical Notes
  {
    id: 'CN-001',
    patientId: 'P-001247',
    appointmentId: 'A-001',
    doctorId: 'U-001',
    doctorName: 'Dr. Sarah Johnson',
    date: '2024-12-08',
    chiefComplaint: 'Chest pain and shortness of breath',
    subjective: 'Patient reports intermittent chest pain for the past 3 days, described as a pressure-like sensation. Pain radiates to left arm. Associated with shortness of breath on exertion. Denies nausea or diaphoresis. Patient has known history of hypertension, currently on Lisinopril 10mg daily. No recent changes in medication. Pain worsens with physical activity and improves with rest.',
    objective: 'Vital Signs: BP 145/92 mmHg (sitting), HR 88 bpm (regular), RR 18/min, Temp 36.8°C, SpO2 97% on room air\\n\\nGeneral: Alert and oriented, mild distress due to pain\\nCardiovascular: S1 S2 normal, no murmurs, regular rhythm. Mild tachycardia. JVP not elevated. Pedal pulses 2+ bilaterally.\\nRespiratory: Clear breath sounds bilaterally, no wheezes or crackles\\nNeurological: No focal deficits, strength 5/5 in all extremities\\n\\nECG: Normal sinus rhythm, no ST segment changes',
    assessment: 'Primary Diagnosis: Acute Coronary Syndrome - Possible unstable angina\\n\\nDifferential Diagnosis:\\n1. Unstable angina\\n2. NSTEMI\\n3. Musculoskeletal chest pain\\n4. GERD\\n\\nClinical Impression: Given patient\'s cardiac risk factors (hypertension, age), symptoms are concerning for ACS. Need to rule out MI with cardiac biomarkers.',
    plan: 'Treatment Plan:\\n1. Admit for observation and cardiac workup\\n2. Serial troponin levels (baseline, 3h, 6h)\\n3. Start aspirin 300mg stat, then 100mg daily\\n4. Start clopidogrel 300mg loading dose\\n5. Continue current antihypertensive\\n6. Cardiology consultation for stress test/angiography if troponin elevated\\n\\nPatient Education:\\n- Explained diagnosis and need for admission\\n- Advised on cardiac risk factor modification\\n- Discussed importance of medication compliance\\n\\nFollow-up: Review troponin results in 3 hours. Plan discharge if negative serial troponins with outpatient stress test in 1 week.',
    prescriptions: [
      {
        medication: 'Aspirin',
        dosage: '100mg',
        frequency: 'Once daily',
        duration: '30 days',
        instructions: 'Take after food'
      },
      {
        medication: 'Clopidogrel',
        dosage: '75mg',
        frequency: 'Once daily',
        duration: '30 days',
        instructions: 'Continue as directed'
      }
    ],
    labOrders: [
      {
        test: 'Troponin I (Serial)',
        reason: 'Rule out myocardial infarction',
        urgent: true
      },
      {
        test: 'Lipid Profile',
        reason: 'Cardiac risk assessment',
        urgent: false
      }
    ],
    followUpDate: '2024-12-15',
    createdAt: '2024-12-08T14:30:00Z'
  },
  // Mary Johnson (P-001246) - Clinical Note
  {
    id: 'CN-002',
    patientId: 'P-001246',
    doctorId: 'U-002',
    doctorName: 'Dr. Michael Chen',
    date: '2024-12-07',
    chiefComplaint: 'Severe seasonal allergies',
    subjective: 'Patient presents with worsening seasonal allergy symptoms over the past 2 weeks. Reports sneezing, nasal congestion, watery eyes, and itchy throat. Symptoms worse in the morning. Has tried over-the-counter antihistamines with minimal relief. Known allergies to pollen, dust mites, and animal dander. No fever, no sinus pain.',
    objective: 'Vital Signs: BP 118/76 mmHg, HR 72 bpm, Temp 36.5°C\\n\\nENT Examination:\\n- Nasal mucosa: pale and boggy\\n- Clear rhinorrhea present\\n- Pharynx: mild erythema, no exudates\\n- Conjunctiva: bilateral injection\\n\\nRespiratory: Clear to auscultation, no wheezes\\nNo signs of infection',
    assessment: 'Allergic Rhinitis, moderate-severe\\nAllergic Conjunctivitis\\n\\nNo evidence of sinusitis or bacterial infection',
    plan: 'Treatment Plan:\\n1. Start intranasal corticosteroid (Fluticasone)\\n2. Continue oral antihistamine, switch to non-sedating type\\n3. Add eye drops for allergic conjunctivitis\\n4. Environmental control measures\\n\\nPatient Education:\\n- Discussed allergen avoidance strategies\\n- Keep windows closed during high pollen days\\n- Use air purifier at home\\n- Regular nasal saline rinses\\n\\nFollow-up: Return in 2 weeks if no improvement. Consider allergy testing if symptoms persist.',
    prescriptions: [
      {
        medication: 'Fluticasone Nasal Spray',
        dosage: '50mcg',
        frequency: 'Two sprays each nostril once daily',
        duration: '30 days',
        instructions: 'Use in the morning'
      },
      {
        medication: 'Cetirizine',
        dosage: '10mg',
        frequency: 'Once daily',
        duration: '30 days',
        instructions: 'Take in the evening'
      },
      {
        medication: 'Ketotifen Eye Drops',
        dosage: '0.025%',
        frequency: 'One drop each eye twice daily',
        duration: '14 days',
        instructions: 'For allergic conjunctivitis'
      }
    ],
    followUpDate: '2024-12-21',
    createdAt: '2024-12-07T10:15:00Z'
  },
  // David Brown (P-001245) - Clinical Note
  {
    id: 'CN-003',
    patientId: 'P-001245',
    doctorId: 'U-003',
    doctorName: 'Dr. Emily Rodriguez',
    date: '2024-12-05',
    chiefComplaint: 'Follow-up for ankle sprain',
    subjective: 'Patient returns for follow-up of right ankle sprain sustained 2 weeks ago during soccer match. Reports improvement in pain and swelling. Currently able to bear weight with minimal discomfort. Has been following RICE protocol. Taking ibuprofen as needed for pain. Denies numbness or tingling.',
    objective: 'Vital Signs: BP 125/78 mmHg, HR 68 bpm\\n\\nMusculoskeletal Exam:\\n- Right ankle: Mild residual swelling over lateral malleolus\\n- Ecchymosis resolving\\n- Tenderness to palpation over ATFL\\n- ROM: Dorsiflexion 10 degrees, plantarflexion 35 degrees (slightly limited)\\n- Anterior drawer test: Negative\\n- Talar tilt test: Negative\\n- Gait: Mild antalgic gait, able to walk without assistive device\\n- No neurovascular compromise',
    assessment: 'Right Lateral Ankle Sprain (Grade II) - Improving\\n\\nAnterior talofibular ligament injury\\nProgressing well with conservative management',
    plan: 'Treatment Plan:\\n1. Continue current management\\n2. Start physical therapy for ankle strengthening and proprioception\\n3. Gradual return to activity protocol\\n4. Continue NSAIDs as needed\\n5. Wear ankle brace for sports activities\\n\\nPhysical Therapy Orders:\\n- Ankle strengthening exercises\\n- Balance and proprioception training\\n- Gradual progression to sport-specific activities\\n\\nPatient Education:\\n- Discussed graduated return to sports\\n- Importance of ankle strengthening to prevent re-injury\\n- Proper warm-up and stretching techniques\\n\\nFollow-up: Return in 2 weeks or sooner if increased pain or swelling',
    prescriptions: [
      {
        medication: 'Ibuprofen',
        dosage: '400mg',
        frequency: 'Three times daily with food',
        duration: '14 days',
        instructions: 'As needed for pain'
      }
    ],
    followUpDate: '2024-12-19',
    createdAt: '2024-12-05T16:45:00Z'
  }
];

// Vital Signs Mock Data
export const mockVitalSigns: import('./types').VitalSigns[] = [
  // John Smith (P-001247) - Multiple readings showing progression
  {
    id: 'VS-001',
    patientId: 'P-001247',
    appointmentId: 'A-001',
    recordedBy: 'U-010',
    recordedByName: 'Nurse Mary Williams',
    date: '2024-12-08',
    time: '14:15:00',
    temperature: {
      value: 36.8,
      method: 'oral'
    },
    bloodPressure: {
      systolic: 145,
      diastolic: 92,
      position: 'sitting'
    },
    pulse: {
      rate: 88,
      rhythm: 'regular',
      strength: 'normal'
    },
    respiratoryRate: 18,
    oxygenSaturation: {
      value: 97,
      onRoomAir: true
    },
    weight: {
      value: 82.5,
      unit: 'kg'
    },
    height: {
      value: 175,
      unit: 'cm'
    },
    bmi: 26.9,
    painLevel: 5,
    notes: 'Patient reports chest discomfort',
    createdAt: '2024-12-08T14:15:00Z'
  },
  {
    id: 'VS-002',
    patientId: 'P-001247',
    recordedBy: 'U-010',
    recordedByName: 'Nurse Mary Williams',
    date: '2024-11-20',
    time: '09:30:00',
    temperature: {
      value: 36.6,
      method: 'oral'
    },
    bloodPressure: {
      systolic: 138,
      diastolic: 88,
      position: 'sitting'
    },
    pulse: {
      rate: 76,
      rhythm: 'regular',
      strength: 'normal'
    },
    respiratoryRate: 16,
    oxygenSaturation: {
      value: 98,
      onRoomAir: true
    },
    weight: {
      value: 82.0,
      unit: 'kg'
    },
    height: {
      value: 175,
      unit: 'cm'
    },
    bmi: 26.8,
    createdAt: '2024-11-20T09:30:00Z'
  },
  {
    id: 'VS-003',
    patientId: 'P-001247',
    recordedBy: 'U-010',
    recordedByName: 'Nurse Mary Williams',
    date: '2024-10-15',
    time: '11:00:00',
    temperature: {
      value: 36.7,
      method: 'oral'
    },
    bloodPressure: {
      systolic: 142,
      diastolic: 90,
      position: 'sitting'
    },
    pulse: {
      rate: 80,
      rhythm: 'regular',
      strength: 'normal'
    },
    respiratoryRate: 16,
    oxygenSaturation: {
      value: 98,
      onRoomAir: true
    },
    weight: {
      value: 81.5,
      unit: 'kg'
    },
    height: {
      value: 175,
      unit: 'cm'
    },
    bmi: 26.6,
    createdAt: '2024-10-15T11:00:00Z'
  },
  // Mary Johnson (P-001246) - Vital signs
  {
    id: 'VS-004',
    patientId: 'P-001246',
    recordedBy: 'U-010',
    recordedByName: 'Nurse Mary Williams',
    date: '2024-12-07',
    time: '10:00:00',
    temperature: {
      value: 36.5,
      method: 'oral'
    },
    bloodPressure: {
      systolic: 118,
      diastolic: 76,
      position: 'sitting'
    },
    pulse: {
      rate: 72,
      rhythm: 'regular',
      strength: 'normal'
    },
    respiratoryRate: 14,
    oxygenSaturation: {
      value: 99,
      onRoomAir: true
    },
    weight: {
      value: 58.5,
      unit: 'kg'
    },
    height: {
      value: 162,
      unit: 'cm'
    },
    bmi: 22.3,
    createdAt: '2024-12-07T10:00:00Z'
  },
  {
    id: 'VS-005',
    patientId: 'P-001246',
    recordedBy: 'U-010',
    recordedByName: 'Nurse Mary Williams',
    date: '2024-11-10',
    time: '14:30:00',
    temperature: {
      value: 36.4,
      method: 'oral'
    },
    bloodPressure: {
      systolic: 115,
      diastolic: 74,
      position: 'sitting'
    },
    pulse: {
      rate: 70,
      rhythm: 'regular',
      strength: 'normal'
    },
    respiratoryRate: 14,
    oxygenSaturation: {
      value: 99,
      onRoomAir: true
    },
    weight: {
      value: 58.2,
      unit: 'kg'
    },
    height: {
      value: 162,
      unit: 'cm'
    },
    bmi: 22.2,
    createdAt: '2024-11-10T14:30:00Z'
  },
  // David Brown (P-001245) - Vital signs
  {
    id: 'VS-006',
    patientId: 'P-001245',
    recordedBy: 'U-010',
    recordedByName: 'Nurse Mary Williams',
    date: '2024-12-05',
    time: '16:30:00',
    temperature: {
      value: 36.6,
      method: 'oral'
    },
    bloodPressure: {
      systolic: 125,
      diastolic: 78,
      position: 'sitting'
    },
    pulse: {
      rate: 68,
      rhythm: 'regular',
      strength: 'normal'
    },
    respiratoryRate: 14,
    oxygenSaturation: {
      value: 99,
      onRoomAir: true
    },
    weight: {
      value: 78.0,
      unit: 'kg'
    },
    height: {
      value: 180,
      unit: 'cm'
    },
    bmi: 24.1,
    painLevel: 2,
    notes: 'Ankle examination - minimal pain on palpation',
    createdAt: '2024-12-05T16:30:00Z'
  },
  {
    id: 'VS-007',
    patientId: 'P-001245',
    recordedBy: 'U-010',
    recordedByName: 'Nurse Mary Williams',
    date: '2024-11-21',
    time: '10:15:00',
    temperature: {
      value: 36.7,
      method: 'oral'
    },
    bloodPressure: {
      systolic: 122,
      diastolic: 76,
      position: 'sitting'
    },
    pulse: {
      rate: 70,
      rhythm: 'regular',
      strength: 'normal'
    },
    respiratoryRate: 15,
    oxygenSaturation: {
      value: 99,
      onRoomAir: true
    },
    weight: {
      value: 77.8,
      unit: 'kg'
    },
    height: {
      value: 180,
      unit: 'cm'
    },
    bmi: 24.0,
    painLevel: 6,
    notes: 'Initial visit for ankle sprain - significant pain',
    createdAt: '2024-11-21T10:15:00Z'
  },
  // Sarah Davis (P-001244) - Diabetic patient with regular monitoring
  {
    id: 'VS-008',
    patientId: 'P-001244',
    recordedBy: 'U-010',
    recordedByName: 'Nurse Mary Williams',
    date: '2024-12-06',
    time: '08:45:00',
    temperature: {
      value: 36.5,
      method: 'oral'
    },
    bloodPressure: {
      systolic: 128,
      diastolic: 82,
      position: 'sitting'
    },
    pulse: {
      rate: 74,
      rhythm: 'regular',
      strength: 'normal'
    },
    respiratoryRate: 15,
    oxygenSaturation: {
      value: 98,
      onRoomAir: true
    },
    weight: {
      value: 72.5,
      unit: 'kg'
    },
    height: {
      value: 165,
      unit: 'cm'
    },
    bmi: 26.6,
    notes: 'Diabetes follow-up - blood glucose monitoring',
    createdAt: '2024-12-06T08:45:00Z'
  },
  {
    id: 'VS-009',
    patientId: 'P-001244',
    recordedBy: 'U-010',
    recordedByName: 'Nurse Mary Williams',
    date: '2024-11-06',
    time: '09:00:00',
    temperature: {
      value: 36.6,
      method: 'oral'
    },
    bloodPressure: {
      systolic: 132,
      diastolic: 84,
      position: 'sitting'
    },
    pulse: {
      rate: 76,
      rhythm: 'regular',
      strength: 'normal'
    },
    respiratoryRate: 16,
    oxygenSaturation: {
      value: 98,
      onRoomAir: true
    },
    weight: {
      value: 73.0,
      unit: 'kg'
    },
    height: {
      value: 165,
      unit: 'cm'
    },
    bmi: 26.8,
    createdAt: '2024-11-06T09:00:00Z'
  },
  {
    id: 'VS-010',
    patientId: 'P-001244',
    recordedBy: 'U-010',
    recordedByName: 'Nurse Mary Williams',
    date: '2024-10-06',
    time: '08:30:00',
    temperature: {
      value: 36.7,
      method: 'oral'
    },
    bloodPressure: {
      systolic: 135,
      diastolic: 86,
      position: 'sitting'
    },
    pulse: {
      rate: 78,
      rhythm: 'regular',
      strength: 'normal'
    },
    respiratoryRate: 16,
    oxygenSaturation: {
      value: 97,
      onRoomAir: true
    },
    weight: {
      value: 73.5,
      unit: 'kg'
    },
    height: {
      value: 165,
      unit: 'cm'
    },
    bmi: 27.0,
    createdAt: '2024-10-06T08:30:00Z'
  }
];
