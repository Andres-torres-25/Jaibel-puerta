
export enum AppointmentStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED'
}

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER'
}

export interface User {
  id: string;
  username: string;
  email: string;
  fullName: string;
  photoUrl?: string;
  role: 'ADMIN' | 'DOCTOR' | 'RECEPTIONIST';
}

export interface EPS {
  id: string;
  name: string;
  code: string;
}

export interface Patient {
  id: string;
  fullName: string;
  gender: Gender;
  birthDate: string;
  epsId: string;
  registrationDate: string;
  phone: string;
  email: string;
}

export interface Doctor {
  id: string;
  fullName: string;
  specialty: string;
  startTime: string;
  endTime: string;
  phone: string;
  email: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  dateTime: string;
  reason: string;
  status: AppointmentStatus;
}

export type Language = 'ES' | 'EN';

export interface TranslationSchema {
  dashboard: string;
  patients: string;
  doctors: string;
  appointments: string;
  eps: string;
  reports: string;
  logout: string;
  search: string;
  add: string;
  edit: string;
  delete: string;
  save: string;
  cancel: string;
  status: string;
  welcome: string;
  pending: string;
  confirmed: string;
  cancelled: string;
  completed: string;
}
