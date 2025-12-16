
import React, { useState } from 'react';
import { AppProvider, useApp } from './store/AppContext';
import Sidebar from './components/Sidebar';
import LoginView from './views/LoginView';
import DashboardView from './views/DashboardView';
import PatientsView from './views/PatientsView';
import AppointmentsView from './views/AppointmentsView';
import { Globe, Bell, Search } from 'lucide-react';

const AppContent: React.FC = () => {
  const { user, language, setLanguage, t } = useApp();
  const [currentView, setView] = useState('dashboard');

  if (!user) {
    return <LoginView />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardView />;
      case 'patients': return <PatientsView />;
      case 'appointments': return <AppointmentsView />;
      default: return (
        <div className="flex flex-col items-center justify-center h-64 text-slate-400">
          <Search size={48} className="mb-4 opacity-20" />
          <p className="text-lg">Esta sección aún está en desarrollo para la versión .NET</p>
        </div>
      );
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar currentView={currentView} setView={setView} />
      
      <main className="flex-1 overflow-x-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm shadow-slate-100">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="text-xs uppercase font-bold tracking-widest">{t('sidebar.' + currentView)}</span>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center bg-slate-100 rounded-full p-1">
              <button 
                onClick={() => setLanguage('ES')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${language === 'ES' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
              >ES</button>
              <button 
                onClick={() => setLanguage('EN')}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${language === 'EN' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
              >EN</button>
            </div>
            
            <button className="text-slate-400 hover:text-indigo-600 transition-colors relative">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full text-[8px] flex items-center justify-center text-white font-bold">3</span>
            </button>

            <div className="h-6 w-px bg-slate-200"></div>

            <div className="flex items-center gap-2">
              <Globe size={18} className="text-slate-400" />
              <span className="text-xs font-semibold text-slate-600">Sucursal Norte</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
