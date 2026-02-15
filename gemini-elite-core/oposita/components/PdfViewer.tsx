'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface PdfViewerProps {
  url: string;
  temaId: string;
}

export function PdfViewer({ url, temaId }: PdfViewerProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Timer de 30 segundos para marcar como visto
    const timer = setTimeout(async () => {
      console.log('[PdfViewer] Marcando BOE como visto...');
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase
          .from('progreso_usuario')
          .upsert({ 
            user_id: user.id, 
            tema_id: temaId, 
            boe_visto: true 
          });
      }
    }, 30000);

    return () => clearTimeout(timer);
  }, [temaId]);

  return (
    <div className="flex flex-col h-[700px] bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-boe p-4 text-white flex justify-between items-center">
        <h3 className="font-bold">Visor Oficial BOE</h3>
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs bg-white/20 hover:bg-white/30 px-3 py-1 rounded-lg transition-colors"
        >
          Abrir en nueva pestaña
        </a>
      </div>
      <div className="flex-1 relative bg-gray-100">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
          </div>
        )}
        <iframe
          src={`${url}#toolbar=0`}
          className="w-full h-full"
          onLoad={() => setLoading(false)}
        />
      </div>
    </div>
  );
}
