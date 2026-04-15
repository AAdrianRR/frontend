import React from 'react';
import * as XLSX from 'xlsx';
import { Download, Upload } from 'lucide-react';

const InventarioExcel = ({ datosActuales, onDataImported }) => {

  // FUNCIÓN PARA EXPORTAR (De la App a Excel)
  const exportarAExcel = () => {
    const hoja = XLSX.utils.json_to_sheet(datosActuales);
    const libro = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(libro, hoja, "Inventario_GanderIA");
    
    // Generar archivo y descargar
    XLSX.writeFile(libro, "Reporte_Trazabilidad_GanderIA.xlsx");
  };

  // FUNCIÓN PARA IMPORTAR (De Excel a la App)
  const importarDesdeExcel = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (evt) => {
      const bstr = evt.target.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const nombreHoja = wb.SheetNames[0];
      const hoja = wb.Sheets[nombreHoja];
      const datosLogrados = XLSX.utils.sheet_to_json(hoja);
      
      console.log("Datos importados:", datosLogrados);
      onDataImported(datosLogrados); // Enviamos los datos al componente padre
    };

    reader.readAsBinaryString(file);
  };

  return (
    <div className="flex gap-4">
      {/* Botón de Importar */}
      <label className="flex items-center gap-2 bg-white border border-ganderia-verde-soft text-ganderia-verde-dark px-4 py-2 rounded-lg text-xs font-bold cursor-pointer hover:bg-ganderia-verde-soft transition shadow-sm">
        <Upload size={16} />
        IMPORTAR EXCEL
        <input type="file" className="hidden" accept=".xlsx, .xls" onChange={importarDesdeExcel} />
      </label>

      {/* Botón de Exportar */}
      <button 
        onClick={exportarAExcel}
        className="flex items-center gap-2 bg-ganderia-verde-dark text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-ganderia-verde-medium transition shadow-sm"
      >
        <Download size={16} />
        DESCARGAR REPORTE
      </button>
    </div>
  );
};

export default InventarioExcel;