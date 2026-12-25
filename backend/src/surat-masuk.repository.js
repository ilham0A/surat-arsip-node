import { pool } from './db.js';

export async function semuaSurat() {
  const [baris] = await pool.query(
    `SELECT id, noagenda, pengirim, nosurat, tanggalsurat, tanggalterima, sifat, hal, bulan, tahun
       FROM surat_masuk
      ORDER BY tanggalterima DESC, id DESC`,
  );
  return baris;
}

/**
 * Nomor agenda berikutnya untuk satu tahun. Harus dipanggil di dalam transaksi.
 * Baris counter tetap terkunci sampai transaksi selesai, sehingga dua input
 * bersamaan tidak mungkin memperoleh nomor yang sama.
 */
async function nomorAgendaBerikutnya(koneksi, tahun) {
  // Membuat baris counter bila belum ada, sekaligus menguncinya.
  await koneksi.execute(
    `INSERT INTO agenda_counter (tahun, last_nomor) VALUES (?, 0)
     ON DUPLICATE KEY UPDATE last_nomor = last_nomor`,
    [tahun],
  );
  const [[counter]] = await koneksi.execute(
    'SELECT last_nomor FROM agenda_counter WHERE tahun = ? FOR UPDATE',
    [tahun],
  );

  let terakhir = counter.last_nomor;
  if (terakhir === 0) {
    // Counter baru: lanjutkan dari nomor agenda numerik terbesar yang sudah tercatat.
    const [[data]] = await koneksi.execute(
      `SELECT COALESCE(MAX(CAST(noagenda AS UNSIGNED)), 0) AS maksimum
         FROM surat_masuk
        WHERE tahun = ? AND noagenda REGEXP '^[0-9]+$'`,
      [tahun],
    );
    terakhir = Number(data.maksimum);
  }

  const berikutnya = terakhir + 1;
  await koneksi.execute('UPDATE agenda_counter SET last_nomor = ? WHERE tahun = ?', [berikutnya, tahun]);
  return String(berikutnya).padStart(3, '0');
}

export async function tambahSurat(surat) {
  const koneksi = await pool.getConnection();
  try {
    await koneksi.beginTransaction();
    const noagenda = await nomorAgendaBerikutnya(koneksi, surat.tahun);
    const [hasil] = await koneksi.execute(
      `INSERT INTO surat_masuk
         (noagenda, pengirim, nosurat, tanggalsurat, tanggalterima, sifat, hal, bulan, tahun)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        noagenda, surat.pengirim, surat.nosurat, surat.tanggalsurat, surat.tanggalterima,
        surat.sifat, surat.hal, surat.bulan, surat.tahun,
      ],
    );
    await koneksi.commit();
    return { id: hasil.insertId, noagenda };
  } catch (err) {
    // Bila koneksi terputus, rollback ikut gagal; kesalahan aslinya yang perlu dilaporkan.
    await koneksi.rollback().catch(() => {});
    throw err;
  } finally {
    koneksi.release();
  }
}

/** Nomor agenda sengaja tidak diubah. Mengembalikan false bila surat tidak ditemukan. */
export async function ubahSurat(id, surat) {
  const [hasil] = await pool.execute(
    `UPDATE surat_masuk
        SET pengirim = ?, nosurat = ?, tanggalsurat = ?, tanggalterima = ?,
            sifat = ?, hal = ?, bulan = ?, tahun = ?
      WHERE id = ?`,
    [
      surat.pengirim, surat.nosurat, surat.tanggalsurat, surat.tanggalterima,
      surat.sifat, surat.hal, surat.bulan, surat.tahun, id,
    ],
  );
  // mysql2 menghitung baris yang cocok, termasuk bila isinya tidak berubah.
  return hasil.affectedRows > 0;
}

export async function hapusSurat(id) {
  const [hasil] = await pool.execute('DELETE FROM surat_masuk WHERE id = ?', [id]);
  return hasil.affectedRows > 0;
}
