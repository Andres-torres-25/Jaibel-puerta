
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Language, Patient, Doctor, EPS, Appointment, AppointmentStatus, Gender } from '../types';
import { translations } from '../translations';

interface AppContextType {
  user: User | null;
  language: Language;
  setLanguage: (lang: Language) => void;
  login: (u: string, p: string) => Promise<boolean>;
  logout: () => void;
  t: (key: string) => string;
  
  // Data State
  patients: Patient[];
  doctors: Doctor[];
  epsList: EPS[];
  appointments: Appointment[];
  
  // CRUD Helpers
  addPatient: (p: Omit<Patient, 'id' | 'registrationDate'>) => void;
  updatePatient: (p: Patient) => void;
  addAppointment: (a: Omit<Appointment, 'id'>) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<Language>('ES');
  
  // Mock Initial Data
  const [patients, setPatients] = useState<Patient[]>([
    { id: '1', fullName: 'Juan Pérez', gender: Gender.MALE, birthDate: '1985-05-20', epsId: 'eps1', registrationDate: '2023-01-10', phone: '3001234567', email: 'juan@mail.com' },
    { id: '2', fullName: 'María García', gender: Gender.FEMALE, birthDate: '1992-11-15', epsId: 'eps2', registrationDate: '2023-02-15', phone: '3109876543', email: 'maria@mail.com' }
  ]);

  const [doctors, setDoctors] = useState<Doctor[]>([
    { id: 'd1', fullName: 'Dr. Roberto Sánchez', specialty: 'Cardiología', startTime: '08:00', endTime: '16:00', phone: '555-0101', email: 'roberto@med.com' },
    { id: 'd2', fullName: 'Dra. Elena Martínez', specialty: 'Pediatría', startTime: '07:00', endTime: '15:00', phone: '555-0202', email: 'elena@med.com' }
  ]);

  const [epsList] = useState<EPS[]>([
    { id: 'eps1', name: 'Sura', code: 'EPS001' },
    { id: 'eps2', name: 'Sanitas', code: 'EPS002' },
    { id: 'eps3', name: 'Compensar', code: 'EPS003' }
  ]);

  const [appointments, setAppointments] = useState<Appointment[]>([
    { id: 'a1', patientId: '1', doctorId: 'd1', dateTime: '2024-06-15T09:00', reason: 'Control presión', status: AppointmentStatus.CONFIRMED }
  ]);

  // Translation helper
  const t = (path: string) => {
    const keys = path.split('.');
    let current: any = translations[language];
    for (const key of keys) {
      if (current[key]) current = current[key];
      else return path;
    }
    return current;
  };

  const login = async (u: string, p: string) => {
    // Simulate API call
    if (u === 'admin' && p === 'admin123') {
      setUser({
        id: 'u1',
        username: 'admin',
        email: 'admin@medigestion.com',
        fullName: 'Administrador Sistema',
        role: 'ADMIN',
        photoUrl: 'https://picsum.photos/seed/admin/200'
      });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const addPatient = (p: Omit<Patient, 'id' | 'registrationDate'>) => {
    const newPatient: Patient = {
      ...p,
      id: Math.random().toString(36).substr(2, 9),
      registrationDate: new Date().toISOString().split('T')[0]
    };
    setPatients(prev => [...prev, newPatient]);
  };

  const updatePatient = (updated: Patient) => {
    setPatients(prev => prev.map(p => p.id === updated.id ? updated : p));
  };

  const addAppointment = (a: Omit<Appointment, 'id'>) => {
    const newApp: Appointment = {
      ...a,
      id: Math.random().toString(36).substr(2, 9)
    };
    setAppointments(prev => [...prev, newApp]);
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  return (
    <AppContext.Provider value={{
      user, language, setLanguage, login, logout, t,
      patients, doctors, epsList, appointments,
      addPatient, updatePatient, addAppointment, updateAppointmentStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
