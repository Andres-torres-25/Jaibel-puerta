
import React, { useState } from 'react';
import { useApp } from '../store/AppContext';
import { Calendar, Clock, Plus, Filter, CheckCircle2, XCircle, Clock4 } from 'lucide-react';
import { AppointmentStatus } from '../types';

const AppointmentsView: React.FC = () => {
  const { t, appointments, patients, doctors, updateAppointmentStatus } = useApp();
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const filteredAppointments = filterStatus === 'ALL' 
    ? appointments 
    : appointments.filter(a => a.status === filterStatus);

  const getStatusStyle = (status: AppointmentStatus) => {
    switch (status) {
      case AppointmentStatus.PENDING: return 'bg-orange-50 text-orange-600 border-orange-100';
      case AppointmentStatus.CONFIRMED: return 'bg-blue-50 text-blue-600 border-blue-100';
      case AppointmentStatus.CANCELLED: return 'bg-red-50 text-red-600 border-red-100';
      case AppointmentStatus.COMPLETED: return 'bg-green-50 text-green-600 border-green-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{t('appointments.title')}</h2>
          <p className="text-slate-500">Gestión de agenda y disponibilidad médica.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
          <Plus size={18} />
          <span>Agendar Cita</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {['ALL', 'PENDING', 'CONFIRMED', 'CANCELLED', 'COMPLETED'].map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
              filterStatus === s 
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-100' 
              : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {s === 'ALL' ? 'Todos' : t(`appointments.${s.toLowerCase()}`)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredAppointments.map((app) => {
          const patient = patients.find(p => p.id === app.patientId);
          const doctor = doctors.find(d => d.id === app.doctorId);
          const date = new Date(app.dateTime);
          
          return (
            <div key={app.id} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-xl flex flex-col items-center justify-center font-bold">
                  <span className="text-sm leading-none">{date.toLocaleDateString('es-ES', { month: 'short' }).toUpperCase()}</span>
                  <span className="text-xl leading-none">{date.getDate()}</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-lg leading-tight">{patient?.fullName}</h4>
                  <p className="text-sm text-slate-500 mb-2 flex items-center gap-1">
                    <Clock size={14} className="text-slate-400" />
                    {date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })} — {doctor?.fullName}
                  </p>
                  <p className="text-xs text-slate-400 italic">Motivo: {app.reason}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyle(app.status)}`}>
                  {t(`appointments.${app.status.toLowerCase()}`)}
                </span>
                
                <div className="flex items-center gap-2">
                  {app.status === AppointmentStatus.PENDING && (
                    <>
                      <button 
                        onClick={() => updateAppointmentStatus(app.id, AppointmentStatus.CONFIRMED)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors border border-green-100" title="Confirmar">
                        <CheckCircle2 size={18} />
                      </button>
                      <button 
                         onClick={() => updateAppointmentStatus(app.id, AppointmentStatus.CANCELLED)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-100" title="Cancelar">
                        <XCircle size={18} />
                      </button>
                    </>
                  )}
                  {app.status === AppointmentStatus.CONFIRMED && (
                    <button 
                       onClick={() => updateAppointmentStatus(app.id, AppointmentStatus.COMPLETED)}
                      className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors border border-indigo-100" title="Marcar como Completada">
                      <Clock4 size={18} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
        {filteredAppointments.length === 0 && (
          <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center text-slate-400">
            No hay citas agendadas con este estado.
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentsView;
