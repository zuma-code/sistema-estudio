-- OposIA MVP - Seed Data for Técnico de Hacienda

-- 1. Insertar Oposición
INSERT INTO oposiciones (slug, nombre, descripcion) 
VALUES ('hacienda-tecnico', 'Agencia Tributaria - Técnico de Hacienda', 'Cuerpo Técnico de Hacienda (Estado)');

-- 2. Insertar Temas de ejemplo
INSERT INTO temas (oposicion_id, numero, titulo, subtitulo, boe_referencia, ia_resumen)
SELECT 
  id, 
  1, 
  'La Deuda Tributaria', 
  'Concepto, composición y extinción', 
  'LGT Artículos 58 a 61',
  'Resumen ejecutivo: La deuda tributaria se compone de la cuota, recargos e intereses de demora. Las sanciones NO forman parte de ella.'
FROM oposiciones WHERE slug = 'hacienda-tecnico'
UNION ALL
SELECT 
  id, 
  2, 
  'Obligaciones Tributarias', 
  'Sujetos pasivos y responsables', 
  'LGT Artículos 35 a 43',
  'Resumen ejecutivo: Análisis de contribuyentes, sustitutos y la figura del responsable solidario y subsidiario.'
FROM oposiciones WHERE slug = 'hacienda-tecnico';

-- 3. Insertar Vídeos de ejemplo
INSERT INTO videos (tema_id, titulo, drive_id, orden)
SELECT id, 'Introducción a la Deuda', '1_X2t_pW0v1j-yE3BqGvTzK9R8ZpLwM', 1
FROM temas WHERE numero = 1;

-- 4. Insertar Tests
INSERT INTO tests (tema_id, titulo)
SELECT id, 'Autoevaluación Tema 1'
FROM temas WHERE numero = 1;

-- 5. Insertar Preguntas
INSERT INTO preguntas (test_id, enunciado, opciones, respuesta_correcta, explicacion)
SELECT 
  id, 
  '¿Forman las sanciones parte de la deuda tributaria?',
  '[{"id": "a", "texto": "Sí, siempre"}, {"id": "b", "texto": "No, nunca"}, {"id": "c", "texto": "Solo las leves"}]'::jsonb,
  'b',
  'Según el Art. 58.3 LGT, las sanciones tributarias no formarán parte de la deuda tributaria.'
FROM tests WHERE titulo = 'Autoevaluación Tema 1';
