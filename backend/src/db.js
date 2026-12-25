import mysql from 'mysql2/promise';
import { config } from './config.js';

export const pool = mysql.createPool({
  ...config.db,
  charset: 'utf8mb4',
  connectionLimit: 10,
  // Kolom DATE dibaca sebagai teks 'YYYY-MM-DD'. Tanpa ini, tanggal bisa bergeser
  // satu hari karena konversi zona waktu.
  dateStrings: true,
});

const PETUNJUK = {
  ECONNREFUSED: 'MariaDB/MySQL tidak berjalan. Jalankan MySQL di XAMPP, dan periksa DB_HOST serta DB_PORT.',
  ENOTFOUND: 'Alamat DB_HOST tidak ditemukan.',
  ER_ACCESS_DENIED_ERROR: 'DB_USER atau DB_PASS salah.',
  ER_DBACCESS_DENIED_ERROR: 'DB_USER tidak punya hak akses ke database tersebut.',
  ER_BAD_DB_ERROR: 'Database belum dibuat. Buat lalu impor database/agenda_perumdam.sql.',
  ER_NO_SUCH_TABLE: 'Tabel belum ada. Impor database/agenda_perumdam.sql.',
};

/** Penjelasan singkat untuk masalah database yang umum; null bila bukan salah satunya. */
export function petunjukDatabase(err) {
  return PETUNJUK[err?.code] ?? null;
}

export async function cekDatabase() {
  await pool.query('SELECT 1 FROM surat_masuk LIMIT 1');
  await pool.query('SELECT 1 FROM agenda_counter LIMIT 1');
}
