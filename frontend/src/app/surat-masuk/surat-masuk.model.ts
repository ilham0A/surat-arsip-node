export const SIFAT_SURAT = ['Biasa', 'Penting', 'Segera', 'Rahasia'] as const;

/** Satu baris tabel surat_masuk. Selain id, semua kolomnya boleh NULL di database. */
export interface SuratMasuk {
  id: number;
  noagenda: string | null;
  pengirim: string | null;
  nosurat: string | null;
  tanggalsurat: string | null;
  tanggalterima: string | null;
  sifat: string | null;
  hal: string | null;
  bulan: string | null;
  tahun: string | null;
}

/** Isian yang dikirim ke server. Nomor agenda, bulan, dan tahun ditentukan server. */
export interface IsianSurat {
  pengirim: string;
  nosurat: string;
  tanggalsurat: string;
  tanggalterima: string;
  sifat: string;
  hal: string;
}

export interface JawabanApi<T> {
  status: 'success' | 'error';
  message: string;
  data: T;
}
