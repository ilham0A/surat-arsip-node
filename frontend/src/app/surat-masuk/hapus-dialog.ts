import { Component, inject, input, output, signal } from '@angular/core';
import { Icon } from '../shared/icon';
import { ToastService } from '../shared/toast.service';
import { SuratMasuk } from './surat-masuk.model';
import { pesanKesalahan, SuratMasukService } from './surat-masuk.service';

@Component({
  selector: 'app-hapus-dialog',
  imports: [Icon],
  host: { '(document:keydown.escape)': 'tutup()' },
  template: `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-[2px]">
      <div role="alertdialog" aria-modal="true" aria-labelledby="judulHapus"
        class="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 w-full max-w-sm p-6 text-center animate-modal">
        <div class="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-500 flex items-center justify-center mx-auto mb-4">
          <svg appIcon="trash-2" class="w-6 h-6"></svg>
        </div>
        <h3 id="judulHapus" class="text-base font-bold text-slate-800 dark:text-white mb-1">Hapus Surat Masuk?</h3>
        <p class="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Data dengan nomor
          <span class="font-semibold text-slate-700 dark:text-slate-200 break-words">{{ surat().nosurat }}</span>
          akan dihapus permanen.
        </p>
        <div class="flex items-center justify-center gap-3">
          <button type="button" (click)="tutup()" [disabled]="menghapus()"
            class="flex-1 px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
            Batal
          </button>
          <button type="button" (click)="hapus()" [disabled]="menghapus()"
            class="flex-1 px-4 py-2 rounded-xl text-sm font-semibold bg-[#f43f5e] hover:bg-[#e11d48] text-white transition-colors disabled:opacity-60">
            {{ menghapus() ? 'Menghapus...' : 'Ya, Hapus' }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class HapusDialog {
  private readonly service = inject(SuratMasukService);
  private readonly toast = inject(ToastService);

  readonly surat = input.required<SuratMasuk>();
  readonly selesai = output<void>();

  protected readonly menghapus = signal(false);

  protected tutup(): void {
    if (!this.menghapus()) this.selesai.emit();
  }

  protected async hapus(): Promise<void> {
    this.menghapus.set(true);
    try {
      this.toast.show(await this.service.hapus(this.surat().id));
      this.selesai.emit();
    } catch (e) {
      this.toast.show('Gagal menghapus: ' + pesanKesalahan(e), 'info');
    } finally {
      this.menghapus.set(false);
    }
  }
}
