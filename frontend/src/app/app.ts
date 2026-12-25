import { Component, inject, signal } from '@angular/core';
import { Icon } from './shared/icon';
import { ThemeService } from './shared/theme.service';
import { ToastService } from './shared/toast.service';
import { SuratMasukPage } from './surat-masuk/surat-masuk-page';
import { SuratMasukService } from './surat-masuk/surat-masuk.service';

@Component({
  selector: 'app-root',
  imports: [Icon, SuratMasukPage],
  templateUrl: './app.html',
})
export class App {
  protected readonly tema = inject(ThemeService);
  protected readonly toast = inject(ToastService);
  protected readonly suratMasuk = inject(SuratMasukService);

  /** Menu samping: terbuka di layar kecil, diciutkan di layar lebar, dan submenu Surat. */
  protected readonly menuTerbuka = signal(false);
  protected readonly menuCiut = signal(false);
  protected readonly submenuSurat = signal(true);

  protected toggleSubmenu(): void {
    if (this.menuCiut()) {
      this.menuCiut.set(false);
      this.submenuSurat.set(true);
    } else {
      this.submenuSurat.update((buka) => !buka);
    }
  }

  protected belumTersedia(halaman: string): void {
    this.toast.show(`Halaman ${halaman} belum tersedia`, 'info');
  }
}
