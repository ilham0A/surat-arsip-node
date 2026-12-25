# Surat dan Arsip – Perumdam (Node.js + Angular)

Versi baru aplikasi Surat Masuk. Pengganti versi PHP native, dengan database yang sama: `agenda_perumdam`.

| Bagian | Teknologi |
|---|---|
| Tampilan (`frontend/`) | Angular 22, Tailwind CSS 4 |
| Server/API (`backend/`) | Node.js, Express 5, mysql2 |
| Database (`database/`) | MariaDB/MySQL (XAMPP) |

Panduan ini untuk Windows + XAMPP.

---

## A. Instalasi di laptop baru (belum ada Node.js dan Angular)

Ikuti dari atas ke bawah. Yang dibutuhkan:

| Program | Kegunaan | Cara mendapatkan |
|---|---|---|
| XAMPP | Menjalankan database MySQL/MariaDB dan phpMyAdmin | Dipasang di Langkah 1 |
| Node.js + npm | Menjalankan backend dan mengunduh pustaka | Dipasang di Langkah 2 (npm sudah termasuk) |
| Angular | Membangun tampilan | **Tidak dipasang manual.** Ikut terunduh di Langkah 6 |
| Git | Mengambil proyek dari GitHub | Opsional, bisa diganti Download ZIP |

Laptop harus tersambung internet selama instalasi. Setelah selesai, aplikasi bisa dipakai tanpa internet.

Semua perintah dijalankan di **Command Prompt**: tekan tombol `Windows`, ketik `cmd`, tekan Enter.

> Jangan pakai PowerShell. PowerShell sering menolak `npm` dengan pesan "running scripts is disabled on this system".

### Langkah 1 – Pasang XAMPP

Lewati langkah ini kalau XAMPP sudah ada.

1. Buka <https://www.apachefriends.org>, unduh XAMPP untuk Windows.
2. Jalankan installer. Komponen yang harus tercentang: **Apache**, **MySQL**, **PHP**, dan **phpMyAdmin**. PHP dan Apache di sini hanya untuk membuka phpMyAdmin.
3. Buka **XAMPP Control Panel**, klik **Start** pada **Apache** dan **MySQL**. Keduanya harus berwarna hijau.

### Langkah 2 – Pasang Node.js

1. Buka <https://nodejs.org>, unduh versi **LTS** (Windows Installer, `.msi`).
2. Jalankan installer, klik **Next** sampai selesai. Biarkan semua pilihan bawaan. Kotak "Automatically install the necessary tools" **tidak perlu** dicentang.
3. **Tutup semua jendela Command Prompt, lalu buka yang baru.** Kalau tidak, Node.js belum dikenali.
4. Periksa hasilnya:

   ```
   node -v
   npm -v
   ```

   Keduanya harus menampilkan nomor versi. Versi Node.js yang didukung: **26 ke atas**, **24.15 ke atas** (seri 24), atau **22.22.3 ke atas** (seri 22).

Cara lain tanpa membuka browser, lewat Command Prompt di Windows 10/11:

```
winget install -e --id OpenJS.NodeJS.LTS
```

### Langkah 3 – Ambil proyek

Pilih salah satu cara. Hasil akhirnya harus berupa folder `C:\surat-arsip-node`.

**Cara 1, Download ZIP (tanpa Git):**

