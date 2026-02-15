'use client';

import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { Send, Bot, User, Loader2 } from 'lucide-react';

interface Mensaje {
  rol: 'user' | 'model';
  contenido: string;
}

interface IaChatProps {
  temaId: string;
}

export function IaChat({ temaId }: IaChatProps) {
  const [mensajes, setMensajes] = useState<Mensaje[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [mensajes]);

  const handleEnviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const nuevoMensaje: Mensaje = { rol: 'user', contenido: input };
    setMensajes([...mensajes, nuevoMensaje]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mensaje: input,
          temaId,
          historial: mensajes
        }),
      });

      const data = await response.json();
      if (data.respuesta) {
        setMensajes(prev => [...prev, { rol: 'model', contenido: data.respuesta }]);
      }
    } catch (error) {
      console.error('Error en el chat:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[700px] bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-ia p-4 text-white flex items-center gap-2">
        <Bot size={20} />
        <h3 className="font-bold">Asistente de Estudio IA</h3>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50/50">
        {mensajes.length === 0 && (
          <div className="text-center py-12">
            <Bot size={48} className="mx-auto text-ia/20 mb-4" />
            <p className="text-gray-400 text-sm">Pregúntame cualquier duda sobre el tema.<br/>Cito artículos reales del BOE.</p>
          </div>
        )}
        
        {mensajes.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.rol === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
              m.rol === 'user' ? 'bg-primary text-white' : 'bg-ia text-white'
            }`}>
              {m.rol === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`max-w-[80%] p-4 rounded-2xl shadow-sm ${
              m.rol === 'user' 
                ? 'bg-primary text-white rounded-tr-none' 
                : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
            }`}>
              <div className={`prose prose-sm max-w-none ${m.rol === 'user' ? 'prose-invert' : 'prose-slate'}`}>
                <ReactMarkdown>{m.contenido}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-ia text-white flex items-center justify-center animate-pulse">
              <Bot size={16} />
            </div>
            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm flex items-center gap-2">
              <Loader2 size={16} className="animate-spin text-ia" />
              <span className="text-sm text-gray-400 italic">Consultando normativa...</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleEnviar} className="p-4 bg-white border-t border-gray-100 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe tu duda aquí..."
          className="flex-1 bg-gray-50 border-none rounded-xl px-4 py-2 focus:ring-2 focus:ring-ia/50 text-gray-900"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-ia text-white p-2 rounded-xl hover:bg-opacity-90 transition-colors disabled:opacity-50"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
