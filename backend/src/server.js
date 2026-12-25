import { angularSudahDibuild, app } from './app.js';
import { config } from './config.js';
import { cekDatabase, petunjukDatabase } from './db.js';

app.listen(config.port, config.host, async (err) => {
  if (err) {
    console.error(
      err.code === 'EADDRINUSE'
        ? `Port ${config.port} sedang dipakai program lain. Tutup program itu atau ganti PORT di backend/.env.`
        : `Server gagal dijalankan: ${err.message}`,
    );
    process.exit(1);
  }

  console.log(`Server berjalan di http://localhost:${config.port}`);
  if (!angularSudahDibuild) {
    console.log('Tampilan Angular belum di-build. Jalankan "npm run build" di folder frontend.');
  }

  try {
    await cekDatabase();
    console.log(`Database "${config.db.database}" terhubung.`);
  } catch (e) {
    console.error(`Database GAGAL terhubung: ${petunjukDatabase(e) ?? e.message}`);
  }
});