1. Buka <https://github.com/ilham0A/surat-arsip-node>, klik **Code > Download ZIP**.
2. Ekstrak ZIP. Folder hasilnya bernama `surat-arsip-node-main`.
3. Pindahkan folder itu ke `C:\`, lalu ganti namanya menjadi `surat-arsip-node`.

**Cara 2, Git:**

```
git clone https://github.com/ilham0A/surat-arsip-node C:\surat-arsip-node
```

Periksa isinya:

```
dir C:\surat-arsip-node
```

Harus langsung terlihat `backend`, `database`, `frontend`, dan `README.md`. Kalau yang terlihat malah satu folder lagi, pindahkan isinya naik satu tingkat.

Proyek ini **tidak perlu** ditaruh di `htdocs`, karena tidak memakai Apache maupun PHP. Kalau Anda memakai folder lain, sesuaikan alamat pada semua perintah `cd` di panduan ini, dan apit dengan tanda kutip bila mengandung spasi.

### Langkah 4 – Siapkan database

1. Pastikan Apache dan MySQL di XAMPP sudah **Start**, lalu buka <http://localhost/phpmyadmin>.
2. Klik **New / Baru** di sisi kiri.
3. Isi nama `agenda_perumdam`, pilih `utf8mb4_general_ci`, klik **Create / Buat**.
4. Klik database `agenda_perumdam`, buka tab **Import / Impor**.
5. Pilih file SQL sesuai kebutuhan, lalu klik **Import / Go** di bagian bawah:
   - **Mulai dari data kosong:** `C:\surat-arsip-node\database\agenda_perumdam.sql`. File ini hanya berisi struktur tabel, tanpa data surat.
   - **Membawa data dari laptop lama:** file hasil ekspor dari laptop lama (lihat di bawah). Tidak perlu mengimpor file yang kosong juga.
6. Pastikan muncul dua tabel: `agenda_counter` dan `surat_masuk`.

Kalau database `agenda_perumdam` sudah ada di laptop ini, lewati langkah ini. Jangan diimpor lagi.

**Mengekspor data dari laptop lama:** buka phpMyAdmin di laptop lama, klik database `agenda_perumdam`, buka tab **Export / Ekspor**, pilih **Quick** dan **SQL**, klik **Export**. Salin file `.sql` itu ke laptop baru, misalnya lewat flashdisk. Jangan diunggah ke GitHub karena berisi data surat.

### Langkah 5 – Pasang backend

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

### Langkah 6 – Pasang Angular dan build tampilan

```
cd /d C:\surat-arsip-node\frontend
npm install
```

Perintah ini mengunduh Angular 22 beserta Angular CLI ke dalam folder proyek, dan bisa memakan waktu beberapa menit. Tulisan `npm warn ...` boleh diabaikan. Yang perlu diperhatikan hanya `npm error`.

Periksa bahwa Angular sudah terpasang:

```
npx ng version
```

Harus muncul `Angular CLI : 22...`. Setelah itu build tampilannya:

```
npm run build
```

Build berhasil bila muncul `Application bundle generation complete`.

> **Perlu `npm install -g @angular/cli`?** Tidak. Proyek ini memakai Angular CLI di foldernya sendiri, jadi versinya selalu cocok. Pemasangan global hanya berguna kalau Anda ingin mengetik `ng` langsung tanpa `npx`. Kalau tetap ingin, samakan versinya: `npm install -g @angular/cli@22`.

### Langkah 7 – Jalankan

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

Instalasi cukup dilakukan sekali. Selanjutnya ikuti bagian B.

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
| `'ng' is not recognized` | Pakai `npx ng ...` di dalam folder `frontend`, atau jalankan dulu `npm install` di folder itu. |
| `The Angular CLI requires a minimum Node.js version` | Node.js terlalu lama. Pasang versi LTS terbaru. |
| `MariaDB/MySQL tidak berjalan` | Klik Start pada MySQL di XAMPP. Kalau port-nya bukan 3306, sesuaikan `DB_PORT` di `backend\.env`. |
| `DB_USER atau DB_PASS salah` | Perbaiki `backend\.env`, lalu jalankan ulang `npm start`. |
| `Database belum dibuat` / `Tabel belum ada` | Ulangi Langkah 4. |
| `Port 3000 sedang dipakai program lain` | Tutup Command Prompt lain yang masih menjalankan aplikasi, atau ganti `PORT` di `backend\.env`. Kalau PORT diganti, ubah juga `frontend\proxy.conf.json`. |
| Browser menampilkan "tampilan belum di-build" | Jalankan Langkah 6, lalu jalankan ulang backend. |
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
