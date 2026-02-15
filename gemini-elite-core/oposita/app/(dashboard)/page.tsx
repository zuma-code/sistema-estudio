'use client';

import { BookOpen, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';

// Mock de temas para el MVP
const temasMock = [
  { id: '1', numero: 1, titulo: 'La Deuda Tributaria', subtitulo: 'Concepto y composición', progreso: 45, boe: true, videos: 2, tests: 1 },
  { id: '2', numero: 2, titulo: 'Obligaciones Tributarias', subtitulo: 'Sujetos y objeto', progreso: 10, boe: true, videos: 3, tests: 0 },
  { id: '3', numero: 3, titulo: 'El Hecho Imponible', subtitulo: 'Devengo y exenciones', progreso: 0, boe: false, videos: 1, tests: 0 },
];

export default function TemasPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-primary">Panel de Control</h1>
        <p className="text-gray-500 mt-2">Bienvenido de nuevo. Continúa tu preparación para Técnico de Hacienda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {temasMock.map((tema) => (
          <Link 
            key={tema.id} 
            href={`/tema/${tema.id}`}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="bg-accent/10 p-2 rounded-lg text-accent font-bold text-sm">
                Tema {tema.numero}
              </div>
              <div className="text-xs font-medium text-gray-400 flex items-center gap-1">
                <Clock size={14} />
                Actualizado hoy
              </div>
            </div>

            <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
              {tema.titulo}
            </h3>
            <p className="text-sm text-gray-500 mt-1 mb-6">
              {tema.subtitulo}
            </p>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600 font-medium">Progreso</span>
                <span className="text-primary font-bold">{tema.progreso}%</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-accent h-full transition-all duration-1000" 
                  style={{ width: `${tema.progreso}%` }}
                />
              </div>

              <div className="flex items-center gap-4 pt-2">
                <div className={`flex items-center gap-1 text-xs ${tema.boe ? 'text-green-600' : 'text-gray-400'}`}>
                  <CheckCircle size={14} /> BOE
                </div>
                <div className="flex items-center gap-1 text-xs text-gray-600">
                  <BookOpen size={14} /> {tema.videos} Vídeos
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
