# Sistem Peminjaman Buku di Perpustakaan

**Kelas / Kelompok:** T1-D / Kelompok 9 (Program Studi Teknologi Informasi, Fakultas Vokasi, Universitas Brawijaya)  
**Ketua Kelompok:** Barhana Rossi Alfian (`@lentch1`)  
**Link Repository:** [https://github.com/lentch1/Sistem-Peminjaman-Buku-di-Perpus](https://github.com/lentch1/Sistem-Peminjaman-Buku-di-Perpus)  
**Link Laporan:** [Buka Laporan UAS Kelompok 9](https://docs.google.com/document/d/1kZWqXdVW7OPRhnKYWxk6VfN7ARTb1Olv/edit?usp=sharing&ouid=116240673069201795559&rtpof=true&sd=true) | [Folder `docs/`](./docs/)  
**Mata Kuliah:** Pemrograman Dasar  
**Tahun Akademik:** 2026/2027  

---

## A. Daftar Anggota & Pembagian Tugas Per Progress

### 1. Progress 1 — Setup Repository, Pembagian Tugas, & Draf Laporan Awal (23 November 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 1) |
|---|---|---|---|---|---|
| 1 | Barhana Rossi Alfian | `263140701111036` | [`@lentch1`](https://github.com/lentch1) | `main` | Membuat repository GitHub *public*, menyiapkan konfigurasi awal project (`package.json`, `tsconfig.json`, `.gitignore`), serta menyusun `README.md` awal dan daftar anggota kelompok. |
| 2 | Khuludia Delavita Yuniar Santi | `263140701111059` | [`@delavitaa`](https://github.com/delavitaa) | `main` | Merumuskan analisis awal permasalahan sistem peminjaman buku, mengidentifikasi entitas serta properti data `Peminjaman`, dan menyusun draf proposal (BAB I Sub-bab 1.1 Deskripsi Masalah & 1.2 Decomposition awal). |
| 3 | Tri Ardiansyah Putra | `263140701111049` | [`@triardiansyahputra`](https://github.com/triardiansyahputra) | `main` | Menjalankan uji coba environment TypeScript lokal serta menyusun rencana pembagian tugas kelompok pada Tabel Kontribusi Anggota (Sub-bab 3.2 laporan). |

---

### 2. Progress 2 — Flowchart Menu Utama, Fondasi Materi UTS, & Kerangka Menu (27 November 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 2) |
|---|---|---|---|---|---|
| 1 | Barhana Rossi Alfian | `263140701111036` | [`@lentch1`](https://github.com/lentch1) | `rossi` / `main` | Perancangan struktur data & konstanta (`StatusPinjam`, `interface Peminjaman`, `TARIF_DENDA_PER_HARI`, `BATAS_DENDA_BERAT`, `JUMLAH_MENU`, `KATEGORI_TERSEDIA`, dan 5 data *seed* `daftarPeminjaman` di `src/data.ts`), serta koordinasi penggabungan ke `develop` dan `main`. |
| 2 | Khuludia Delavita Yuniar Santi | `263140701111059` | [`@delavitaa`](https://github.com/delavitaa) | `delavita` | Implementasi fondasi materi UTS dan fungsi bertipe di `src/fungsi.ts` (ekspresi & operator, *nested if* 3 tingkat pada `hitungDenda`, `hitungTotalHariPinjam`, `formatKeterlambatan`, `hitungTotalDenda`, `hitungRataRataDenda`, `validasiPilihan`, `tampilkanMenu`, dan `tampilkanRingkasan`). |
| 3 | Tri Ardiansyah Putra | `263140701111049` | [`@triardiansyahputra`](https://github.com/triardiansyahputra) | `Tri` | Pembuatan **Flowchart alur menu utama** (BAB II Gambar 2.1), implementasi kerangka menu utama dengan perulangan `while` dan percabangan `switch` di `src/index.ts`, serta pembaruan draf laporan (BAB I Sub-bab 1.3–1.5, BAB II, Tabel 3.1, & Screenshot No. 1). |

---

### 3. Progress 3 — Implementasi Fitur Create & Validasi Input Dasar (30 November 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 3) |
|---|---|---|---|---|---|
| 1 | Barhana Rossi Alfian | `263140701111036` | [`@lentch1`](https://github.com/lentch1) | `rossi` | Memisahkan modul data ke `src/data.ts`, menyiapkan daftar `KATEGORI_TERSEDIA` untuk validasi kategori pada fitur Create, mengelola integrasi *Pull Request* ke `main`, serta memperbarui `README.md`. |
| 2 | Khuludia Delavita Yuniar Santi | `263140701111059` | [`@delavitaa`](https://github.com/delavitaa) | `delavita` | Implementasi modul validasi input dasar (`validasiTeksWajib`, `validasiAngkaPositif`, `validasiKategori`, `normalisasiKategori`), pembuatan ID otomatis (`buatIdBaru`), dan fungsi utama Create `tambahPeminjaman(rl)` dengan konfirmasi simpan (`y/n`) serta `.push()` di `src/fungsi.ts`. |
| 3 | Tri Ardiansyah Putra | `263140701111049` | [`@triardiansyahputra`](https://github.com/triardiansyahputra) | `Tri` | Integrasi `tambahPeminjaman(rl)` ke `case 1` menu utama di `src/index.ts`, pengujian skenario Create & validasi input untuk **Screenshot No. 2**, serta pembaruan algoritma Create (Sub-bab 1.5) dan Tabel 3.1–3.2 pada laporan. |

---

### 4. Progress 4 — Implementasi Fitur Read (Tampil Semua & Detail by ID) (2 Desember 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 4) |
|---|---|---|---|---|---|
| 1 | Barhana Rossi Alfian | `263140701111036` | [`@lentch1`](https://github.com/lentch1) | `rossi` | Penambahan konstanta Read (`JUMLAH_SUBMENU_READ`, `PESAN_DATA_KOSONG`) di `src/data.ts`, implementasi penanganan data kosong (`apakahDataKosong`, `tanganiDataKosong`), serta `tampilkanSemuaPeminjaman()` dalam format tabel rapi menggunakan perulangan `for...of` di `src/fungsi.ts`. |
| 2 | Khuludia Delavita Yuniar Santi | `263140701111059` | [`@delavitaa`](https://github.com/delavitaa) | `delavita` | Implementasi pencarian transaksi berdasarkan ID (`cariPeminjamanById`), tampilan detail lengkap (`tampilkanDetailPeminjaman` yang memanfaatkan `hitungTotalHariPinjam`, `formatKeterlambatan`, dan `hitungDenda`), serta `lihatDetailBerdasarkanId()` termasuk penanganan jika ID tidak ditemukan. |
| 3 | Tri Ardiansyah Putra | `263140701111049` | [`@triardiansyahputra`](https://github.com/triardiansyahputra) | `Tri` | Implementasi sub-menu Read (`validasiPilihanSubMenuRead`, `tampilkanSubMenuRead`, `lihatPeminjaman`), integrasi ke `case 2` di `src/index.ts`, pengujian Read untuk **Screenshot No. 3**, serta pembaruan laporan (Sub-bab 1.5 C, Tabel 3.1, & 3.2). |

---

### 5. Progress 5 — Implementasi Fitur Update dan Delete (4 Desember 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 5) |
|---|---|---|---|---|---|
| 1 | Barhana Rossi Alfian | `263140701111036` | [`@lentch1`](https://github.com/lentch1) | `rossi` | Penambahan konstanta `STATUS_TERSEDIA` di `src/data.ts`, implementasi fungsi validasi Update (`validasiAngkaNonNegatif`, `validasiStatusPinjam`, `normalisasiStatusPinjam`), pencarian indeks menggunakan `findIndex()` (`cariIndeksById`), dan helper `mintaIdValid()`, serta pembaruan `README.md`. |
| 2 | Khuludia Delavita Yuniar Santi | `263140701111059` | [`@delavitaa`](https://github.com/delavitaa) | `delavita` | Implementasi fitur utama Update `ubahPeminjaman(rl)` beserta `mintaTeksOpsional()` di `src/fungsi.ts`: menampilkan nilai lama terlebih dahulu, mendukung melewati kolom dengan menekan **Enter**, tetap memvalidasi kolom yang diubah, dan menangani data kosong / ID tidak ditemukan. |
| 3 | Tri Ardiansyah Putra | `263140701111049` | [`@triardiansyahputra`](https://github.com/triardiansyahputra) | `Tri` | Implementasi fitur Delete `hapusPeminjaman(rl)` dengan konfirmasi tegas `konfirmasiYaTidak()` (`y/n`) dan penghapusan menggunakan `splice()`, integrasi `case 3` & `case 4` di `src/index.ts`, pengujian Update & Delete, serta pembaruan draf laporan `.docx` di [`docs/UAS_T1D_Kelompok-09.docx`](./docs/UAS_T1D_Kelompok-09.docx). |

---

### 6. Progress 6 — Implementasi Fitur Search & Integrasi Materi (7 Desember 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 6) |
|---|---|---|---|---|---|
| 1 | Barhana Rossi Alfian | `263140701111036` | [`@lentch1`](https://github.com/lentch1) | `rossi` | Penambahan interface `KriteriaPencarian` & konstanta `PESAN_HASIL_SEARCH_KOSONG` di `src/data.ts`, implementasi `cocokKataKunci()` (*case-insensitive* pada judul/penulis/peminjam/ID) dan `filterPeminjaman()` menggunakan `.filter()` di `src/fungsi.ts`, serta pembaruan `README.md`. |
| 2 | Khuludia Delavita Yuniar Santi | `263140701111059` | [`@delavitaa`](https://github.com/delavitaa) | `delavita` | Implementasi fungsi interaktif `cariPeminjaman(rl)` di `src/fungsi.ts`: input kata kunci, filter kategori (`KATEGORI_TERSEDIA`), filter status (`Dipinjam`/`Dikembalikan`), validasi filter, penampilan jumlah hasil, dan penanganan hasil kosong/data kosong. |
| 3 | Tri Ardiansyah Putra | `263140701111049` | [`@triardiansyahputra`](https://github.com/triardiansyahputra) | `Tri` | Integrasi `cariPeminjaman(rl)` ke `case 5` menu utama di `src/index.ts`, verifikasi kelengkapan seluruh materi UTS & materi baru, pengujian skenario Search, serta pembaruan Bab I–III pada [`docs/UAS_T1D_Kelompok-09.docx`](./docs/UAS_T1D_Kelompok-09.docx). |

---

### 7. Progress 7 — Finalisasi Program (Code Freeze), Laporan `.docx`, & README Final (11 Desember 2026)

| No. | Nama Anggota | NIM | Akun GitHub | Branch Kerja | Tugas dan Tanggung Jawab (Progress 7) |
|---|---|---|---|---|---|
| 1 | Barhana Rossi Alfian | `263140701111036` | [`@lentch1`](https://github.com/lentch1) | `rossi` / `main` | Menambahkan metadata final, (`NAMA_APLIKASI`, `VERSI_APLIKASI`) di `src/data.ts`, menyempurnakan `validasiKategori()` & `normalisasiKategori()` agar mendukung input nomor (`1`–`7`) maupun nama kategori, melakukan *merge* akhir PR ke `main` (*code freeze*), serta memfinalisasi `README.md`. |
| 2 | Khuludia Delavita Yuniar Santi | `263140701111059` | [`@delavitaa`](https://github.com/delavitaa) | `delavita` | Melakukan *refactoring* kualitas kode (*code freeze*) di `src/fungsi.ts`: menghapus fungsi sementara `tampilkanFiturBelumTersedia`, mengekstrak helper `mintaKategoriOpsional()` & `mintaStatusOpsional()` agar tidak ada duplikasi di Update/Search, menyatukan `konfirmasiYaTidak()` pada Create & Delete, serta memperbarui header versi di `tampilkanMenu()`. |
| 3 | Tri Ardiansyah Putra | `263140701111049` | [`@triardiansyahputra`](https://github.com/triardiansyahputra) | `Tri` | Menjalankan pengujian *end-to-end* seluruh fitur CRUD + Search dan kasus tepi pada `src/index.ts`, memfinalisasi seluruh Bab I–III dan daftar fungsi final pada [`docs/UAS_T1D_Kelompok-09.docx`](./docs/UAS_T1D_Kelompok-09.docx), serta menyiapkan materi presentasi & *live coding* tim. |

---

## B. Proposal & Analisis Awal

### 1. Tema & Deskripsi Masalah
- **Tema:** Sistem Peminjaman Buku di Perpustakaan Berbasis Console (TypeScript).
- **Deskripsi Masalah:** Pengelolaan transaksi peminjaman dan pengembalian buku di perpustakaan memerlukan pencatatan yang rapi agar petugas dapat memantau siapa yang meminjam buku, lama peminjaman, status pengembalian, serta jumlah keterlambatan dengan akurat. Jika dikelola secara manual, perhitungan denda keterlambatan rentan keliru dan pencarian data transaksi membutuhkan waktu lama. Oleh karena itu, dibangun aplikasi berbasis terminal (*command-line*) menggunakan TypeScript yang menyediakan fitur lengkap **CRUD + Search** (`Create`, `Read`, `Update`, `Delete`, dan `Search`) beserta perhitungan denda otomatis.

### 2. Aturan Bisnis & Perhitungan Denda (Fondasi Logika UTS)
Sistem menerapkan aturan perhitungan denda keterlambatan sebagai berikut:

| Status Peminjaman | Kondisi Keterlambatan | Rumus Perhitungan Denda | Keterangan |
|---|---|---|---|
| **Dikembalikan** | `hariTerlambat >= 0` | `Rp 0` | Buku sudah dikembalikan sehingga tidak ada denda berjalan. |
| **Dipinjam** | `hariTerlambat === 0` | `Rp 0` | Tepat waktu (belum melewati batas pinjam). |
| **Dipinjam** | `1 <= hariTerlambat <= 7` | `hariTerlambat * Rp 1.000` | Terlambat ringan (`TARIF_DENDA_PER_HARI = 1000`). |
| **Dipinjam** | `hariTerlambat > 7` | `(hariTerlambat * Rp 1.000) * 2` | Terlambat berat (`> BATAS_DENDA_BERAT`), denda dikali 2x lipat. |

**Daftar Kategori Buku (`KATEGORI_TERSEDIA`):** `Fiksi`, `Teknologi`, `Sastra`, `Sejarah`, `Sains`, `Agama`, `Lainnya`.

---

## C. Desain Struktur Data, Interface Menu, & Arsitektur Fungsi

### 1. Definisi Tipe & Interface Utama (`src/data.ts`)
Seluruh data transaksi peminjaman buku disimpan di memori dalam array `daftarPeminjaman: Peminjaman[]` dengan struktur tipe data berikut:

```typescript
// Tipe khusus untuk status peminjaman (hanya boleh dua nilai ini)
export type StatusPinjam = "Dipinjam" | "Dikembalikan";

// Struktur (entitas) data satu transaksi peminjaman buku
export interface Peminjaman {
  id: number;            // id unik transaksi (contoh: 1, 2, 3)
  judulBuku: string;     // judul buku yang dipinjam
  penulis: string;       // nama penulis buku
  kategori: string;      // kategori buku, mis. Fiksi / Teknologi
  namaPeminjam: string;  // nama anggota yang meminjam
  lamaPinjam: number;    // lama peminjaman dalam hari
  hariTerlambat: number; // jumlah hari keterlambatan, 0 jika tepat waktu
  status: StatusPinjam;  // "Dipinjam" | "Dikembalikan"
}
export interface KriteriaPencarian {
  kataKunci: string;               // kata kunci (judul, penulis, peminjam, atau ID)
  kategoriFilter: string;          // filter kategori buku (kosong = semua kategori)
  statusFilter: StatusPinjam | ""; // filter status (kosong = semua status)
}
```

### 2. Arsitektur Modular & Daftar Fitur
Program dipisah menjadi 3 modul di dalam folder `src/` agar pembagian kerja tim lebih terstruktur:

1. [`src/data.ts`](./src/data.ts) — Definisi tipe `StatusPinjam`, interface `Peminjaman` & `KriteriaPencarian`, konstanta (`NAMA_APLIKASI`, `VERSI_APLIKASI`, `TARIF_DENDA_PER_HARI`, `BATAS_DENDA_BERAT`, `JUMLAH_MENU`, `JUMLAH_SUBMENU_READ`, `PESAN_DATA_KOSONG`, `PESAN_HASIL_SEARCH_KOSONG`, `KATEGORI_TERSEDIA`, `STATUS_TERSEDIA`), dan 5 data awal (`daftarPeminjaman`).
2. [`src/fungsi.ts`](./src/fungsi.ts) — Seluruh fungsi perhitungan, validasi, tampilan, dan operasi CRUD + Search:
   - **Perhitungan & Ringkasan:** `hitungDenda`, `hitungTotalHariPinjam`, `formatKeterlambatan`, `hitungTotalDenda`, `hitungRataRataDenda`, `tampilkanMenu`, `tampilkanRingkasan`.
   - **Validasi & Helper Input:** `validasiPilihanRentang`, `validasiPilihan`, `validasiTeksWajib`, `validasiAngkaPositif`, `validasiAngkaNonNegatif`, `validasiKategori` (mendukung nomor `1`–`7` & nama kategori), `normalisasiKategori`, `validasiStatusPinjam`, `normalisasiStatusPinjam`, `mintaIdValid`, `mintaTeksOpsional`, `mintaKategoriOpsional`, `mintaStatusOpsional`, `konfirmasiYaTidak`.
   - **Create (Menu 1):** `buatIdBaru`, `tambahPeminjaman` (menggunakan `.push()`).
   - **Read (Menu 2):** `apakahDataKosong`, `tanganiDataKosong`, `tampilkanSemuaPeminjaman`, `cariPeminjamanById`, `tampilkanDetailPeminjaman`, `lihatDetailBerdasarkanId`, `lihatPeminjaman`.
   - **Update (Menu 3):** `cariIndeksById` (menggunakan `.findIndex()`), `ubahPeminjaman`.
   - **Delete (Menu 4):** `hapusPeminjaman` (menggunakan `.splice()`).
   - **Search (Menu 5):** `cocokKataKunci` (*case-insensitive*), `filterPeminjaman` (menggunakan `.filter()`), `cariPeminjaman`.
3. [`src/index.ts`](./src/index.ts) — Titik masuk aplikasi (`main()`), perulangan menu utama (`while`), validasi pilihan menu, dan `switch` pemanggil masing-masing fitur.

---

## D. Cara Instalasi & Menjalankan Program

1. **Clone repository:**
   ```bash
   git clone https://github.com/lentch1/Sistem-Peminjaman-Buku-di-Perpus.git
   cd Sistem-Peminjaman-Buku-di-Perpus
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Jalankan aplikasi:**
   ```bash
   npm start
   ```
   *(Atau menggunakan `npm run dev` / `npx tsx src/index.ts`)*

4. **Cek kompilasi TypeScript (opsional):**
   ```bash
   npx tsc --noEmit
   ```

---

## E. Checklist Kelengkapan Fitur & Materi UAS

- **Menu Utama & Kasus Tepi:** Loop `while` sampai memilih `0` (Keluar), validasi pilihan menu tidak valid, penanganan data kosong (`tanganiDataKosong`), penanganan ID tidak ditemukan, serta pesan saat hasil Search kosong.
- **CRUD + Search Lengkap:**
  - **Create:** Input tervalidasi, nomor/nama kategori, ID unik otomatis, konfirmasi `y/n`, simpan dengan `.push()`.
  - **Read:** Tabel seluruh data rapi + detail transaksi berdasarkan ID (total hari pinjam, minggu & hari keterlambatan, dan denda).
  - **Update:** Tampilkan nilai lama terlebih dahulu, tekan `Enter` untuk mempertahankan nilai lama, validasi tetap berjalan pada kolom yang diubah.
  - **Delete:** Tampilkan detail data, konfirmasi tegas `y/n`, hapus dengan `.splice()`.
  - **Search:** Pencarian *case-insensitive* (judul, penulis, peminjam, ID) + filter kategori & status menggunakan `.filter()`.
- **Materi UTS & Materi Baru:** Operator aritmatika (`+`, `-`, `*`, `/`, `%`), perbandingan (`>`, `<`, `>=`, `<=`, `===`, `!==`), logika (`&&`, `||`, `!`), compound (`+=`, `-=`, `*=`, `/=`), seleksi kondisi (`if`, `if/else`, *nested if* 3 tingkat, `switch`), 3 jenis pengulangan (`for`, `while`, `for...of`), operasi array (`push`, `findIndex`, `filter`, `splice`), serta fungsi bertipe dan modularisasi.
