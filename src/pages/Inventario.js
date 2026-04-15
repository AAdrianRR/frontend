import React, { useState } from 'react';
import InventarioExcel from '../components/InventarioExcel';
import { Search, Filter, MoreVertical } from 'lucide-react';

const Inventario = () => {
  // Datos iniciales de prueba
  const [animales, setAnimales] = useState([
    { id: "MX-001", raza: "Angus", edad: "24 meses", estatus: "Certificado", upp: "Rancho El Mirador" },
    { id: "MX-002", raza: "Hereford", edad: "18 meses", estatus: "En Observación", upp: "Rancho El Mirador" },
  ]);

  // Esta función recibe los datos del componente Excel
  const manejarDatosImportados = (nuevosDatos) => {
    setAnimales(nuevosDatos);
  };

  return (
    <div className="animate-fadeIn">
      <header className="mb-10 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-ganderia-verde-dark uppercase tracking-tight">Inventario Animal</h2>
          <p className="text-slate-500 font-medium text-sm mt-1">Gestión masiva y control de existencias por UPP.</p>
        </div>
        
        {/* Aquí están tus botones de Excel */}
        <InventarioExcel datosActuales={animales} onDataImported={manejarDatosImportados} />
      </header>

      {/* BARRA DE HERRAMIENTAS */}
      <div className="bg-white p-4 rounded-t-xl border border-slate-100 flex justify-between items-center">
        <div className="relative w-1/3">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar por arete, raza o UPP..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-ganderia-verde-medium"
          />
        </div>
        <button className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-ganderia-verde-dark">
          <Filter size={16} /> FILTRAR LISTADO
        </button>
      </div>

      {/* TABLA DE DATOS */}
      <div className="bg-white rounded-b-xl border border-t-0 border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <th className="p-4">ID Arete</th>
              <th className="p-4">Raza</th>
              <th className="p-4">Edad / Etapa</th>
              <th className="p-4">Ubicación (UPP)</th>
              <th className="p-4">Estatus Sanitario</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {animales.map((animal, index) => (
              <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-4 text-xs font-bold text-ganderia-verde-dark">{animal.id || animal.areteId}</td>
                <td className="p-4 text-xs text-slate-600 font-medium">{animal.raza}</td>
                <td className="p-4 text-xs text-slate-600">{animal.edad}</td>
                <td className="p-4 text-xs text-slate-600">{animal.upp}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                    animal.estatus === 'Certificado' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {animal.estatus}
                  </span>
                </td>
                <td className="p-4 text-slate-400 cursor-pointer">
                  <MoreVertical size={16} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {animales.length === 0 && (
          <div className="p-20 text-center">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">No hay datos en el inventario. Importe un archivo Excel para comenzar.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inventario;