
import React from 'react';
import { useApp } from '../store/AppContext';
import { 
  LayoutDashboard, 
  Users, 
  UserRound, 
  CalendarDays, 
  Building2, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const { t, logout, user } = useApp();

  const menuItems = [
    { id: 'dashboard', label: t('sidebar.dashboard'), icon: <LayoutDashboard size={20} /> },
    { id: 'patients', label: t('sidebar.patients'), icon: <Users size={20} /> },
    { id: 'doctors', label: t('sidebar.doctors'), icon: <UserRound size={20} /> },
    { id: 'appointments', label: t('sidebar.appointments'), icon: <CalendarDays size={20} /> },
    { id: 'eps', label: t('sidebar.eps'), icon: <Building2 size={20} /> },
    { id: 'reports', label: t('sidebar.reports'), icon: <BarChart3 size={20} /> },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 h-screen flex flex-col sticky top-0">
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-100">
            M
          </div>
          <div>
            <h1 className="font-bold text-slate-800 tracking-tight leading-none">MediGestion</h1>
            <span className="text-[10px] text-indigo-600 font-semibold tracking-widest uppercase">PRO v2.5</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
              currentView === item.id 
                ? 'bg-indigo-50 text-indigo-700 font-medium' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`${currentView === item.id ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                {item.icon}
              </span>
              <span className="text-sm">{item.label}</span>
            </div>
            {currentView === item.id && <ChevronRight size={14} className="text-indigo-400" />}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100 bg-slate-50/50">
        <div className="flex items-center gap-3 mb-4 px-2">
          <img src={user?.photoUrl} alt="Avatar" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
          <div className="overflow-hidden">
            <p className="text-sm font-semibold text-slate-800 truncate">{user?.fullName}</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut size={18} />
          <span>{t('sidebar.logout')}</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
