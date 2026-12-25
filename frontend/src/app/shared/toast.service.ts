import { Injectable, signal } from '@angular/core';

export type JenisToast = 'success' | 'info';

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly pesan = signal('');
  readonly jenis = signal<JenisToast>('success');
  readonly tampil = signal(false);

  private timer?: ReturnType<typeof setTimeout>;

  show(pesan: string, jenis: JenisToast = 'success'): void {
    this.pesan.set(pesan);
    this.jenis.set(jenis);
    this.tampil.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.tampil.set(false), 4000);
  }
}
