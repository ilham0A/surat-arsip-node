import { HttpError } from './http.js';

const SIFAT = ['Biasa', 'Penting', 'Segera', 'Rahasia'];
const BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

function teksWajib(input, kolom, maks) {
  const nilai = input[kolom];
  const teks = typeof nilai === 'string' || typeof nilai === 'number' ? String(nilai).trim() : '';
  if (teks === '') throw new HttpError(422, `Kolom ${kolom} wajib diisi.`);
  if ([...teks].length > maks) throw new HttpError(422, `Kolom ${kolom} maksimal ${maks} karakter.`);
  return teks;
}

function tanggalWajib(input, kolom, label) {
  const teks = teksWajib(input, kolom, 10);
  const cocok = /^(\d{4})-(\d{2})-(\d{2})$/.exec(teks);
  if (cocok) {
    const tahun = Number(cocok[1]);
    const tanggal = new Date(`${teks}T00:00:00Z`);
    const nyata = !Number.isNaN(tanggal.getTime()) && tanggal.toISOString().slice(0, 10) === teks;
    // Batas tahun menangkap salah ketik seperti 0026.
    if (nyata && tahun >= 1900 && tahun <= 2100) return teks;
  }
  throw new HttpError(422, `${label} tidak valid.`);
}

/** Memeriksa isian form dan melengkapi bulan serta tahun dari tanggal terima. */
export function bacaSurat(input) {
  if (input === null || typeof input !== 'object' || Array.isArray(input)) {
    throw new HttpError(400, 'Format data JSON tidak valid.');
  }

  const surat = {
    nosurat: teksWajib(input, 'nosurat', 50),
    pengirim: teksWajib(input, 'pengirim', 100),
    hal: teksWajib(input, 'hal', 250),
    sifat: teksWajib(input, 'sifat', 100),
    tanggalsurat: tanggalWajib(input, 'tanggalsurat', 'Tanggal surat'),
    tanggalterima: tanggalWajib(input, 'tanggalterima', 'Tanggal terima'),
  };

  // Format YYYY-MM-DD dapat dibandingkan langsung sebagai teks.
  if (surat.tanggalterima < surat.tanggalsurat) {
    throw new HttpError(422, 'Tanggal terima tidak boleh lebih awal dari tanggal surat.');
  }
  if (!SIFAT.includes(surat.sifat)) throw new HttpError(422, 'Pilihan sifat surat tidak valid.');

  const [tahun, bulan] = surat.tanggalterima.split('-');
  return { ...surat, bulan: BULAN[Number(bulan) - 1], tahun };
}

export function bacaId(nilai) {
  const id = /^\d+$/.test(nilai) ? Number(nilai) : 0;
  if (id < 1 || !Number.isSafeInteger(id)) throw new HttpError(400, 'ID surat tidak valid.');
  return id;
}
