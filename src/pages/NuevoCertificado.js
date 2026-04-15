import React, { useState, useRef } from 'react';
import { QrCode, ArrowLeft, Download, Send } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import logoGanadera from '../imagenes/ganadera.png';


const NuevoCertificado = ({ setVista }) => {
  const certificadoRef = useRef(); // Referencia para la descarga
  const [datos, setDatos] = useState({
    folio: `CERT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    solicitante: '',
    uppOrigen: '',
    municipio: 'Durango, Dgo.',
    destino: '',
    cantidad: '',
    especie: 'Bovino',
    motivo: 'Exportación'
  });

  const manejarCambio = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  // --- FUNCIÓN MÁGICA PARA DESCARGAR PDF ---
  const descargarPDF = () => {
    const input = certificadoRef.current;
    html2canvas(input, { scale: 2, useCORS: true }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const width = pdf.internal.pageSize.getWidth();
      const height = (canvas.height * width) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, width, height);
      pdf.save(`Certificado_${datos.folio}.pdf`);
    });
  };

  return (
    <div className="animate-in fade-in duration-500">
      <header className="mb-10 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button onClick={() => setVista('certificaciones')} className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 text-slate-400">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-3xl font-black text-ganderia-verde-dark uppercase tracking-tight">Generador de Certificado</h2>
            <p className="text-slate-500 font-medium text-sm mt-1">Llene los datos y descargue el documento oficial.</p>
          </div>
        </div>
        
        {/* BOTÓN DE DESCARGA REAL */}
        <button 
          onClick={descargarPDF}
          className="flex items-center gap-3 bg-blue-600 text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-[0.2em] shadow-lg hover:bg-blue-700 transition-all"
        >
          <Download size={18} /> Descargar PDF Oficial
        </button>
      </header>

      <div className="grid grid-cols-2 gap-10 items-start">
        {/* FORMULARIO (Se mantiene igual) */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-6">
          <input type="text" name="solicitante" placeholder="Nombre completo del productor" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm" onChange={manejarCambio} />
          <div className="grid grid-cols-2 gap-4">
            <input type="text" name="uppOrigen" placeholder="Clave UPP" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm" onChange={manejarCambio} />
            <input type="text" name="municipio" placeholder="Municipio" value={datos.municipio} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm" onChange={manejarCambio} />
          </div>
          <input type="text" name="destino" placeholder="Destino (Ej. Laredo, Texas)" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm" onChange={manejarCambio} />
          <div className="grid grid-cols-2 gap-4">
            <input type="number" name="cantidad" placeholder="Cantidad de cabezas" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm" onChange={manejarCambio} />
            <select name="especie" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl text-sm bg-white" onChange={manejarCambio}>
              <option>Bovino</option><option>Equino</option><option>Porcino</option>
            </select>
          </div>
        </div>

        {/* VISTA PREVIA DEL PAPEL (Con imagen de fondo) */}
        <div className="sticky top-10">
          <div 
            ref={certificadoRef}
            className="bg-white p-12 rounded-sm shadow-2xl border border-slate-200 aspect-[1/1.41] relative overflow-hidden text-slate-800 font-serif mx-auto max-w-md"
            style={{ width: '450px' }}
          >
            
            {/* AQUÍ ESTÁ LA IMAGEN DE FONDO (MARCA DE AGUA) */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
              <img 
                src={logoGanadera} // <--- Reemplaza con tu logo
                alt="marca de agua"
                className="w-80 h-80 object-contain grayscale"
              />
            </div>

            {/* Encabezado */}
            <div className="text-center border-b-2 border-slate-900 pb-4 mb-6 relative z-10">
              <h1 className="text-lg font-bold uppercase">SADER - SENASICA</h1>
              <p className="text-[7px] font-medium tracking-[0.3em] uppercase">Gobierno de los Estados Unidos Mexicanos</p>
            </div>

            <div className="flex justify-between items-start mb-8 text-[9px] relative z-10">
              <div><p className="text-slate-400 font-bold">FOLIO:</p><p className="font-black text-slate-900">{datos.folio}</p></div>
              <div className="text-right"><p className="text-slate-400 font-bold">FECHA:</p><p className="font-black text-slate-900">{new Date().toLocaleDateString()}</p></div>
            </div>

            <div className="space-y-6 text-[11px] leading-relaxed relative z-10">
              <p>Se certifica que el productor <span className="font-bold underline">{datos.solicitante || '________________'}</span> con UPP <span className="font-bold underline">{datos.uppOrigen || '________'}</span> moviliza:</p>
              <div className="bg-slate-50 p-4 border border-slate-100 rounded">
                <p>Especie: <strong>{datos.especie}</strong></p>
                <p>Cantidad: <strong>{datos.cantidad || '0'} cabezas</strong></p>
                <p>Destino: <strong>{datos.destino || '---'}</strong></p>
              </div>
            </div>

            {/* QR y Firmas */}
            <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end relative z-10">
              <div className="text-center w-32 border-t border-slate-300 pt-2">
                <p className="text-[7px] font-bold uppercase">Sello Digital SAT</p>
                <p className="text-[6px] font-mono break-all">A1-GANDERIA-2026-B99</p>
              </div>
              <div className="p-2 border border-slate-100 rounded bg-white">
                <QrCode size={45} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NuevoCertificado;