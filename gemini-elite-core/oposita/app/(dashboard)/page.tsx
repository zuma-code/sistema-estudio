'use client';

import { TemaCard } from '@/components/TemaCard';

// Mock de temas para el MVP
const temasMock = [
  { id: '1', numero: 1, titulo: 'La Deuda Tributaria', subtitulo: 'Concepto y composición', progreso: 45, boe: true, videos: 2 },
  { id: '2', numero: 2, titulo: 'Obligaciones Tributarias', subtitulo: 'Sujetos y objeto', progreso: 10, boe: true, videos: 3 },
  { id: '3', numero: 3, titulo: 'El Hecho Imponible', subtitulo: 'Devengo y exenciones', progreso: 0, boe: false, videos: 1 },
];

export default function TemasPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold text-primary">Panel de Control</h1>
        <p className="text-gray-500 mt-2">Bienvenido de nuevo. Continúa tu preparación para Técnico de Hacienda.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {temasMock.map((tema) => (
          <TemaCard 
            key={tema.id} 
            {...tema} 
          />
        ))}
      </div>
    </div>
  );
}
