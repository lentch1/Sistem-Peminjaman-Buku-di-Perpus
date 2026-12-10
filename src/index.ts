// ============================================================
// FILE 3 - INDEX: Menu Utama dan Alur Program
// ============================================================

// Mengimpor modul readline bawaan Node.js untuk membaca input dari terminal
import * as readline from "readline/promises";

// Mengimpor data dari file data.ts (Anggota 1)
import { daftarPeminjaman } from "./data";

// Mengimpor fungsi-fungsi dari file fungsi.ts (Anggota 2)
import {
  validasiPilihan,
  tampilkanMenu,
  tampilkanRingkasan,
  tambahPeminjaman,
  
  // [PROGRESS 4] Impor fitur Read
  lihatPeminjaman,
  // [PROGRESS 5 - ANGGOTA 3] Impor fitur Update dan Delete
  ubahPeminjaman,
  hapusPeminjaman,
  // [PROGRESS 6 - ANGGOTA 3] Impor fitur Search
  cariPeminjaman,
} from "./fungsi";

// ============================================================
// MENU UTAMA (PERULANGAN SAMPAI PENGGUNA MEMILIH KELUAR)
// [PROGRESS 7] Finalisasi alur menu utama (CRUD + Search)
// ============================================================

async function main(): Promise<void> {
  // Membuat antarmuka untuk membaca input dari keyboard
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  let berjalan: boolean = true; // penanda perulangan menu; false = keluar program

  // Perulangan while: menu tampil terus sampai pengguna memilih 0 (Keluar)
  while (berjalan) {
    tampilkanRingkasan(daftarPeminjaman); // tampilkan ringkasan data
    tampilkanMenu();                      // tampilkan daftar menu

    const input: string = await rl.question("Pilih menu (0-5): "); // baca pilihan

    // Jika input tidak valid, tampilkan pesan lalu ulangi menu (tanpa menghentikan program)
    if (!validasiPilihan(input)) {
      console.log("\n[ERROR] Pilihan tidak valid! Masukkan angka 0 sampai 5.");
      continue; // lompat ke awal perulangan
    }

    const pilihan: number = Number(input); // ubah teks pilihan menjadi angka

    // Percabangan switch untuk menentukan fitur yang dijalankan
    switch (pilihan) {
      case 1:
        // FITUR CREATE (Progress 3) - memanggil fungsi dari fungsi.ts
        await tambahPeminjaman(rl);
        break;
      case 2:
        // [PROGRESS 4 - ANGGOTA 3] FITUR READ (Progress 4) - memanggil fungsi dari fungsi.ts
        await lihatPeminjaman(rl);
        break;
      case 3:
        // [PROGRESS 5 - ANGGOTA 3] FITUR UPDATE (Progress 5)
        await ubahPeminjaman(rl);
        break;
      case 4:
        // [PROGRESS 5 - ANGGOTA 3] FITUR DELETE (Progress 5)
        await hapusPeminjaman(rl);
        break;
      case 5:
        // [PROGRESS 6 - ANGGOTA 3] FITUR SEARCH (Progress 6)
        await cariPeminjaman(rl);
        break;
      case 0:
        berjalan = false; // hentikan perulangan menu
        console.log("\nTerima kasih telah menggunakan aplikasi. Sampai jumpa!");
        break;
      default:
        // Cadangan: seharusnya tidak tercapai karena sudah divalidasi
        console.log("\n[ERROR] Menu tidak dikenali.");
    }
  }

  rl.close(); // tutup antarmuka input setelah perulangan selesai
}

// Menjalankan program fitur utama
main();

