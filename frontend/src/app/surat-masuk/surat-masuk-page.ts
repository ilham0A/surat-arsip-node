import { Component, inject, OnInit, signal } from '@angular/core';
import { Icon } from '../shared/icon';
import { TanggalIdPipe } from '../shared/tanggal';
import { HapusDialog } from './hapus-dialog';
import { SuratForm } from './surat-form';
import { SuratMasuk } from './surat-masuk.model';
import { SuratMasukService } from './surat-masuk.service';

const PANJANG_PERIHAL = 52;

@Component({
  selector: 'app-surat-masuk-page',
  imports: [Icon, TanggalIdPipe, SuratForm, HapusDialog],
  templateUrl: './surat-masuk-page.html',
})
export class SuratMasukPage implements OnInit {
  protected readonly service = inject(SuratMasukService);

  /** undefined = form tertutup, null = surat baru, selain itu = surat yang diedit. */
  protected readonly suratForm = signal<SuratMasuk | null | undefined>(undefined);
  protected readonly suratHapus = signal<SuratMasuk | null>(null);

  ngOnInit(): void {
    this.service.muat();
  }

  protected ringkas(hal: string | null): string {
    if (!hal) return '-';
    return hal.length > PANJANG_PERIHAL ? hal.slice(0, PANJANG_PERIHAL) + '...' : hal;
  }
}
