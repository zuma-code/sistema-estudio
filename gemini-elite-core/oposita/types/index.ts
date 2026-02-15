export interface Oposicion {
  id: string;
  slug: string;
  nombre: string;
  descripcion?: string;
  activa: boolean;
  created_at: string;
}

export interface Tema {
  id: string;
  oposicion_id: string;
  numero: number;
  titulo: string;
  subtitulo?: string;
  boe_url?: string;
  boe_referencia?: string;
  ia_resumen?: string;
  created_at: string;
}

export interface Video {
  id: string;
  tema_id: string;
  titulo: string;
  drive_id: string;
  duracion?: string;
  orden: number;
  created_at: string;
}

export interface Test {
  id: string;
  tema_id: string;
  titulo: string;
  created_at: string;
}

export interface Pregunta {
  id: string;
  test_id: string;
  enunciado: string;
  opciones: OpcionPregunta[];
  respuesta_correcta: string;
  explicacion?: string;
  orden: number;
}

export interface OpcionPregunta {
  id: string;
  texto: string;
}

export interface ProgresoUsuario {
  id: string;
  user_id: string;
  tema_id: string;
  boe_visto: boolean;
  videos_vistos: number;
  tests_completados: number;
  ultima_puntuacion: number;
  porcentaje_total: number;
  updated_at: string;
}

export interface MensajeIA {
  id: string;
  user_id: string;
  tema_id: string;
  rol: 'user' | 'model';
  contenido: string;
  created_at: string;
}
