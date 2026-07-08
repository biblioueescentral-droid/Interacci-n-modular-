import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Library, CalendarDays, BookOpen, Monitor, ShieldCheck, Clock, ExternalLink } from 'lucide-react';

const MODULES = [
  {
    id: 'dashboard',
    title: 'Panel de Control',
    icon: Library,
    url: null,
    color: 'from-blue-600 to-indigo-700',
    desc: 'Vista general del sistema de biblioteca',
  },
  {
    id: 'citas',
    title: 'Generador de Citas',
    icon: BookOpen,
    url: 'http://localhost:5173/',
    color: 'from-emerald-500 to-teal-600',
    desc: 'Herramienta de normalización bibliográfica',
  },
  {
    id: 'reservas',
    title: 'Reservas de Salas',
    icon: CalendarDays,
    url: 'http://localhost:5174/',
    color: 'from-orange-500 to-amber-600',
    desc: 'Gestión de espacios y salas de estudio',
  },
  {
    id: 'kiosco',
    title: 'Kiosco de Registro',
    icon: Monitor,
    url: 'http://localhost:5175/kiosk',
    color: 'from-purple-600 to-pink-600',
    desc: 'Acceso y validación de estudiantes',
  }
];

export default function App() {
  const [activeModule, setActiveModule] = useState(MODULES[0]);

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden font-sans text-slate-800">
      
      {/* ── SIDEBAR ── */}
      <aside className="w-72 bg-slate-900 text-slate-300 flex flex-col shadow-2xl z-20">
        
        {/* Header Institucional */}
        <div className="p-6 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center border-2 border-slate-700 shadow-inner">
              <span className="text-xl font-black text-slate-900 font-serif">U</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-white tracking-wide">Portal Biblioteca</h1>
              <p className="text-xs text-amber-500/90 font-medium">UEES El Salvador</p>
            </div>
          </div>
        </div>

        {/* Navegación Modular */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Sistemas Integrados</p>
          
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            const isActive = activeModule.id === mod.id;
            
            return (
              <button
                key={mod.id}
                onClick={() => setActiveModule(mod)}
                className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 text-sm font-medium
                  ${isActive 
                    ? 'bg-blue-600/10 text-blue-400 shadow-[inset_4px_0_0_0_#3b82f6]' 
                    : 'hover:bg-slate-800/50 hover:text-slate-100'}`}
              >
                <Icon size={18} className={isActive ? 'text-blue-400' : 'text-slate-500'} />
                {mod.title}
              </button>
            );
          })}
        </nav>

        {/* Footer Sidebar */}
        <div className="p-5 border-t border-slate-800 text-xs text-slate-500 flex items-center gap-2">
          <ShieldCheck size={14} className="text-emerald-500" />
          Sistemas Seguros · 2026
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main className="flex-1 flex flex-col relative h-full">
        
        {/* Topbar decorativo */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center px-8 justify-between shadow-sm z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-gradient-to-br ${activeModule.color} text-white shadow-sm`}>
              <activeModule.icon size={16} />
            </div>
            <h2 className="font-semibold text-slate-700 text-lg">{activeModule.title}</h2>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
            <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
              <Clock size={14} />
              {new Date().toLocaleDateString('es-SV', { weekday: 'long', day: 'numeric', month: 'long' })}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 bg-slate-50 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 w-full h-full"
            >
              {activeModule.id === 'dashboard' ? (
                <DashboardView />
              ) : (
                <div className="w-full h-full relative">
                   <div className="absolute top-0 left-0 w-full p-2 bg-amber-50 border-b border-amber-200 flex items-center justify-center gap-2 text-xs font-medium text-amber-700 z-10">
                     <span>¿Problemas visualizando el módulo?</span>
                     <a href={activeModule.url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-blue-600 hover:underline">
                        Abrir en nueva pestaña <ExternalLink size={12}/>
                     </a>
                   </div>
                   <iframe 
                    src={activeModule.url} 
                    className="w-full h-full border-none pt-8"
                    title={activeModule.title}
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

    </div>
  );
}

function DashboardView() {
  return (
    <div className="p-10 max-w-5xl mx-auto h-full overflow-y-auto">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-3">
          Bienvenido al Portal Integrado
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          Selecciona un módulo en el menú lateral para gestionar las operaciones de la biblioteca desde una única interfaz unificada.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MODULES.slice(1).map((mod, i) => (
          <motion.div 
            key={mod.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${mod.color} opacity-5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150`}></div>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${mod.color} flex items-center justify-center text-white shadow-lg mb-5`}>
              <mod.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{mod.title}</h3>
            <p className="text-slate-500 text-sm mb-6">{mod.desc}</p>
            
          </motion.div>
        ))}
      </div>
    </div>
  );
}
