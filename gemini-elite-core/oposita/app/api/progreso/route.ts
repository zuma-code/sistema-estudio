import { supabase } from '@/lib/supabase';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'No autorizado' }, { status: 401 });

    const { temaId, boe_visto, videos_vistos, ultima_puntuacion, tests_completados } = await req.json();

    // 1. Obtener datos actuales y del tema para los pesos
    const { data: tema } = await supabase
      .from('temas')
      .select('id')
      .eq('id', temaId)
      .single();

    // En un MVP real, contaríamos vídeos totales y tests totales del tema.
    // Para simplificar el cálculo de pesos del spec:
    const totalVideos = 3; // Hardcoded para MVP

    const boeScore   = boe_visto ? 20 : 0;
    const videoScore = Math.min(30, ((videos_vistos || 0) / totalVideos) * 30);
    const testScore  = Math.min(40, (((ultima_puntuacion || 0) / 100) * 40));
    const iaScore    = (tests_completados > 0 || boe_visto) ? 10 : 0; // Engagement bonus

    const porcentajeTotal = Math.round(boeScore + videoScore + testScore + iaScore);

    const { data, error } = await supabase
      .from('progreso_usuario')
      .upsert({
        user_id: user.id,
        tema_id: temaId,
        boe_visto,
        videos_vistos,
        ultima_puntuacion,
        tests_completados,
        porcentaje_total: porcentajeTotal,
        updated_at: new Date().toISOString()
      })
      .select();

    if (error) throw error;

    return NextResponse.json({ success: true, porcentajeTotal, data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
