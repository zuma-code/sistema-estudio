-- OposIA MVP - Supabase Schema Migration

-- 1. Oposiciones
CREATE TABLE oposiciones (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        TEXT UNIQUE NOT NULL,
  nombre      TEXT NOT NULL,
  descripcion TEXT,
  activa      BOOLEAN DEFAULT true,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- 2. Temas
CREATE TABLE temas (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  oposicion_id    UUID REFERENCES oposiciones(id) ON DELETE CASCADE,
  numero          INTEGER NOT NULL,
  titulo          TEXT NOT NULL,
  subtitulo       TEXT,
  boe_url         TEXT,        -- URL del PDF en Supabase Storage
  boe_referencia  TEXT,        -- ej: 'BOE núm. 288, de 18/12/2003'
  ia_resumen      TEXT,        -- Resumen cacheado generado por Gemini
  created_at      TIMESTAMPTZ DEFAULT now()
);

-- 3. Videos
CREATE TABLE videos (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tema_id    UUID REFERENCES temas(id) ON DELETE CASCADE,
  titulo     TEXT NOT NULL,
  drive_id   TEXT NOT NULL,   -- File ID de Google Drive
  duracion   TEXT,
  orden      INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Tests
CREATE TABLE tests (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tema_id    UUID REFERENCES temas(id) ON DELETE CASCADE,
  titulo     TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. Preguntas
CREATE TABLE preguntas (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  test_id            UUID REFERENCES tests(id) ON DELETE CASCADE,
  enunciado          TEXT NOT NULL,
  opciones           JSONB NOT NULL,
  -- [{id:'a',texto:'...'},{id:'b',texto:'...'},...]
  respuesta_correcta TEXT NOT NULL,
  explicacion        TEXT,
  orden              INTEGER DEFAULT 0
);

-- 6. Progreso Usuario
CREATE TABLE progreso_usuario (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id           UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  tema_id           UUID REFERENCES temas(id) ON DELETE CASCADE,
  boe_visto         BOOLEAN DEFAULT false,
  videos_vistos     INTEGER DEFAULT 0,
  tests_completados INTEGER DEFAULT 0,
  ultima_puntuacion NUMERIC(5,2),
  porcentaje_total  NUMERIC(5,2) DEFAULT 0,
  updated_at        TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, tema_id)
);

ALTER TABLE progreso_usuario ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own_progress" ON progreso_usuario USING (auth.uid() = user_id);
CREATE POLICY "insert_own_progress" ON progreso_usuario FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_progress" ON progreso_usuario FOR UPDATE USING (auth.uid() = user_id);

-- 7. Conversaciones IA
CREATE TABLE conversaciones_ia (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  tema_id    UUID REFERENCES temas(id) ON DELETE CASCADE,
  rol        TEXT CHECK (rol IN ('user', 'model')),
  contenido  TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE conversaciones_ia ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own_chats" ON conversaciones_ia USING (auth.uid() = user_id);
CREATE POLICY "insert_own_chats" ON conversaciones_ia FOR INSERT WITH CHECK (auth.uid() = user_id);
