import { geminiModel } from '@/lib/gemini';
import { supabase }    from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

    const { mensaje, temaId, historial } = await req.json();

    // Obtener contexto del tema
    const { data: tema } = await supabase
      .from('temas')
      .select('titulo, subtitulo, boe_referencia, ia_resumen')
      .eq('id', temaId)
      .single();

    if (!tema) return NextResponse.json({ error: 'Tema no encontrado' }, { status: 404 });

    const systemContext = `Eres un asistente especializado en derecho tributario y preparación de oposiciones en España (Técnico de Hacienda). 
    Tema actual: ${tema.titulo} — ${tema.subtitulo}. 
    Normativa de referencia: ${tema.boe_referencia}. 
    Resumen clave del tema: ${tema.ia_resumen || 'No hay resumen disponible'}.
    
    INSTRUCCIONES:
    1. Responde en español con precisión académica pero clara.
    2. Cita siempre que sea posible artículos concretos de la LGT o la ley correspondiente.
    3. Usa Markdown para estructurar la respuesta (negritas, listas, tablas si es necesario).
    4. Si el usuario pregunta algo fuera del temario tributario, redirígelo amablemente al estudio.`;

    const chat = geminiModel.startChat({
      history: [
        { role: 'user',  parts: [{ text: systemContext }] },
        { role: 'model', parts: [{ text: 'Entendido. Soy tu experto en derecho tributario para este tema. ¿En qué puedo ayudarte hoy?' }] },
        ...historial.map((m: any) => ({ 
          role: m.rol === 'user' ? 'user' : 'model', 
          parts: [{ text: m.contenido }] 
        }))
      ]
    });

    const result = await chat.sendMessage(mensaje);
    const respuesta = result.response.text();

    // Guardar en Supabase para historial persistente
    await supabase.from('conversaciones_ia').insert([
      { user_id: user.id, tema_id: temaId, rol: 'user',  contenido: mensaje },
      { user_id: user.id, tema_id: temaId, rol: 'model', contenido: respuesta }
    ]);

    return NextResponse.json({ respuesta });
  } catch (error: any) {
    console.error('Error API IA:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
