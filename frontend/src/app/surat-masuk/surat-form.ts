import { Component, computed, inject, input, OnInit, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators,
} from '@angular/forms';
import { Icon } from '../shared/icon';
import { hariIni, NAMA_BULAN } from '../shared/tanggal';
import { ToastService } from '../shared/toast.service';
import { SIFAT_SURAT, SuratMasuk } from './surat-masuk.model';
import { pesanKesalahan, SuratMasukService } from './surat-masuk.service';

/** Wajib diisi; spasi saja tidak dihitung sebagai isian. */
function wajib(control: AbstractControl<string>): ValidationErrors | null {
  return control.value.trim() ? null : { wajib: true };
}

function urutanTanggal(form: AbstractControl): ValidationErrors | null {
  const { tanggalsurat, tanggalterima } = form.value;
  return tanggalsurat && tanggalterima && tanggalterima < tanggalsurat
    ? { urutanTanggal: true }
    : null;
}

function teks(...aturan: ((c: AbstractControl) => ValidationErrors | null)[]) {
  return new FormControl('', { nonNullable: true, validators: [wajib, ...aturan] });
}

@Component({
  selector: 'app-surat-form',
  imports: [ReactiveFormsModule, Icon],
  templateUrl: './surat-form.html',
  host: { '(document:keydown.escape)': 'tutup()' },
})
export class SuratForm implements OnInit {
  private readonly service = inject(SuratMasukService);
  private readonly toast = inject(ToastService);

  /** Surat yang diedit, atau null untuk surat baru. */
  readonly surat = input.required<SuratMasuk | null>();
  readonly selesai = output<void>();

  protected readonly pilihanSifat = SIFAT_SURAT;
  protected readonly menyimpan = signal(false);

  protected readonly form = new FormGroup(
    {
      nosurat: teks(Validators.maxLength(50)),
      pengirim: teks(Validators.maxLength(100)),
      sifat: teks(),
      tanggalsurat: teks(),
      tanggalterima: teks(),
      hal: teks(Validators.maxLength(250)),
    },
    { validators: urutanTanggal },
  );

  private readonly tanggalTerima = toSignal(this.form.controls.tanggalterima.valueChanges, {
    initialValue: '',
  });
  protected readonly tahun = computed(() => this.tanggalTerima().split('-')[0]);
  protected readonly bulan = computed(
    () => NAMA_BULAN[Number(this.tanggalTerima().split('-')[1]) - 1] ?? '',
  );

  ngOnInit(): void {
    const s = this.surat();
    this.form.setValue({
      nosurat: s?.nosurat ?? '',
      pengirim: s?.pengirim ?? '',
      sifat: s?.sifat || 'Biasa',
      tanggalsurat: s ? (s.tanggalsurat ?? '') : hariIni(),
      tanggalterima: s ? (s.tanggalterima ?? '') : hariIni(),
      hal: s?.hal ?? '',
    });
  }

  protected kosong(nama: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[nama];
    return control.touched && control.hasError('wajib');
  }

  protected tutup(): void {
    if (!this.menyimpan()) this.selesai.emit();
  }

  protected async simpan(): Promise<void> {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.menyimpan()) return;

    const v = this.form.getRawValue();
    const isian = {
      ...v,
      nosurat: v.nosurat.trim(),
      pengirim: v.pengirim.trim(),
      hal: v.hal.trim(),
    };

    const s = this.surat();
    this.menyimpan.set(true);
    try {
      this.toast.show(s ? await this.service.ubah(s.id, isian) : await this.service.tambah(isian));
      this.selesai.emit();
    } catch (e) {
      this.toast.show('Gagal menyimpan: ' + pesanKesalahan(e), 'info');
    } finally {
      this.menyimpan.set(false);
    }
  }
}
