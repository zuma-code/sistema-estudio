'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookOpen, Video, FileText, MessageSquare, User, LayoutDashboard, LogOut } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const menuItems = [
  { name: 'Mis Temas', icon: LayoutDashboard, href: '/temas' },
  { name: 'Mi Perfil', icon: User, href: '/perfil' },
];

// Mock de temas para el MVP (esto vendría de Supabase)
const temasMock = [
  { id: '1', numero: 1, titulo: 'La Deuda Tributaria', progreso: 45 },
  { id: '2', numero: 2, titulo: 'Obligaciones Tributarias', progreso: 10 },
  { id: '3', numero: 3, titulo: 'El Hecho Imponible', progreso: 0 },
];

export function Sidebar() {
  const pathname = usePathname();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = '/login';
  };

  return (
    <aside className="w-64 bg-primary text-white flex flex-col h-screen sticky top-0">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-2xl font-bold tracking-wider text-accent">OposIA</h1>
        <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Técnico de Hacienda</p>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-8">
        <div>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4 px-2">Menú Principal</h2>
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                    pathname === item.href ? 'bg-accent text-white' : 'hover:bg-white/10 text-gray-300'
                  }`}
                >
                  <item.icon size={20} />
                  <span>{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4 px-2">Temario</h2>
          <ul className="space-y-4">
            {temasMock.map((tema) => (
              <li key={tema.id}>
                <Link
                  href={`/tema/${tema.id}`}
                  className={`block px-3 py-2 rounded-lg transition-all ${
                    pathname?.includes(`/tema/${tema.id}`) 
                      ? 'border-l-4 border-accent bg-white/5' 
                      : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-accent">Tema {tema.numero}</span>
                    <span className="text-[10px] text-gray-400">{tema.progreso}%</span>
                  </div>
                  <p className="text-sm truncate text-gray-100">{tema.titulo}</p>
                  <div className="w-full bg-white/10 h-1 mt-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-accent h-full transition-all duration-500" 
                      style={{ width: `${tema.progreso}%` }}
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="bg-white/5 rounded-xl p-4 mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-400">Progreso Global</span>
            <span className="text-xs font-bold text-accent">18%</span>
          </div>
          <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
            <div className="bg-accent h-full w-[18%]" />
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
}
