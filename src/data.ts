// ============================================================
// FILE 1 - DATA: Struktur Data, Konstanta, dan Data Awal 
// ============================================================

// Tipe khusus untuk status peminjaman (hanya boleh dua nilai ini)
export type StatusPinjam = "Dipinjam" | "Dikembalikan";

// Struktur (entitas) data satu transaksi peminjaman buku
export interface Peminjaman {
  id: number;            // id unik transaksi (number)
  judulBuku: string;     // judul buku yang dipinjam (string)
  penulis: string;       // nama penulis buku (string)
  kategori: string;      // kategori buku, mis. Fiksi / Teknologi (string)
  namaPeminjam: string;  // nama anggota yang meminjam (string)
  lamaPinjam: number;    // lama peminjaman dalam hari (number)
  hariTerlambat: number; // jumlah hari keterlambatan, 0 jika tepat waktu (number)
  status: StatusPinjam;  // status peminjaman saat ini
}

// ============================================================
// [PROGRESS 7]
// ============================================================
export const NAMA_APLIKASI: string = "PERPUSTAKAAN - SISTEM PEMINJAMAN BUKU";
export const VERSI_APLIKASI: string = "v1.0 (Final)";

// Konstanta (const) untuk nilai tetap yang tidak berubah selama program berjalan
export const TARIF_DENDA_PER_HARI: number = 1000; // denda Rp1.000 per hari terlambat
export const BATAS_DENDA_BERAT: number = 7;       // lebih dari 7 hari dianggap terlambat berat
export const JUMLAH_MENU: number = 5;             // jumlah fitur utama (1 sampai 5)

// ============================================================
// [PROGRESS 4] Konstanta Fitur Read & Penanganan Data Kosong
// ============================================================
export const JUMLAH_SUBMENU_READ: number = 2; // jumlah pilihan sub-menu Read (1 sampai 2)
export const PESAN_DATA_KOSONG: string =
  "\n[INFO] Belum ada data peminjaman buku yang tersimpan.";

// Daftar kategori buku yang tersedia (untuk validasi input)
export const KATEGORI_TERSEDIA: string[] = [
  "Fiksi",
  "Teknologi",
  "Sastra",
  "Sejarah",
  "Sains",
  "Agama",
  "Lainnya",
];

// ============================================================
// [PROGRESS 5 Daftar Status Peminjaman Valid (Fitur Update)
// ============================================================
export const STATUS_TERSEDIA: StatusPinjam[] = ["Dipinjam", "Dikembalikan"];

// ============================================================
// [PROGRESS 6 Struktur Kriteria & Konstanta Fitur Search
// ============================================================
export interface KriteriaPencarian {
  kataKunci: string;              // kata kunci pencarian (judul, penulis, peminjam, atau ID)
  kategoriFilter: string;         // filter kategori buku (kosong berarti semua kategori)
  statusFilter: StatusPinjam | ""; // filter status peminjaman (kosong berarti semua status)
}

export const PESAN_HASIL_SEARCH_KOSONG: string =
  "\n[INFO] Tidak ada data peminjaman yang cocok dengan kriteria pencarian.";

// Array penampung seluruh data peminjaman (disimpan di memori)
// Data awal (seed) berisi 5 data contoh
export const daftarPeminjaman: Peminjaman[] = [
  { id: 1, judulBuku: "Laskar Pelangi", penulis: "Andrea Hirata", kategori: "Fiksi", namaPeminjam: "Rina", lamaPinjam: 7, hariTerlambat: 0, status: "Dikembalikan" },
  { id: 2, judulBuku: "Clean Code", penulis: "Robert C. Martin", kategori: "Teknologi", namaPeminjam: "Budi", lamaPinjam: 14, hariTerlambat: 3, status: "Dipinjam" },
  { id: 3, judulBuku: "Bumi Manusia", penulis: "Pramoedya Ananta Toer", kategori: "Sastra", namaPeminjam: "Sari", lamaPinjam: 7, hariTerlambat: 10, status: "Dipinjam" },
  { id: 4, judulBuku: "Algoritma dan Pemrograman", penulis: "Rinaldi Munir", kategori: "Teknologi", namaPeminjam: "Dimas", lamaPinjam: 14, hariTerlambat: 0, status: "Dipinjam" },
  { id: 5, judulBuku: "Sapiens", penulis: "Yuval Noah Harari", kategori: "Sejarah", namaPeminjam: "Nadia", lamaPinjam: 10, hariTerlambat: 2, status: "Dikembalikan" },
];
