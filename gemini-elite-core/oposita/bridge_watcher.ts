import chokidar from 'chokidar';
import { resolve } from 'path';

// Directorio a observar (PDFs de temas)
const pdfDir = resolve('./public/pdfs');

console.log(`[watcher] Iniciando observación en: ${pdfDir}`);

const watcher = chokidar.watch(pdfDir, {
  persistent: true,
  ignoreInitial: false,
  awaitWriteFinish: {
    stabilityThreshold: 500,
    pollInterval: 100
  }
});

watcher
  .on('add',    (path) => console.log(`[watcher] 📄 Nuevo PDF detectado: ${path.split('/').pop()}`))
  .on('change', (path) => console.log(`[watcher] 📝 PDF actualizado: ${path.split('/').pop()}`))
  .on('unlink', (path) => console.log(`[watcher] 🗑️ PDF eliminado: ${path.split('/').pop()}`))
  .on('error',  (error) => console.error(`[watcher] ❌ Error: ${error}`));

console.log('[watcher] Esperando cambios...');
