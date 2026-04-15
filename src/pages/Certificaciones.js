import React from 'react';
import { 
  FileCheck, 
  FileWarning, 
  Clock, 
  Download, 
  Eye, 
  ShieldCheck,
  Search,
  Plus
} from 'lucide-react';

const Certificaciones = ({ setVista }) => {
  // Datos simulados de expedientes reales
  const documentos = [
    { id: "CERT-2026-001", tipo: "Certificado Zoosanitario", fecha: "10/04/2026", vencimiento: "10/10/2026", estatus: "Vigente", productor: "Rancho El Mirador" },
    { id: "GUIA-2026-088", tipo: "Guía de Tránsito", fecha: "08/04/2026", vencimiento: "15/04/2026", estatus: "Próximo a Vencer", productor: "La Esperanza" },
    { id: "VAC-2026-102", tipo: "Cartilla de Vacunación", fecha: "01/03/2026", vencimiento: "01/03/2027", estatus: "Vigente", productor: "San José" },
  ];

  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
      {/* HEADER */}
      <header className="mb-10 flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-black text-ganderia-verde-dark uppercase tracking-tight">Centro de Certificación</h2>
          <p className="text-slate-500 font-medium text-sm mt-1">Validación de documentos oficiales y cumplimiento normativo.</p>
        </div>
        <button 
          onClick={() => setVista('nuevo-certificado')}
          className="flex items-center gap-2 bg-ganderia-verde-dark text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-ganderia-verde-medium transition-all shadow-lg"
        >
          <Plus size={18} /> Nuevo Trámite
        </button>
      </header>

      {/* TARJETAS DE ESTADO RAPIDO */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-5 shadow-sm">
          <div className="bg-green-100 text-green-600 p-3 rounded-xl"><ShieldCheck size={24}/></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Documentos Válidos</p>
            <p className="text-2xl font-black text-slate-800">142</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-5 shadow-sm">
          <div className="bg-amber-100 text-amber-600 p-3 rounded-xl"><Clock size={24}/></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">En Revisión</p>
            <p className="text-2xl font-black text-slate-800">12</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center gap-5 shadow-sm">
          <div className="bg-red-100 text-red-600 p-3 rounded-xl"><FileWarning size={24}/></div>
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Vencidos</p>
            <p className="text-2xl font-black text-slate-800">3</p>
          </div>
        </div>
      </div>

      {/* LISTADO DE CERTIFICADOS */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
          <h3 className="text-xs font-black text-ganderia-verde-dark uppercase tracking-[0.2em]">Expedientes Digitales</h3>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-slate-300" size={14} />
            <input 
              type="text" 
              placeholder="Buscar folio o productor..." 
              className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-[10px] font-bold focus:outline-none focus:border-ganderia-verde-medium w-64" 
            />
          </div>
        </div>

        <div className="divide-y divide-slate-50">
          {documentos.map((doc, index) => (
            <div key={index} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-6">
                <div className={`p-4 rounded-2xl transition-all ${
                  doc.estatus === 'Vigente' 
                  ? 'bg-ganderia-verde-soft/40 text-ganderia-verde-dark' 
                  : 'bg-amber-50 text-amber-600'
                }`}>
                  <FileCheck size={24} />
                </div>
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter mb-1">{doc.id}</p>
                  <h4 className="text-sm font-bold text-slate-800">{doc.tipo}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">{doc.productor}</p>
                </div>
              </div>

              <div className="text-right flex items-center gap-12">
                <div className="hidden md:block">
                  <p className="text-[9px] font-black text-slate-300 uppercase mb-1">Vencimiento</p>
                  <p className={`text-xs font-bold ${doc.estatus === 'Vigente' ? 'text-slate-600' : 'text-amber-600'}`}>
                    {doc.vencimiento}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button title="Visualizar" className="p-2.5 text-slate-300 hover:text-ganderia-verde-dark hover:bg-white rounded-lg transition-all shadow-sm">
                    <Eye size={18}/>
                  </button>
                  <button title="Descargar PDF" className="p-2.5 text-slate-300 hover:text-ganderia-verde-dark hover:bg-white rounded-lg transition-all shadow-sm">
                    <Download size={18}/>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BANNER DE ACCION INFERIOR */}
      <div className="mt-8 bg-ganderia-verde-dark p-8 rounded-3xl text-white flex justify-between items-center shadow-lg relative overflow-hidden group">
        <div className="relative z-10">
          <h3 className="text-xl font-black uppercase tracking-tight">Solicitud de Movilización</h3>
          <p className="text-ganderia-verde-soft text-xs font-medium mt-1 opacity-80">
            Inicie el proceso de validación sanitaria para lotes de exportación.
          </p>
        </div>
        <button 
          onClick={() => setVista('nuevo-certificado')}
          className="relative z-10 bg-white text-ganderia-verde-dark px-10 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl active:scale-95"
        >
          Generar Nuevo Documento
        </button>
        
        {/* Decoración de fondo */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-700"></div>
        <div className="absolute top-0 left-1/4 w-20 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"></div>
      </div>
    </div>
  );
};

export default Certificaciones;