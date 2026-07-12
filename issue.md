# Project Setup: Backend with Bun, ElysiaJS, dan Drizzle (MySQL)

## Tujuan
Melakukan inisialisasi proyek backend baru menggunakan Bun sebagai runtime utama, ElysiaJS untuk web framework, dan Drizzle ORM dengan koneksi ke database MySQL.

## Kebutuhan Utama (Stack)
- **Runtime & Package Manager**: Bun
- **Framework**: ElysiaJS
- **ORM**: Drizzle ORM
- **Database**: MySQL (driver pendukung seperti `mysql2`)

## Langkah-langkah Implementasi (High Level)

### 1. Inisialisasi Proyek Bun
- Lakukan inisialisasi proyek Bun baru langsung di root folder ini.
- Pastikan file fundamental seperti `package.json` dan `tsconfig.json` terbentuk.

### 2. Instalasi Dependensi
- Install **ElysiaJS** beserta plugin standar yang dibutuhkan.
- Install **Drizzle ORM** dan driver untuk MySQL (`mysql2`).
- Install **drizzle-kit** sebagai dev dependency untuk keperluan manajemen skema dan migrasi.

### 3. Konfigurasi Drizzle ORM & Database
- Buat file `.env` untuk menyimpan kredensial koneksi MySQL (contoh: `DATABASE_URL`).
- Siapkan file konfigurasi koneksi database dan `drizzle.config.ts`.
- Buat satu file definisi skema (schema) sederhana (misalnya tabel `users`) sebagai awalan.

### 4. Setup Server ElysiaJS
- Konfigurasikan server utama Elysia di dalam folder sumber (misalnya `src/index.ts`).
- Buat endpoint dasar (misal: `GET /`) untuk memastikan server berjalan dengan baik.
- (Opsional) Buat endpoint sederhana yang menguji interaksi dengan database melalui Drizzle.

### 5. Penyesuaian Skrip
- Daftarkan skrip pada `package.json` untuk menjalankan development server (gunakan fitur watch/hot-reload dari Bun).
- Daftarkan skrip untuk melakukan migrasi database (misalnya `drizzle-kit push` atau `generate`).

## Kriteria Selesai (Definition of Done)
- [ ] Terdapat server lokal yang berjalan lancar menggunakan Bun.
- [ ] Server merespons ping / HTTP request dasar.
- [ ] Setup Drizzle ORM valid dan dapat terhubung / melakukan sinkronisasi dengan database MySQL.
