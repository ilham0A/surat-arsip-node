import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { petunjukDatabase } from './db.js';
import { HttpError } from './http.js';
import { suratMasukRouter } from './surat-masuk.routes.js';

const folderAngular = fileURLToPath(new URL('../../frontend/dist/frontend/browser', import.meta.url));

export const angularSudahDibuild = existsSync(join(folderAngular, 'index.html'));

export const app = express();
app.disable('x-powered-by');

app.use((req, res, next) => {
  res.set('X-Content-Type-Options', 'nosniff');
  next();
});

app.use('/api', express.json({ limit: '100kb' }));
app.use('/api/surat-masuk', suratMasukRouter);
app.use('/api', () => {
  throw new HttpError(404, 'Alamat API tidak ditemukan.');
});

// Tampilan Angular hasil "npm run build" disajikan dari server yang sama.
if (angularSudahDibuild) {
  app.use(express.static(folderAngular));
} else {
  app.get('/', (req, res) => {
    res.type('text').send('API berjalan, tetapi tampilan belum di-build. Jalankan "npm run build" di folder frontend, lalu jalankan ulang server ini.');
  });
}

// Empat parameter diperlukan agar Express mengenalinya sebagai penangan kesalahan.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  let code = 500;
  let message = 'Terjadi kesalahan pada server. Periksa log di terminal backend.';

  if (err instanceof HttpError) {
    code = err.status;
    message = err.message;
  } else if (err.type === 'entity.parse.failed') {
    code = 400;
    message = 'Format data JSON tidak valid.';
  } else if (err.status >= 400 && err.status < 500) {
    code = err.status;
    message = 'Permintaan tidak dapat diproses.';
  } else {
    const petunjuk = petunjukDatabase(err);
    if (petunjuk) message = 'Koneksi database gagal. Periksa konfigurasi server.';
    console.error('Kesalahan API:', petunjuk ?? '', err);
  }

  res.status(code).json({ status: 'error', message, data: null });
});
