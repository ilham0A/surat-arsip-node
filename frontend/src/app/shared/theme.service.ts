import { Injectable, signal } from '@angular/core';

const KUNCI = 'perumdam_theme';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly gelap = signal(localStorage.getItem(KUNCI) === 'dark');

  constructor() {
    this.terapkan();
  }

  toggle(): void {
    this.gelap.update((gelap) => !gelap);
    localStorage.setItem(KUNCI, this.gelap() ? 'dark' : 'light');
    this.terapkan();
  }

  private terapkan(): void {
    document.documentElement.classList.toggle('dark', this.gelap());
  }
}
