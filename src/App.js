import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Zap, 
  Database, 
  ClipboardCheck, 
  FileText, 
  AlertTriangle, 
  ChevronRight, 
  Settings, 
  LogOut, 
  Activity,
  ShieldCheck,
  Globe
} from 'lucide-react';

// IMPORTACIÓN DE PÁGINAS
import ProspectosIA from './pages/ProspectosIA';
import VerificacionFisica from './pages/VerificacionFisica';
import Inventario from './pages/Inventario';
import Certificaciones from './pages/Certificaciones';
import NuevoCertificado from './pages/NuevoCertificado';
import AlertasSanitarias from './pages/AlertasSanitarias'; // <-- Nueva Página
import Exportacion from './pages/Exportacion';
import Dashboard from './pages/Dashboard';

function App() {
  // Iniciamos la vista en 'prospectos' para mostrar la automatización de entrada
  const [vistaActual, setVistaActual] = useState('prospectos');

  return (
    <div className="flex bg-ganderia-fondo min-h-screen font-sans text-slate-900">
      
      {/* --- SIDEBAR REEMO-IA (Verde Institucional Original) --- */}
      <aside className="h-screen w-72 bg-ganderia-verde-dark text-white fixed flex flex-col p-6 shadow-2xl z-20">
        <div className="mb-10 border-b border-white/10 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-black text-white shadow-lg">
              <ShieldCheck size={20} fill="white" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter uppercase leading-none">GANADER <span className="text-blue-400">IA</span></h1>
              <p className="text-[8px] text-ganderia-verde-soft opacity-60 font-black tracking-[0.2em] mt-1.5 uppercase">Ventanilla Piloto</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 space-y-2">
          {/* SECCIÓN IA */}
          <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] ml-3 mb-2 font-mono">Procesamiento</p>
          
          <button 
            onClick={() => setVistaActual('prospectos')}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all ${vistaActual === 'prospectos' ? 'bg-blue-600 text-white shadow-lg' : 'text-white/60 hover:bg-white/5'}`}
          >
            <div className="flex items-center gap-4"><Zap size={20}/><span className="text-sm font-bold">Bandeja IA</span></div>
            {vistaActual === 'prospectos' && <ChevronRight size={14}/>}
          </button>

          <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] ml-3 mt-6 mb-2 font-mono">Gestión Ganadera</p>

          <button 
            onClick={() => setVistaActual('dashboard')}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all ${vistaActual === 'dashboard' ? 'bg-ganderia-verde-medium text-white shadow-lg' : 'text-white/60 hover:bg-white/5'}`}
          >
            <div className="flex items-center gap-4"><LayoutDashboard size={20}/><span className="text-sm font-bold">Panel de Control</span></div>
            {vistaActual === 'dashboard' && <ChevronRight size={14}/>}
          </button>

          <button 
            onClick={() => setVistaActual('verificacion')}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all ${vistaActual === 'verificacion' ? 'bg-ganderia-verde-medium text-white shadow-lg' : 'text-white/60 hover:bg-white/5'}`}
          >
            <div className="flex items-center gap-4"><ClipboardCheck size={20}/><span className="text-sm font-bold">Verificación</span></div>
            {vistaActual === 'verificacion' && <ChevronRight size={14}/>}
          </button>
          
          <button 
            onClick={() => setVistaActual('inventario')}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all ${vistaActual === 'inventario' ? 'bg-ganderia-verde-medium text-white shadow-lg' : 'text-white/60 hover:bg-white/5'}`}
          >
            <div className="flex items-center gap-4"><Database size={20}/><span className="text-sm font-bold">Inventario UPP</span></div>
            {vistaActual === 'inventario' && <ChevronRight size={14}/>}
          </button>

          <button 
            onClick={() => setVistaActual('certificaciones')}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all ${vistaActual === 'certificaciones' || vistaActual === 'nuevo-certificado' ? 'bg-ganderia-verde-medium text-white shadow-lg' : 'text-white/60 hover:bg-white/5'}`}
          >
            <div className="flex items-center gap-4"><FileText size={20}/><span className="text-sm font-bold">Certificados</span></div>
            {(vistaActual === 'certificaciones' || vistaActual === 'nuevo-certificado') && <ChevronRight size={14}/>}
          </button>

          <p className="text-[9px] font-black text-white/30 uppercase tracking-[0.3em] ml-3 mt-6 mb-2 font-mono">Seguridad</p>

          <button 
            onClick={() => setVistaActual('alertas')}
            className={`w-full flex items-center justify-between p-3.5 rounded-xl transition-all ${vistaActual === 'alertas' ? 'bg-red-600 text-white shadow-lg' : 'text-white/60 hover:bg-white/5'}`}
          >
            <div className="flex items-center gap-4"><AlertTriangle size={20}/><span className="text-sm font-bold">Alertas Sanitarias</span></div>
            {vistaActual === 'alertas' && <ChevronRight size={14}/>}
          </button>
        </nav>

        {/* PERFIL USUARIO */}
        <div className="mt-auto bg-white/5 p-4 rounded-2xl border border-white/5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-blue-500 border-2 border-white/20 flex items-center justify-center font-bold text-xs uppercase text-white shadow-md">AP</div>
            <div>
              <p className="text-[10px] font-black text-white uppercase leading-none">Adrian Proy</p>
              <p className="text-[9px] text-blue-200 font-bold uppercase italic mt-1 leading-none tracking-tight">Admin Durango</p>
            </div>
          </div>
          <div className="flex justify-between border-t border-white/10 pt-3 mt-3">
            <Settings size={14} className="text-white/40 cursor-pointer hover:text-white" />
            <LogOut size={14} className="text-white/40 cursor-pointer hover:text-red-400" />
          </div>
        </div>
      </aside>

      {/* --- ÁREA DE CONTENIDO --- */}
      <main className="ml-72 flex-1 p-12 overflow-y-auto min-h-screen">
        
        {/* SEMÁFORO SANITARIO GLOBAL */}
        <div className="max-w-6xl mx-auto mb-6">
           <div className="bg-green-50 border border-green-200 p-3 rounded-xl flex items-center gap-4 shadow-sm">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping"></div>
              <p className="text-[10px] font-bold text-green-700 uppercase tracking-widest italic font-mono">
                 Red Nacional de Inteligencia Sanitaria: Conectada • Zona Piloto: Durango • Estatus: Zona Libre
              </p>
           </div>
        </div>

        {/* RENDERIZADO DE VISTAS */}
        <div className="max-w-6xl mx-auto">
          {vistaActual === 'prospectos' && <ProspectosIA setVista={setVistaActual} />}
          {vistaActual === 'dashboard' && <Dashboard />}
          {vistaActual === 'inventario' && <Inventario />}
          {vistaActual === 'verificacion' && <VerificacionFisica setVista={setVistaActual} />}
          {vistaActual === 'certificaciones' && <Certificaciones setVista={setVistaActual} />}
          {vistaActual === 'nuevo-certificado' && <NuevoCertificado setVista={setVistaActual} />}
          {vistaActual === 'alertas' && <AlertasSanitarias />}
          {vistaActual === 'exportacion' && <Exportacion />}
        </div>

      </main>
    </div>
  );
}

export default App;