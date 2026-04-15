import React from 'react';
import { Truck, MapPin, Anchor, Plane, CheckCircle2 } from 'lucide-react';

const Exportacion = () => {
  const rutas = [
    { id: "EXP-882", destino: "Laredo, Texas (USA)", estatus: "En Tránsito", progreso: 65, origen: "Durango, MX" },
    { id: "EXP-901", destino: "Hamburgo, DE (GER)", estatus: "Puerto de Salida", progreso: 30, origen: "Veracruz, MX" },
    { id: "EXP-772", destino: "Tokio, JP (JPN)", estatus: "Entregado", progreso: 100, origen: "Sonora, MX" },
  ];

  return (
    <div className="animate-in fade-in zoom-in-95 duration-500">
      <header className="mb-10">
        <h2 className="text-3xl font-black text-ganderia-verde-dark uppercase tracking-tight">Logística de Exportación</h2>
        <p className="text-slate-500 font-medium text-sm mt-1">Seguimiento global de lotes certificados y rutas comerciales.</p>
      </header>

      <div className="grid grid-cols-3 gap-8">
        {/* COLUMNA DE RUTAS ACTIVAS */}
        <div className="col-span-2 space-y-6">
          {rutas.map((ruta, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl relative overflow-hidden">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-ganderia-verde-soft/30 text-ganderia-verde-dark rounded-2xl">
                    {ruta.destino.includes('USA') ? <Truck size={24}/> : <Anchor size={24}/>}
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{ruta.id}</p>
                    <h3 className="text-lg font-black text-slate-800">{ruta.destino}</h3>
                  </div>
                </div>
                <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                  ruta.progreso === 100 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700 animate-pulse'
                }`}>
                  {ruta.estatus}
                </span>
              </div>

              {/* LÍNEA DE PROGRESO VISUAL */}
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between text-xs font-bold">
                  <span className="text-slate-400 flex items-center gap-1"><MapPin size={12}/> {ruta.origen}</span>
                  <span className="text-ganderia-verde-dark">{ruta.progreso}%</span>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-slate-100">
                  <div style={{ width: `${ruta.progreso}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-ganderia-verde-medium transition-all duration-1000"></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* RESUMEN DE PUERTOS Y ADUANAS */}
        <div className="space-y-6">
          <div className="bg-ganderia-verde-dark p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-6 opacity-60">Puntos de Control</h4>
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <div>
                  <p className="text-[10px] font-bold text-ganderia-verde-soft uppercase">Aduana Laredo</p>
                  <p className="text-xs font-medium">Operación Normal</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <div>
                  <p className="text-[10px] font-bold text-ganderia-verde-soft uppercase">Puerto Veracruz</p>
                  <p className="text-xs font-medium">Operación Normal</p>
                </div>
              </div>
              <div className="flex items-center gap-4 opacity-50">
                <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                <div>
                  <p className="text-[10px] font-bold text-ganderia-verde-soft uppercase">Frontera Nogales</p>
                  <p className="text-xs font-medium">Mantenimiento de sistema</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-5 -top-5 opacity-10">
              <Plane size={150} />
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
             <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Requisitos de Destino (USA)</h4>
             <ul className="space-y-3">
               <li className="flex items-center gap-2 text-xs font-bold text-slate-600">
                 <CheckCircle2 size={14} className="text-ganderia-verde-medium"/> Norma USDA-APHIS
               </li>
               <li className="flex items-center gap-2 text-xs font-bold text-slate-600">
                 <CheckCircle2 size={14} className="text-ganderia-verde-medium"/> Prueba Tuberculosis
               </li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exportacion;