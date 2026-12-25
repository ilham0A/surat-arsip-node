import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { hariIni } from '../shared/tanggal';
import { IsianSurat, JawabanApi, SuratMasuk } from './surat-masuk.model';

const API = '/api/surat-masuk';

/** Data surat masuk beserta filternya. Data selalu berasal dari database melalui API. */
@Injectable({ providedIn: 'root' })
export class SuratMasukService {
  private readonly http = inject(HttpClient);

  readonly daftar = signal<SuratMasuk[]>([]);
  readonly memuat = signal(true);
  readonly gagalMemuat = signal('');

  readonly filterTahun = signal(tahunIni());
  readonly filterKata = signal('');
  readonly filterTanggal = signal('');

  /** Tahun yang ada di data, ditambah tahun berjalan dan tahun yang sedang dipilih. */
  readonly pilihanTahun = computed(() => {
    const tahun = new Set(this.daftar().map((s) => s.tahun ?? ''));
    tahun.add(tahunIni());
    tahun.add(this.filterTahun());
    tahun.delete('');
    return [...tahun].sort().reverse();
  });

  readonly tersaring = computed(() => {
    const tahun = this.filterTahun();
    const kata = this.filterKata().trim().toLowerCase();
    const tanggal = this.filterTanggal();

    return this.daftar().filter(
      (s) =>
        (!tahun || s.tahun === tahun) &&
        (!tanggal || s.tanggalsurat === tanggal) &&
        (!kata || [s.hal, s.nosurat, s.pengirim].some((v) => v?.toLowerCase().includes(kata))),
    );
  });

  resetFilter(): void {
    this.filterTahun.set(tahunIni());
    this.filterKata.set('');
    this.filterTanggal.set('');
  }

  async muat(): Promise<void> {
    try {
      const jawaban = await firstValueFrom(this.http.get<JawabanApi<SuratMasuk[]>>(API));
      this.daftar.set(jawaban.data);
      this.gagalMemuat.set('');
    } catch (e) {
      // Data lama dikosongkan supaya tidak tampak seolah masih mutakhir.
      this.daftar.set([]);
      this.gagalMemuat.set(pesanKesalahan(e));
    } finally {
      this.memuat.set(false);
    }
  }

  async tambah(isian: IsianSurat): Promise<string> {
    const jawaban = await firstValueFrom(this.http.post<JawabanApi<unknown>>(API, isian));
    this.filterTahun.set(isian.tanggalterima.slice(0, 4));
    await this.muat();
    return jawaban.message;
  }

  async ubah(id: number, isian: IsianSurat): Promise<string> {
    const jawaban = await firstValueFrom(this.http.put<JawabanApi<null>>(`${API}/${id}`, isian));
    await this.muat();
    return jawaban.message;
  }

  async hapus(id: number): Promise<string> {
    const jawaban = await firstValueFrom(this.http.delete<JawabanApi<null>>(`${API}/${id}`));
    await this.muat();
    return jawaban.message;
  }
}

function tahunIni(): string {
  return hariIni().slice(0, 4);
}

/** Memakai pesan dari server bila ada; selain itu berarti server tidak terjangkau. */
export function pesanKesalahan(e: unknown): string {
  const pesan = e instanceof HttpErrorResponse ? e.error?.message : undefined;
  return typeof pesan === 'string' && e instanceof HttpErrorResponse && e.status !== 0
    ? pesan
    : 'Tidak dapat terhubung ke server. Pastikan backend Node.js sedang berjalan.';
}
