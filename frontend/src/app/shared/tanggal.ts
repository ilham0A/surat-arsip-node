import { Pipe, PipeTransform } from '@angular/core';

export const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

/** Tanggal hari ini (YYYY-MM-DD) menurut jam komputer pengguna, bukan UTC. */
export function hariIni(): string {
  const d = new Date();
  const duaDigit = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${duaDigit(d.getMonth() + 1)}-${duaDigit(d.getDate())}`;
}

/** Mengubah YYYY-MM-DD menjadi DD/MM/YYYY. */
@Pipe({ name: 'tanggalId' })
export class TanggalIdPipe implements PipeTransform {
  transform(iso: string | null): string {
    if (!iso) return '-';
    const [y, m, d] = iso.split('-');
    return y && m && d ? `${d}/${m}/${y}` : iso;
  }
}
