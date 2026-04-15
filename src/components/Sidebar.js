import React from 'react';      
import { LayoutDashboard, Database, FileText, Globe, AlertTriangle } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="h-screen w-72 bg-ganderia-verde-dark text-white fixed flex flex-col p-6 shadow-2xl">
      <div className="mb-12 border-b border-white/10 pb-6">
        <h1 className="text-xl font-bold tracking-tighter uppercase">GanderIA</h1>
        <p className="text-[10px] text-ganderia-verde-soft opacity-70">SISTEMA DE TRAZABILIDAD NACIONAL</p>
      </div>
      
      <nav className="flex-1 space-y-4">
        <NavItem icon={<LayoutDashboard size={20}/>} label="Panel de Control" active />
        <NavItem icon={<Database size={20}/>} label="Inventario Animal" />
        <NavItem icon={<FileText size={20}/>} label="Certificaciones" />
        <NavItem icon={<Globe size={20}/>} label="Exportación" />
        <NavItem icon={<AlertTriangle size={20}/>} label="Sanidad y Alertas" />
      </nav>

      <div className="mt-auto pt-6 border-t border-white/10 text-[10px] text-center opacity-50 uppercase tracking-widest">
        Institución Pecuaria 2026
      </div>
    </div>
  );
};

const NavItem = ({ icon, label, active }) => (
  <div className={`flex items-center gap-4 p-3 rounded-md cursor-pointer transition-all ${active ? 'bg-ganderia-verde-medium shadow-lg' : 'hover:bg-white/5 opacity-70 hover:opacity-100'}`}>
    {icon}
    <span className="text-sm font-semibold">{label}</span>
  </div>
);

export default Sidebar;