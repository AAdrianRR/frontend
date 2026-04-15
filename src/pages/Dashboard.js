import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  Database, FileText, Globe, TrendingUp, ShieldCheck, Activity 
} from 'lucide-react';

// Datos para las gráficas
const dataMensual = [
  { name: 'Ene', movilidad: 4200, export: 2400 },
  { name: 'Feb', movilidad: 3800, export: 1800 },
  { name: 'Mar', movilidad: 5100, export: 3200 },
  { name: 'Abr', movilidad: 4700, export: 2900 },
  { name: 'May', movilidad: 5900, export: 4100 },
];

const dataHato = [
  { month: '2021', total: 8500 },
  { month: '2022', total: 9200 },
  { month: '2023', total: 10800 },
  { month: '2024', total: 12450 },
];

const KPICard = ({ title, value, subtext, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10`}>
        <Icon size={20} className={color.replace('bg-', 'text-')} />
      </div>
      <span className="text-[10px] font-black text-green-600 bg-green-50 px-2 py-1 rounded-lg">+{subtext}</span>
    </div>
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</p>
    <h3 className="text-2xl font-black text-slate-800 mt-1">{value}</h3>
  </div>
);

const Dashboard = () => {
  return (
    <div className="animate-in fade-in duration-700">
      <header className="mb-10 flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-ganderia-verde-dark uppercase tracking-tight">Panel de Control Regional</h2>
          <p className="text-slate-500 font-medium text-sm mt-1">Sincronización de datos federales en tiempo real • Durango, MX.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-white px-5 py-3 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
              <Activity size={16} className="text-ganderia-verde-medium animate-pulse" />
              <span className="text-[10px] font-black text-slate-500 uppercase">Servidor: Operativo</span>
           </div>
        </div>
      </header>

      {/* MÉTRICAS CLAVE */}
      <div className="grid grid-cols-4 gap-6 mb-10">
        <KPICard title="Hato Registrado" value="12,450" subtext="2.4%" icon={Database} color="bg-ganderia-verde-dark" />
        <KPICard title="Certificados IA" value="842" subtext="12%" icon={FileText} color="bg-blue-600" />
        <KPICard title="Exportación" value="3,120" subtext="5.1%" icon={Globe} color="bg-ganderia-verde-medium" />
        <KPICard title="Predios Libres" value="98.2%" subtext="0.5%" icon={ShieldCheck} color="bg-green-500" />
      </div>

      <div className="grid grid-cols-3 gap-8">
        {/* GRÁFICA DE BARRAS: MOVILIDAD VS EXPORTACIÓN */}
        <div className="col-span-2 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-10">
             <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
               <TrendingUp size={14} className="text-ganderia-verde-medium" /> Flujo Operativo Mensual (REEMO-IA)
             </h4>
             <div className="flex gap-4 text-[10px] font-bold uppercase">
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 bg-ganderia-verde-dark rounded-full"></div> Movilidad</div>
                <div className="flex items-center gap-1.5"><div className="w-2 h-2 bg-ganderia-verde-soft rounded-full"></div> Exportación</div>
             </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dataMensual} barGap={8}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold', fill: '#94a3b8'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold', fill: '#94a3b8'}} />
                <Tooltip cursor={{fill: '#f8faf9'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="movilidad" fill="#1B4332" radius={[4, 4, 0, 0]} barSize={35} />
                <Bar dataKey="export" fill="#B7E4C7" radius={[4, 4, 0, 0]} barSize={35} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* GRÁFICA DE ÁREA: CRECIMIENTO HISTÓRICO */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col">
          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-10">Crecimiento de Hato</h4>
          <div className="h-60 w-full mt-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataHato}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2D6A4F" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2D6A4F" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold', fill: '#94a3b8'}} />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none'}} />
                <Area type="monotone" dataKey="total" stroke="#1B4332" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-6 pt-6 border-t border-slate-50">
             <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic">
               * El incremento del 15% anual se debe a la automatización de registros vía REEMO-IA.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;