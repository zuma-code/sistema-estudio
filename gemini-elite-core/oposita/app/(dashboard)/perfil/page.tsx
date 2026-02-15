'use client';

import { User, Award, BookOpen, Clock, BarChart3, TrendingUp } from 'lucide-react';

// Mock de datos de perfil para el MVP
const profileData = {
  nombre: 'Usuario Demo',
  email: 'usuario@oposita.es',
  progresoGlobal: 18,
  temasCompletados: 0,
  testsRealizados: 5,
  puntuacionMedia: 72,
  tiempoEstudio: '12h 30min'
};

export default function PerfilPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-6 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="w-24 h-24 bg-accent/10 rounded-full flex items-center justify-center text-accent">
          <User size={48} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-primary">{profileData.nombre}</h1>
          <p className="text-gray-500">{profileData.email}</p>
          <div className="flex gap-2 mt-4">
            <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-full uppercase tracking-wider">
              Técnico de Hacienda
            </span>
            <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-bold rounded-full uppercase tracking-wider">
              Nivel Bronce
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={BarChart3} label="Progreso Global" value={`${profileData.progresoGlobal}%`} color="text-blue-600" />
        <StatCard icon={Award} label="Media Tests" value={`${profileData.puntuacionMedia}%`} color="text-green-600" />
        <StatCard icon={BookOpen} label="Tests Realizados" value={profileData.testsRealizados.toString()} color="text-purple-600" />
        <StatCard icon={Clock} label="Tiempo Total" value={profileData.tiempoEstudio} color="text-orange-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
            <TrendingUp className="text-accent" /> Actividad Reciente
          </h3>
          <div className="space-y-6">
            <ActivityItem 
              titulo="Test completado: Tema 1" 
              fecha="Hoy, 10:30" 
              resultado="85%" 
              puntos="+50 pts" 
            />
            <ActivityItem 
              titulo="Lectura BOE: Tema 2" 
              fecha="Ayer, 18:45" 
              resultado="Completado" 
              puntos="+20 pts" 
            />
            <ActivityItem 
              titulo="Vídeo visualizado: Tema 1" 
              fecha="Ayer, 17:20" 
              resultado="15:00 min" 
              puntos="+10 pts" 
            />
          </div>
        </div>

        <div className="bg-primary text-white p-8 rounded-2xl shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-2">Tu camino al éxito</h3>
            <p className="text-gray-400 text-sm">Sigue así, estás en el top 20% de aspirantes este mes.</p>
          </div>
          <div className="py-8">
            <div className="flex justify-between text-sm mb-2">
              <span>Próximo Objetivo: Plata</span>
              <span>180 / 1000 pts</span>
            </div>
            <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden">
              <div className="bg-accent h-full w-[18%]" />
            </div>
          </div>
          <button className="w-full bg-accent text-white py-3 rounded-xl font-bold hover:bg-opacity-90 transition-all">
            Ver Ranking Completo
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
      <div className={`${color} mb-4`}>
        <Icon size={24} />
      </div>
      <p className="text-sm text-gray-500 font-medium">{label}</p>
      <p className="text-2xl font-bold text-primary mt-1">{value}</p>
    </div>
  );
}

function ActivityItem({ titulo, fecha, resultado, puntos }: any) {
  return (
    <div className="flex justify-between items-center border-b border-gray-50 pb-4 last:border-0 last:pb-0">
      <div>
        <p className="font-bold text-gray-800 text-sm">{titulo}</p>
        <p className="text-xs text-gray-400">{fecha}</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-bold text-accent">{resultado}</p>
        <p className="text-[10px] text-green-600 font-medium">{puntos}</p>
      </div>
    </div>
  );
}
