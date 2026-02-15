'use client';

import { BookOpen, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';

interface TemaCardProps {
  id: string;
  numero: number;
  titulo: string;
  subtitulo?: string;
  progreso: number;
  boe: boolean;
  videos: number;
}

export function TemaCard({ id, numero, titulo, subtitulo, progreso, boe, videos }: TemaCardProps) {
  return (
    <Link 
      href={`/tema/${id}`}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="bg-accent/10 p-2 rounded-lg text-accent font-bold text-sm">
          Tema {numero}
        </div>
        <div className="text-xs font-medium text-gray-400 flex items-center gap-1">
          <Clock size={14} />
          Actualizado hoy
        </div>
      </div>

      <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
        {titulo}
      </h3>
      <p className="text-sm text-gray-500 mt-1 mb-6">
        {subtitulo}
      </p>

      <div className="space-y-4">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600 font-medium">Progreso</span>
          <span className="text-primary font-bold">{progreso}%</span>
        </div>
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-accent h-full transition-all duration-1000" 
            style={{ width: `${progreso}%` }}
          />
        </div>

        <div className="flex items-center gap-4 pt-2">
          <div className={`flex items-center gap-1 text-xs ${boe ? 'text-green-600' : 'text-gray-400'}`}>
            <CheckCircle size={14} /> BOE
          </div>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <BookOpen size={14} /> {videos} Vídeos
          </div>
        </div>
      </div>
    </Link>
  );
}
