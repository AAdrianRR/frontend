import React, { useState } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  Zap, 
  Search, 
  Eye,
  ArrowRight,
  Database,
  CheckCircle2
} from 'lucide-react';

const ProspectosIA = ({ setVista }) => {
  // Simulación de prospectos analizados por la IA del REEMO
  const [prospectos] = useState([
    { 
      id: "PR-992", 
      productor: "Gonzalo Espinoza", 
      upp: "10-001-022-001", 
      documentos: ["Factura", "Dictamen TB", "SINIIGA"], 
      analisisIA: 98, 
      estatus: "APTO",
      municipio: "Canatlán"
    },
    { 
      id: "PR-995", 
      productor: "María de Jesús Soto", 
      upp: "10-005-010-003", 
      documentos: ["Factura", "Prueba Br"], 
      analisisIA: 94, 
      estatus: "APTO",
      municipio: "Santiago Papasquiaro"
    },
    { 
      id: "PR-998", 
      productor: "Rancho El Porvenir", 
      upp: "10-012-005-001", 
      documentos: ["Dictamen TB"], 
      analisisIA: 45, 
      estatus: "OBSERVACIÓN",
      municipio: "Durango"
    }
  ]);

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-700">
      {/* HEADER - Limpio de Morado */}
      <header className="mb-10 flex justify-between items-end">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-ganderia-verde-soft/30 text-ganderia-verde-dark text-[9px] font-black px-2.5 py-1 rounded-md uppercase tracking-widest flex items-center gap-1.5 border border-ganderia-verde-soft/50">
              <Zap size={10} className="fill-ganderia-verde-medium text-ganderia-verde-medium" /> Motor IA REEMO Activo
            </span>
          </div>
          <h2 className="text-3xl font-black text-ganderia-verde-dark uppercase tracking-tight">Validación de Prospectos</h2>
          <p className="text-slate-500 font-medium text-sm mt-1">Análisis automatizado de documentación para movilización nacional.</p>
        </div>
        
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm text-right">
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Optimización de Proceso</p>
           <p className="text-xl font-black text-ganderia-verde-medium italic">~ 4.5 Horas Hoy</p>
        </div>
      </header>

      {/* FILTROS - Acento en Verde */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 mb-8 flex items-center justify-between shadow-sm">
        <div className="relative w-1/3">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
          <input type="text" placeholder="Buscar por Folio o UPP..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-ganderia-verde-medium" />
        </div>
        <div className="flex gap-4">
          <span className="text-[10px] font-black text-green-700 bg-green-50 px-3 py-1.5 rounded-lg border border-green-100 uppercase italic">Aptos: 2</span>
          <span className="text-[10px] font-black text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100 uppercase italic">Revisión: 1</span>
        </div>
      </div>

      {/* LISTADO DE PROSPECTOS */}
      <div className="grid gap-4 mb-10">
        {prospectos.map((p) => (
          <div key={p.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl hover:shadow-2xl hover:border-ganderia-verde-soft transition-all group relative overflow-hidden">
            <div className="flex items-center justify-between relative z-10">
              
              <div className="flex items-center gap-6">
                {/* Score con colores institucionales */}
                <div className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center border-2 ${
                  p.analisisIA > 80 ? 'border-ganderia-verde-medium bg-green-50 text-ganderia-verde-dark' : 'border-amber-400 bg-amber-50 text-amber-600'
                }`}>
                  <span className="text-lg font-black leading-none">{p.analisisIA}%</span>
                  <span className="text-[8px] font-black uppercase tracking-tighter mt-1 italic">Score IA</span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{p.id} • {p.municipio}</p>
                    {p.estatus === 'APTO' && <CheckCircle2 size={14} className="text-ganderia-verde-medium" />}
                  </div>
                  <h4 className="text-lg font-black text-slate-800 uppercase tracking-tight leading-none mb-2">{p.productor}</h4>
                  <div className="flex gap-2">
                    {p.documentos.map(doc => (
                      <span key={doc} className="bg-slate-50 text-slate-500 text-[9px] font-bold px-2 py-0.5 rounded flex items-center gap-1 italic border border-slate-100">
                        <FileText size={10} /> {doc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-right mr-4">
                  <p className="text-[9px] font-black text-slate-300 uppercase mb-1 tracking-widest">Dictamen</p>
                  <p className={`text-xs font-black uppercase tracking-widest ${p.estatus === 'APTO' ? 'text-ganderia-verde-medium' : 'text-amber-600'}`}>
                    {p.estatus}
                  </p>
                </div>
                
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                  <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-ganderia-verde-dark transition-all border border-slate-100"><Eye size={18} /></button>
                  <button 
                    onClick={() => setVista('verificacion')} 
                    className="p-3 bg-ganderia-verde-dark text-white rounded-xl hover:bg-ganderia-verde-medium transition-all shadow-md flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"
                  >
                    Validar <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* --- BANNER DE TRAZABILIDAD CORREGIDO (Verde Institucional) --- */}
      <div className="p-8 bg-ganderia-verde-dark rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl border border-white/5">
         <div className="relative z-10 flex items-center gap-8">
            <div className="bg-white/10 p-5 rounded-3xl border border-white/10 backdrop-blur-sm">
                <Database className="text-ganderia-verde-soft" size={32} />
            </div>
            <div className="max-w-2xl">
              <h5 className="text-base font-black uppercase tracking-[0.2em] text-ganderia-verde-soft mb-2 italic">
                Trazabilidad Histórica de Movilización
              </h5>
              <p className="text-xs text-white/70 leading-relaxed font-medium">
                Al confirmar un prospecto como <span className="text-white font-bold underline decoration-ganderia-verde-soft underline-offset-4 tracking-widest uppercase">Apto</span>, el motor REEMO-IA actualiza los registros históricos en la cadena de bloques, vinculando el origen y destino automáticamente para garantizar la sanidad nacional.
              </p>
            </div>
         </div>
         
         {/* Decoración visual técnica en verde */}
         <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-ganderia-verde-medium/20 to-transparent skew-x-12 translate-x-20"></div>
         <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default ProspectosIA;