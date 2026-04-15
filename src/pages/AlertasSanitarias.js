import React, { useState } from 'react';
import { 
  AlertTriangle, ShieldAlert, Map, Plus, Lock, Unlock, 
  Search, CheckCircle, X, Home, shadow 
} from 'lucide-react';

const AlertasSanitarias = () => {
  const [showModal, setShowModal] = useState(false);
  const [alertas, setAlertas] = useState([
    { id: 1, municipio: "Rodeo", enfermedad: "Garrapata Boophilus", fecha: "12/04/2026", estatus: "Cuarentena", hato: "Rancho El Aguaje", upp: "10-022-01" },
    { id: 2, municipio: "Guadalupe Victoria", enfermedad: "Tuberculosis Bovina", fecha: "05/04/2026", estatus: "Control", hato: "Predio San José", upp: "10-015-05" }
  ]);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700 relative">
      
      {/* HEADER */}
      <header className="mb-10 flex justify-between items-center border-b border-slate-100 pb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-800 uppercase tracking-tight">Gestión de Alertas Sanitarias</h2>
          <p className="text-slate-500 font-medium text-sm mt-1">Control de cuarentenas y bloqueos automáticos de exportación.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="flex items-center gap-3 bg-red-600 text-white px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg hover:bg-red-700 transition-all active:scale-95"
        >
          <Plus size={18} /> Declarar Nueva Alerta
        </button>
      </header>

      {/* --- TABLA DE ALERTAS --- */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
        <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center text-slate-800">
           <h4 className="text-xs font-black uppercase tracking-widest italic">Zonas Bajo Restricción Sanitaria</h4>
           <div className="flex gap-2">
              <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter border border-red-200">Activas: {alertas.length}</span>
           </div>
        </div>
        <div className="divide-y divide-slate-100">
          {alertas.map((alerta) => (
            <div key={alerta.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-all group">
              <div className="flex items-center gap-6">
                <div className="p-4 rounded-2xl bg-red-50 text-red-600 border border-red-100">
                  <ShieldAlert size={24} />
                </div>
                <div>
                  <h5 className="text-sm font-black uppercase text-slate-800">{alerta.hato}</h5>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5 tracking-widest uppercase">UPP: {alerta.upp} • {alerta.municipio}, Durango</p>
                </div>
              </div>
              <div className="flex items-center gap-8 text-slate-800">
                <div className="text-right">
                   <p className="text-[9px] font-black text-red-400 uppercase mb-1">Motivo / Patología</p>
                   <p className="text-xs font-black text-slate-700">{alerta.enfermedad}</p>
                </div>
                <button className="p-3 bg-white text-slate-300 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all border border-slate-100">
                  <Unlock size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- MODAL DE CREACIÓN (Overlay) --- */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setShowModal(false)}></div>
          
          <div className="bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300">
            {/* Header Modal */}
            <div className="bg-red-600 p-8 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black uppercase tracking-tighter flex items-center gap-2">
                  <AlertTriangle size={20} /> Registrar Restricción
                </h3>
                <p className="text-[10px] font-bold text-red-100 uppercase mt-1 tracking-widest">Protocolo de Emergencia Zoosanitaria</p>
              </div>
              <button onClick={() => setShowModal(false)} className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition-all">
                <X size={20} />
              </button>
            </div>

            {/* Formulario Modal */}
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block tracking-widest">Número de UPP (Identificador Único)</label>
                  <div className="relative">
                    <input type="text" placeholder="Ej. 10-022-01-002" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-100" />
                    <button className="absolute right-3 top-2.5 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                      <Search size={16} />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block tracking-widest text-slate-800">Rancho / Predio</label>
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-3">
                    <Home size={16} className="text-slate-400" />
                    <span className="text-xs font-bold text-slate-600 italic">Autocargado...</span>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block tracking-widest">Localidad</label>
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center gap-3">
                    <Map size={16} className="text-slate-400" />
                    <span className="text-xs font-bold text-slate-600 italic tracking-widest">Canatlán, Dgo.</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase mb-2 block tracking-widest">Causa del Bloqueo Sanitario</label>
                <input type="text" placeholder="Describa la patología o motivo legal" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-black focus:outline-none focus:border-red-500" />
              </div>

              <div className="bg-red-50 p-5 rounded-2xl border border-red-100 flex gap-4">
                <ShieldAlert size={20} className="text-red-600 shrink-0" />
                <p className="text-[10px] font-bold text-red-700 leading-relaxed uppercase">
                  Al confirmar, esta UPP quedará <span className="underline">bloqueada inmediatamente</span> en el sistema nacional. Ningún certificado podrá ser emitido para este predio.
                </p>
              </div>

              <button 
                onClick={() => setShowModal(false)}
                className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-lg hover:bg-red-600 transition-all"
              >
                Confirmar Bloqueo de UPP
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AlertasSanitarias;