import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  CheckCircle2, 
  Camera, 
  Info, 
  ArrowRight,
  FileBadge
} from 'lucide-react';

const VerificacionFisica = ({ setVista }) => {
  // Estado para controlar qué checks se han marcado
  const [checks, setChecks] = useState({
    siniiga: false,
    fierro: false,
    salud: false,
    credencial: false
  });

  // Verificar si todos están marcados
  const todoValidado = Object.values(checks).every(val => val === true);

  const manejarCheck = (id) => {
    setChecks({ ...checks, [id]: !checks[id] });
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
      <header className="mb-12 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-ganderia-verde-dark uppercase tracking-tight">Inspección Sanitaria</h2>
          <p className="text-slate-500 font-medium text-sm mt-1">Validando movilidad interna para habilitar exportación.</p>
        </div>
        
        {/* BOTÓN DINÁMICO: Solo aparece si todo está OK */}
        {todoValidado ? (
          <button 
            onClick={() => setVista('nuevo-certificado')}
            className="flex items-center gap-3 bg-blue-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-blue-700 animate-bounce transition-all"
          >
            <FileBadge size={20} /> Generar Certificado de Exportación <ArrowRight size={18} />
          </button>
        ) : (
          <div className="bg-slate-100 text-slate-400 px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-slate-200">
            Esperando validación médica...
          </div>
        )}
      </header>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 space-y-6">
          {/* INFO DEL LOTE PROCEDENTE DEL PRIMER CERTIFICADO */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4 bg-ganderia-verde-soft/20 text-ganderia-verde-dark text-[9px] font-black uppercase rounded-bl-xl">
               Movilidad Interna: CERT-DGO-112
             </div>
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
               <Info size={14} /> Datos de Origen (Cargados automáticamente)
             </h3>
             <div className="grid grid-cols-2 gap-4 text-sm font-bold text-slate-700">
               <p>Productor: <span className="text-slate-400">AGUILAR GALINDO HORACIO</span></p>
               <p>Especie: <span className="text-slate-400">Bovino (Pie de Cría)</span></p>
               <p>Cant. Aretes: <span className="text-slate-400">55 Unidades</span></p>
               <p>Origen: <span className="text-slate-400">Canatlán, Durango</span></p>
             </div>
          </div>

          {/* CHECKLIST DE VALIDACIÓN */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
            <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xs font-black text-ganderia-verde-dark uppercase tracking-widest">Protocolo de Exportación</h3>
              <span className="text-[10px] font-black text-blue-500 uppercase">{Object.values(checks).filter(v => v).length} / 4 Completado</span>
            </div>
            <div className="divide-y divide-slate-50">
              {[
                { id: 'siniiga', label: "Verificación de Aretes SINIIGA vs Lista de Embarque" },
                { id: 'fierro', label: "Inspección de Fierro de Herrar y Señal de Sangre" },
                { id: 'salud', label: "Dictamen Clínico (Ausencia de Garrapata/Enfermedades)" },
                { id: 'credencial', label: "Validación de Credencial de Exportador Vigente" }
              ].map((item) => (
                <div key={item.id} className="p-6 flex items-center justify-between group hover:bg-slate-50 transition-all">
                  <span className={`text-sm font-bold ${checks[item.id] ? 'text-slate-400 line-through' : 'text-slate-600'}`}>
                    {item.label}
                  </span>
                  <button 
                    onClick={() => manejarCheck(item.id)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                      checks[item.id] ? 'bg-ganderia-verde-medium text-white shadow-lg' : 'bg-slate-100 text-slate-300'
                    }`}
                  >
                    <CheckCircle2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* EVIDENCIA */}
        <div className="space-y-6">
          <div className="bg-ganderia-verde-dark p-8 rounded-3xl text-white shadow-2xl">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 opacity-60">Evidencia Fotográfica</h4>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="aspect-square bg-white/10 rounded-xl border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all cursor-pointer">
                <Camera size={24} className="opacity-40" />
              </div>
              <div className="aspect-square bg-white/10 rounded-xl border border-white/10 flex items-center justify-center hover:bg-white/20 transition-all cursor-pointer">
                <Camera size={24} className="opacity-40" />
              </div>
            </div>
            <p className="text-[9px] font-medium opacity-50 italic text-center">Requerido: Foto de arete y foto de fierro</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerificacionFisica;