# Surat dan Arsip – Perumdam (Node.js + Angular)

Versi baru aplikasi Surat Masuk. Pengganti versi PHP native, dengan database yang sama: `agenda_perumdam`.

| Bagian | Teknologi |
|---|---|
| Tampilan (`frontend/`) | Angular 22, Tailwind CSS 4 |
| Server/API (`backend/`) | Node.js, Express 5, mysql2 |
| Database (`database/`) | MariaDB/MySQL (XAMPP) |

Panduan ini untuk Windows + XAMPP.

---

## A. Pemasangan pertama kali

Butuh internet, karena npm akan mengunduh pustaka. Setelah terpasang, aplikasi bisa dipakai tanpa internet.

### Langkah 1 – Pasang Node.js

1. Buka <https://nodejs.org>, unduh versi **LTS** (Windows Installer, `.msi`).
2. Jalankan installer, klik **Next** sampai selesai. Biarkan semua pilihan bawaan. Kotak "Automatically install the necessary tools" **tidak perlu** dicentang.
3. Buka **Command Prompt**: tekan tombol `Windows`, ketik `cmd`, tekan Enter. Lalu ketik:

   ```
   node -v
   npm -v
   ```

   Keduanya harus menampilkan nomor versi. Versi Node.js yang didukung: **26 ke atas**, **24.15 ke atas**, atau **22.22.3 ke atas**. Kalau versi Anda lebih lama, pasang ulang dari langkah 1.

> Pakai **Command Prompt (cmd)**, bukan PowerShell. PowerShell sering menolak `npm` dengan pesan "running scripts is disabled on this system".

Angular CLI tidak perlu dipasang terpisah. Sudah ikut terpasang di Langkah 5.

### Langkah 2 – Ambil proyek

Unduh lewat tombol **Code > Download ZIP** di GitHub lalu ekstrak, atau pakai Git:

```
git clone https://github.com/ilham0A/surat-arsip-node C:\surat-arsip-node
```

Kalau foldernya berbeda, sesuaikan alamat pada semua perintah `cd` di panduan ini. Alamat yang mengandung spasi harus diapit tanda kutip. Isi foldernya:

```
C:\surat-arsip-node
├── backend
├── database
├── frontend
└── README.md
```

Proyek ini **tidak perlu** ditaruh di `htdocs`, karena tidak memakai Apache maupun PHP.

### Langkah 3 – Siapkan database

1. Buka **XAMPP Control Panel**, klik **Start** pada **MySQL**. Klik **Start** pada **Apache** juga bila ingin membuka phpMyAdmin.
2. Buka <http://localhost/phpmyadmin>.

**Kalau database `agenda_perumdam` sudah ada di komputer ini:** selesai, langsung ke Langkah 4. Jangan impor lagi. Data Anda langsung terpakai.

**Kalau belum ada (komputer baru):**

1. Klik **New / Baru** di sisi kiri.
2. Isi nama `agenda_perumdam`, pilih `utf8mb4_general_ci`, klik **Create / Buat**.
3. Klik database `agenda_perumdam`, buka tab **Import / Impor**.
4. Pilih file `C:\surat-arsip-node\database\agenda_perumdam.sql`, klik **Import / Go** di bagian bawah.
5. Pastikan muncul dua tabel: `agenda_counter` dan `surat_masuk`. Keduanya masih kosong, karena file SQL di repositori ini hanya berisi struktur tabel tanpa data surat.

### Langkah 4 – Pasang backend

Di Command Prompt:

```
cd /d C:\surat-arsip-node\backend
npm install
copy .env.example .env
```

File `.env` berisi pengaturan koneksi. Nilai bawaannya cocok untuk XAMPP standar (user `root`, tanpa password). Kalau MySQL Anda memakai password atau port lain, buka `backend\.env` dengan Notepad dan ubah:

```
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=agenda_perumdam
DB_USER=root
DB_PASS=
```

Kalau password mengandung tanda `#`, apit dengan tanda kutip: `DB_PASS="abc#123"`.

### Langkah 5 – Pasang dan build tampilan Angular

```
cd /d C:\surat-arsip-node\frontend
npm install
npm run build
```

`npm install` di sini bisa memakan waktu beberapa menit. Build berhasil bila muncul `Application bundle generation complete`.

Tulisan `npm warn ...` (misalnya `deprecated` atau `install-scripts`) boleh diabaikan. Yang perlu diperhatikan hanya `npm error`.

### Langkah 6 – Jalankan

```
cd /d C:\surat-arsip-node\backend
npm start
```

Harus muncul:

```
Server berjalan di http://localhost:3000
Database "agenda_perumdam" terhubung.
```

Buka <http://localhost:3000>. Jangan tutup jendela Command Prompt selama aplikasi dipakai. Untuk berhenti, tekan `Ctrl + C`.

---

## B. Pemakaian sehari-hari

1. XAMPP: **Start** pada **MySQL** (Apache tidak diperlukan).
2. Command Prompt:

   ```
   cd /d C:\surat-arsip-node\backend
   npm start
   ```

3. Buka <http://localhost:3000>.

---

## C. Mode pengembangan (saat mengubah kode)

Buka **dua** jendela Command Prompt.

Jendela 1, backend (restart otomatis saat kode berubah):

```
cd /d C:\surat-arsip-node\backend
npm run dev
```

Jendela 2, frontend (halaman dimuat ulang otomatis saat kode berubah):

```
cd /d C:\surat-arsip-node\frontend
npm start
```

Buka <http://localhost:4200>. Permintaan ke `/api` diteruskan otomatis ke backend di port 3000 (lihat `frontend/proxy.conf.json`).

Setelah selesai mengubah tampilan, jalankan `npm run build` di folder `frontend` supaya perubahan ikut tampil di <http://localhost:3000>.

---

## D. Kalau ada masalah

| Pesan | Penyebab dan solusi |
|---|---|
| `'node'` atau `'npm' is not recognized` | Node.js belum terpasang, atau Command Prompt dibuka sebelum pemasangan. Tutup lalu buka lagi Command Prompt. |
| `running scripts is disabled on this system` | Anda memakai PowerShell. Pindah ke Command Prompt (cmd). |
| `The Angular CLI requires a minimum Node.js version` | Node.js terlalu lama. Pasang versi LTS terbaru. |
| `MariaDB/MySQL tidak berjalan` | Klik Start pada MySQL di XAMPP. Kalau port-nya bukan 3306, sesuaikan `DB_PORT` di `backend\.env`. |
| `DB_USER atau DB_PASS salah` | Perbaiki `backend\.env`, lalu jalankan ulang `npm start`. |
| `Database belum dibuat` / `Tabel belum ada` | Ulangi Langkah 3. |
| `Port 3000 sedang dipakai program lain` | Tutup Command Prompt lain yang masih menjalankan aplikasi, atau ganti `PORT` di `backend\.env`. Kalau PORT diganti, ubah juga `frontend\proxy.conf.json`. |
| Browser menampilkan "tampilan belum di-build" | Jalankan Langkah 5, lalu jalankan ulang backend. |
| phpMyAdmin: `Table 'agenda_counter' already exists` | Database sudah ada, tidak perlu diimpor lagi. |

---

## E. Struktur kode

```
backend/src/
├── server.js                   menjalankan server dan memeriksa database
├── app.js                      susunan Express dan penanganan kesalahan
├── config.js                   membaca .env             (dulu config/database.php)
├── db.js                       koneksi database         (dulu config/database.php)
├── http.js                     format jawaban API
├── surat-masuk.routes.js       alamat API               (dulu api.php)
├── surat-masuk.validation.js   pemeriksaan isian        (dulu api.php)
└── surat-masuk.repository.js   query SQL, nomor agenda  (dulu api.php)

frontend/src/app/                                        (dulu index.html)
├── app.ts / app.html           menu samping, bilah atas, notifikasi
├── shared/                     ikon, tema, notifikasi, format tanggal
└── surat-masuk/
    ├── surat-masuk-page        tabel, filter, pencarian
    ├── surat-form              form tambah dan edit
    ├── hapus-dialog            konfirmasi hapus
    └── surat-masuk.service.ts  data, filter, dan panggilan API
```

### API

| Metode | Alamat | Fungsi |
|---|---|---|
| GET | `/api/surat-masuk` | Semua surat |
| POST | `/api/surat-masuk` | Tambah surat, nomor agenda otomatis |
| PUT | `/api/surat-masuk/:id` | Ubah surat, nomor agenda tetap |
| DELETE | `/api/surat-masuk/:id` | Hapus surat |

Format jawaban sama dengan versi PHP: `{ "status", "message", "data" }`.

### Aturan nomor agenda (sama dengan versi PHP)

- Nomor dihitung per tahun, menurut **tanggal terima**.
- Nomor terakhir disimpan di tabel `agenda_counter`. Nomor surat yang sudah dihapus tidak dipakai ulang.
- Nomor tidak berubah saat surat diedit. Akibatnya, kalau tanggal terima diedit ke tahun lain, bisa ada dua surat bernomor sama di tahun itu.

---

## F. Keamanan

Aplikasi ini **belum memiliki login**, sama seperti versi PHP. Karena itu server hanya menerima akses dari komputer ini sendiri (`HOST=127.0.0.1`). Jangan ubah ke `0.0.0.0` atau pasang di jaringan kantor sebelum ada login atau pembatasan akses.

Di server produksi, pakai akun database khusus dengan password kuat, bukan `root`. Cadangkan database secara berkala lewat phpMyAdmin (**Export > Quick > SQL**).
