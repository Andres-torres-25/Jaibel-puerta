
import { Language } from './types';

export const translations: Record<Language, any> = {
  ES: {
    sidebar: {
      dashboard: "Panel Principal",
      patients: "Pacientes",
      doctors: "Doctores",
      appointments: "Citas Médicas",
      eps: "Entidades EPS",
      reports: "Reportes",
      settings: "Configuración",
      logout: "Cerrar Sesión"
    },
    common: {
      search: "Buscar...",
      add: "Agregar Nuevo",
      edit: "Editar",
      delete: "Eliminar",
      save: "Guardar",
      cancel: "Cancelar",
      actions: "Acciones",
      loading: "Cargando...",
      error: "Ha ocurrido un error",
      noData: "No hay datos disponibles"
    },
    auth: {
      loginTitle: "MediGestion Pro",
      loginSubtitle: "Inicie sesión para acceder al sistema",
      username: "Usuario",
      password: "Contraseña",
      loginBtn: "Entrar",
      forgotPassword: "¿Olvidó su contraseña?",
      recoverBtn: "Recuperar",
      backToLogin: "Volver al inicio"
    },
    patients: {
      title: "Gestión de Pacientes",
      fullName: "Nombre Completo",
      gender: "Género",
      birthDate: "Fecha Nacimiento",
      eps: "EPS Asociada",
      regDate: "Fecha Registro",
      phone: "Teléfono",
      email: "Correo Electrónico"
    },
    appointments: {
      title: "Agenda de Citas",
      doctor: "Doctor",
      patient: "Paciente",
      dateTime: "Fecha y Hora",
      reason: "Motivo",
      status: "Estado",
      pending: "Pendiente",
      confirmed: "Confirmada",
      cancelled: "Cancelada",
      completed: "Completada"
    }
  },
  EN: {
    sidebar: {
      dashboard: "Dashboard",
      patients: "Patients",
      doctors: "Doctors",
      appointments: "Appointments",
      eps: "EPS Entities",
      reports: "Reports",
      settings: "Settings",
      logout: "Log Out"
    },
    common: {
      search: "Search...",
      add: "Add New",
      edit: "Edit",
      delete: "Delete",
      save: "Save",
      cancel: "Cancel",
      actions: "Actions",
      loading: "Loading...",
      error: "An error occurred",
      noData: "No data available"
    },
    auth: {
      loginTitle: "MediGestion Pro",
      loginSubtitle: "Sign in to access the system",
      username: "Username",
      password: "Password",
      loginBtn: "Login",
      forgotPassword: "Forgot your password?",
      recoverBtn: "Recover",
      backToLogin: "Back to login"
    },
    patients: {
      title: "Patient Management",
      fullName: "Full Name",
      gender: "Gender",
      birthDate: "Birth Date",
      eps: "Associated EPS",
      regDate: "Registration Date",
      phone: "Phone",
      email: "Email"
    },
    appointments: {
      title: "Appointment Schedule",
      doctor: "Doctor",
      patient: "Patient",
      dateTime: "Date & Time",
      reason: "Reason",
      status: "Status",
      pending: "Pending",
      confirmed: "Confirmed",
      cancelled: "Cancelled",
      completed: "Completed"
    }
  }
};
