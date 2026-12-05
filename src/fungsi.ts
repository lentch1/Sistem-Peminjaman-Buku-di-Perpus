// ============================================================
// FILE 2 - FUNGSI: Fungsi Utilitas, Validasi, dan Fitur CRUD
// ============================================================

// Mengimpor tipe dan data dari file data.ts
import {
  StatusPinjam,
  Peminjaman,
  KriteriaPencarian,
  TARIF_DENDA_PER_HARI,
  BATAS_DENDA_BERAT,
  JUMLAH_MENU,
  JUMLAH_SUBMENU_READ,
  PESAN_DATA_KOSONG,
  PESAN_HASIL_SEARCH_KOSONG,
  KATEGORI_TERSEDIA,
  STATUS_TERSEDIA,
  daftarPeminjaman,
} from "./data";

// Mengimpor Modul readline untuk membaca input di fungsi Create
import * as readline from "readline/promises";

// ============================================================
// FUNGSI PERHITUNGAN (PARAMETER DAN RETURN TYPE JELAS)
// ============================================================

// Fungsi (ada parameter + return number): Menghitung denda keterlambatan
export function hitungDenda(hariTerlambat: number, status: StatusPinjam): number {
  let denda: number = 0; // let karena nilainya berubah-ubah

  // Nested if tingkat 1: denda hanya dihitung jika buku masih dipinjam
  if (status === "Dipinjam") {
    // Nested if tingkat 2: cek apakah ada keterlambatan
    if (hariTerlambat > 0) {
      denda += hariTerlambat * TARIF_DENDA_PER_HARI; // compound += dan aritmatika *
      // Nested if tingkat 3: keterlambatan berat dikenai denda dua kali lipat
      if (hariTerlambat > BATAS_DENDA_BERAT) {
        denda *= 2; // compound *=
      }
    }
  }
  return denda;
}

// Fungsi (ada 2 parameter + return number): Menghitung total hari buku berada di peminjam
// (disiapkan untuk fitur Read pada Progress 4)
export function hitungTotalHariPinjam(lamaPinjam: number, hariTerlambat: number): number {
  return lamaPinjam + hariTerlambat; // aritmatika + (penjumlahan)
}

// Fungsi (ada parameter + return string): Mengubah jumlah hari menjadi teks minggu dan hari
// (disiapkan untuk fitur Read pada Progress 4)
export function formatKeterlambatan(hari: number): string {
  // Jika jumlah hari negatif, data dianggap tidak valid
  if (hari < 0) {
    return "Data tidak valid";
  }
  const minggu: number = Math.floor(hari / 7); // aritmatika / (pembagian)
  const sisaHari: number = hari % 7;           // aritmatika % (sisa bagi)
  return `${minggu} minggu ${sisaHari} hari`;
}

// ============================================================
// FUNGSI VALIDASI
// ============================================================

// Fungsi pembantu (ada 3 parameter + return boolean): Memeriksa apakah input angka bulat berada pada rentang tertentu
export function validasiPilihanRentang(
  input: string,
  batasBawah: number,
  batasAtas: number
): boolean {
  // Jika input kosong (setelah spasi dibuang), pilihan tidak valid
  if (input.trim() === "") {
    return false;
  }

  const angka: number = Number(input); // ubah teks menjadi angka

  // Jika bukan angka (NaN) ATAU bukan bilangan bulat, pilihan tidak valid (operator || dan !)
  if (Number.isNaN(angka) || !Number.isInteger(angka)) {
    return false;
  }

  // Pilihan valid jika berada di rentang batasBawah sampai batasAtas (operator &&)
  if (angka >= batasBawah && angka <= batasAtas) {
    return true;
  }
  return false;
}

// Fungsi (ada parameter + return boolean): Memeriksa apakah input menu valid
export function validasiPilihan(input: string): boolean {
  return validasiPilihanRentang(input, 0, JUMLAH_MENU);
}

// Fungsi (ada parameter + return boolean): validasi input teks tidak boleh kosong
export function validasiTeksWajib(input: string): boolean {
  // Teks dianggap tidak valid jika kosong atau hanya spasi
  if (input.trim() === "") {
    return false;
  }
  return true;
}

// Fungsi (ada parameter + return boolean): validasi input angka (harus bilangan bulat positif)
export function validasiAngkaPositif(input: string): boolean {
  // Cek apakah kosong
  if (input.trim() === "") {
    return false;
  }
  const angka: number = Number(input);
  // Harus berupa angka, bilangan bulat, dan lebih besar dari 0
  if (Number.isNaN(angka) || !Number.isInteger(angka) || angka <= 0) {
    return false;
  }
  return true;
}

// Fungsi (ada parameter + return boolean): validasi kategori buku (harus ada di daftar)
export function validasiKategori(input: string): boolean {
  // Cek apakah input kosong
  if (input.trim() === "") {
    return false;
  }
  // Periksa apakah input (tanpa memperhatikan huruf besar/kecil) ada di daftar kategori
  for (const kategori of KATEGORI_TERSEDIA) {
    if (kategori.toLowerCase() === input.trim().toLowerCase()) {
      return true; // kategori ditemukan
    }
  }
  return false; // kategori tidak ditemukan
}

// Fungsi (ada parameter + return string): menormalisasi input kategori ke format yang benar
export function normalisasiKategori(input: string): string {
  for (const kategori of KATEGORI_TERSEDIA) {
    if (kategori.toLowerCase() === input.trim().toLowerCase()) {
      return kategori; // kembalikan format yang benar (huruf kapital di awal)
    }
  }
  return input.trim(); // fallback: kembalikan apa adanya
}

// ============================================================
// FUNGSI PERHITUNGAN AGREGAT
// ============================================================

// Fungsi (ada parameter + return number): menghitung total denda seluruh data
export function hitungTotalDenda(data: Peminjaman[]): number {
  let total: number = 0;
  // Perulangan for...of untuk menelusuri setiap data pada array
  for (const item of data) {
    total += hitungDenda(item.hariTerlambat, item.status); // compound +=
  }
  return total;
}

// Fungsi (ada parameter + return number): menghitung rata-rata denda per data
export function hitungRataRataDenda(data: Peminjaman[]): number {
  let rata: number = hitungTotalDenda(data); // mulai dari total denda
  // Jika data tidak kosong (!== 0), bagi total dengan jumlah data
  if (data.length !== 0) {
    rata /= data.length; // compound /=
  }
  return rata;
}

// ============================================================
// FUNGSI TAMPILAN
// ============================================================

// Fungsi (tanpa parameter + tanpa return/void): menampilkan daftar menu utama
export function tampilkanMenu(): void {
  console.log("\n==============================================");
  console.log("   PERPUSTAKAAN - SISTEM PEMINJAMAN BUKU");
  console.log("==============================================");
  console.log("1. Tambah Data Peminjaman  (Create)");
  console.log("2. Lihat Data Peminjaman   (Read)");
  console.log("3. Ubah Data Peminjaman    (Update)");
  console.log("4. Hapus Data Peminjaman   (Delete)");
  console.log("5. Cari Data Peminjaman    (Search)");
  console.log("0. Keluar");
  console.log("----------------------------------------------");
}

// Fungsi (ada parameter + void): menampilkan ringkasan singkat data di atas menu
export function tampilkanRingkasan(data: Peminjaman[]): void {
  let jumlahDipinjam: number = data.length; // anggap semua masih dipinjam dulu

  // Perulangan for...of: kurangi hitungan untuk setiap buku yang sudah dikembalikan
  for (const item of data) {
    if (item.status === "Dikembalikan") {
      jumlahDipinjam -= 1; // compound -=
    }
  }

  const sudahKembali: number = data.length - jumlahDipinjam; // aritmatika -
  console.log(`Total data: ${data.length} | Dipinjam: ${jumlahDipinjam} | Dikembalikan: ${sudahKembali}`);
  console.log(`Total denda berjalan: Rp${hitungTotalDenda(data)} | Rata-rata: Rp${hitungRataRataDenda(data).toFixed(0)}`);
}

// Fungsi (ada parameter + void): pesan sementara untuk fitur yang belum dibuat
export function tampilkanFiturBelumTersedia(namaFitur: string, progressKe: number): void {
  console.log(`\n[INFO] Fitur ${namaFitur} akan diimplementasikan pada Progress ${progressKe}.`);
}

// ============================================================
// FITUR CREATE - Tambah Data Peminjaman (Progress 3)
// ============================================================

// Fungsi (ada parameter + return number): menghasilkan id baru berdasarkan id tertinggi + 1
function buatIdBaru(data: Peminjaman[]): number {
  let idTertinggi: number = 0;
  // Perulangan for...of untuk mencari id tertinggi di array
  for (const item of data) {
    if (item.id > idTertinggi) {
      idTertinggi = item.id; // simpan id tertinggi yang ditemukan
    }
  }
  return idTertinggi + 1; // id baru = id tertinggi + 1
}

// Fungsi (void): menampilkan daftar kategori yang tersedia
function tampilkanDaftarKategori(): void {
  console.log("\nKategori yang tersedia:");
  // Perulangan for biasa (dengan index) untuk menampilkan nomor urut
  for (let i: number = 0; i < KATEGORI_TERSEDIA.length; i++) {
    console.log(`  ${i + 1}. ${KATEGORI_TERSEDIA[i]}`);
  }
}

// Fungsi utama Create (async karena perlu menunggu input pengguna)
// Parameter: rl (interface readline) agar bisa membaca input
// Return: Promise<void> karena async
export async function tambahPeminjaman(rl: readline.Interface): Promise<void> {
  console.log("\n---------- TAMBAH DATA PEMINJAMAN ----------");

  // --- Input Judul Buku (validasi: tidak boleh kosong) ---
  let judulBuku: string = "";
  let judulValid: boolean = false;
  while (!judulValid) {
    judulBuku = await rl.question("Judul Buku       : ");
    if (!validasiTeksWajib(judulBuku)) {
      console.log("[ERROR] Judul buku tidak boleh kosong!");
    } else {
      judulValid = true; // keluar dari perulangan
    }
  }

  // --- Input Penulis (validasi: tidak boleh kosong) ---
  let penulis: string = "";
  let penulisValid: boolean = false;
  while (!penulisValid) {
    penulis = await rl.question("Penulis          : ");
    if (!validasiTeksWajib(penulis)) {
      console.log("[ERROR] Nama penulis tidak boleh kosong!");
    } else {
      penulisValid = true;
    }
  }

  // --- Input Kategori (validasi: harus ada di daftar kategori) ---
  let kategori: string = "";
  let kategoriValid: boolean = false;
  tampilkanDaftarKategori(); // tampilkan pilihan kategori
  while (!kategoriValid) {
    kategori = await rl.question("Kategori         : ");
    if (!validasiKategori(kategori)) {
      console.log("[ERROR] Kategori tidak valid! Pilih dari daftar di atas.");
    } else {
      kategori = normalisasiKategori(kategori); // ubah ke format yang benar
      kategoriValid = true;
    }
  }

  // --- Input Nama Peminjam (validasi: tidak boleh kosong) ---
  let namaPeminjam: string = "";
  let namaValid: boolean = false;
  while (!namaValid) {
    namaPeminjam = await rl.question("Nama Peminjam    : ");
    if (!validasiTeksWajib(namaPeminjam)) {
      console.log("[ERROR] Nama peminjam tidak boleh kosong!");
    } else {
      namaValid = true;
    }
  }

  // --- Input Lama Pinjam dalam hari (validasi: harus angka positif) ---
  let lamaPinjam: number = 0;
  let lamaValid: boolean = false;
  while (!lamaValid) {
    const inputLama: string = await rl.question("Lama Pinjam (hari): ");
    if (!validasiAngkaPositif(inputLama)) {
      console.log("[ERROR] Lama pinjam harus berupa angka bulat lebih dari 0!");
    } else {
      lamaPinjam = Number(inputLama); // konversi string ke number
      lamaValid = true;
    }
  }

  // --- Buat id baru otomatis ---
  const idBaru: number = buatIdBaru(daftarPeminjaman);

  // --- Buat objek peminjaman baru ---
  const dataBaru: Peminjaman = {
    id: idBaru,
    judulBuku: judulBuku.trim(),
    penulis: penulis.trim(),
    kategori: kategori,
    namaPeminjam: namaPeminjam.trim(),
    lamaPinjam: lamaPinjam,
    hariTerlambat: 0,          // baru dipinjam, belum ada keterlambatan
    status: "Dipinjam",        // status awal selalu "Dipinjam"
  };

  // --- Konfirmasi sebelum menyimpan ---
  console.log("\n--- Ringkasan Data Baru ---");
  console.log(`  ID             : ${dataBaru.id}`);
  console.log(`  Judul Buku     : ${dataBaru.judulBuku}`);
  console.log(`  Penulis        : ${dataBaru.penulis}`);
  console.log(`  Kategori       : ${dataBaru.kategori}`);
  console.log(`  Nama Peminjam  : ${dataBaru.namaPeminjam}`);
  console.log(`  Lama Pinjam    : ${dataBaru.lamaPinjam} hari`);
  console.log(`  Status         : ${dataBaru.status}`);

  const konfirmasi: string = await rl.question("\nSimpan data ini? (y/n): ");

  // Percabangan: hanya simpan jika pengguna menjawab 'y' atau 'Y'
  if (konfirmasi.trim().toLowerCase() === "y") {
    // Tambahkan ke array menggunakan push
    daftarPeminjaman.push(dataBaru);
    console.log(`\n[SUKSES] Data peminjaman #${dataBaru.id} berhasil ditambahkan!`);
  } else {
    console.log("\n[INFO] Penambahan data dibatalkan.");
  }
}

// [PROGRESS 4 - Penanganan Data Kosong & Tampil Seluruh Data dalam Tabel]

// Fungsi (ada parameter + return boolean): Memeriksa apakah array data kosong
export function apakahDataKosong(data: Peminjaman[]): boolean {
  return data.length === 0;
}

// Fungsi (ada parameter + return boolean): Menangani kondisi data kosong dengan pesan standar
// Mengembalikan true jika data kosong (agar pemanggil dapat langsung berhenti/kembali)
export function tanganiDataKosong(data: Peminjaman[]): boolean {
  if (apakahDataKosong(data)) {
    console.log(PESAN_DATA_KOSONG);
    console.log("Silakan tambah data terlebih dahulu melalui menu 1 (Create).");
    return true;
  }
  return false;
}

// Fungsi pembantu (ada 2 parameter + return string): Memotong teks panjang agar kolom tabel tetap rapi
function potongTeks(teks: string, panjangMaks: number): string {
  if (teks.length <= panjangMaks) {
    return teks;
  }
  return teks.slice(0, panjangMaks - 3) + "...";
}

// Fungsi (ada parameter + void): Menampilkan seluruh data peminjaman dalam bentuk tabel
export function tampilkanSemuaPeminjaman(data: Peminjaman[]): void {
  console.log("\n==================== DAFTAR SELURUH PEMINJAMAN ====================");

  // Penanganan data kosong sebelum menampilkan tabel
  if (tanganiDataKosong(data)) {
    return;
  }

  const garisPemisah: string =
    "+----+--------------------------+--------------+-----------+--------+--------+--------------+------------+";
  console.log(garisPemisah);
  console.log(
    "| " +
      "ID".padEnd(2) +
      " | " +
      "Judul Buku".padEnd(24) +
      " | " +
      "Peminjam".padEnd(12) +
      " | " +
      "Kategori".padEnd(9) +
      " | " +
      "Lama".padEnd(6) +
      " | " +
      "Telat".padEnd(6) +
      " | " +
      "Status".padEnd(12) +
      " | " +
      "Denda".padEnd(10) +
      " |"
  );
  console.log(garisPemisah);

  // Perulangan for...of untuk mencetak setiap baris data peminjaman
  for (const item of data) {
    const denda: number = hitungDenda(item.hariTerlambat, item.status);
    const teksDenda: string = `Rp${denda}`;
    const teksLama: string = `${item.lamaPinjam} hr`;
    const teksTelat: string = `${item.hariTerlambat} hr`;

    console.log(
      "| " +
        String(item.id).padEnd(2) +
        " | " +
        potongTeks(item.judulBuku, 24).padEnd(24) +
        " | " +
        potongTeks(item.namaPeminjam, 12).padEnd(12) +
        " | " +
        potongTeks(item.kategori, 9).padEnd(9) +
        " | " +
        teksLama.padEnd(6) +
        " | " +
        teksTelat.padEnd(6) +
        " | " +
        item.status.padEnd(12) +
        " | " +
        teksDenda.padEnd(10) +
        " |"
    );
  }

  console.log(garisPemisah);
  console.log(
    `Total data: ${data.length} transaksi | Total denda berjalan: Rp${hitungTotalDenda(data)}`
  );
}

// ------------------------------------------------------------
// Pencarian data berdasarkan ID & tampil detail lengkap

// Fungsi (ada 2 parameter + return Peminjaman | undefined): Mencari satu data berdasarkan ID
export function cariPeminjamanById(
  data: Peminjaman[],
  id: number
): Peminjaman | undefined {
  // Perulangan for...of untuk menelusuri array satu per satu
  for (const item of data) {
    if (item.id === id) {
      return item; // data ditemukan
    }
  }
  return undefined; // data dengan ID tersebut tidak ditemukan
}

// Fungsi (ada parameter + return string): Menentukan keterangan tingkat keterlambatan
function keteranganKeterlambatan(item: Peminjaman): string {
  if (item.hariTerlambat === 0) {
    return "Tepat waktu";
  }
  if (item.hariTerlambat > BATAS_DENDA_BERAT) {
    return `Terlambat berat (>${BATAS_DENDA_BERAT} hari, tarif denda 2x lipat)`;
  }
  return "Terlambat ringan";
}

// Fungsi (ada parameter + void): Menampilkan detail lengkap satu transaksi peminjaman
export function tampilkanDetailPeminjaman(item: Peminjaman): void {
  const totalHari: number = hitungTotalHariPinjam(item.lamaPinjam, item.hariTerlambat);
  const teksKeterlambatan: string = formatKeterlambatan(item.hariTerlambat);
  const denda: number = hitungDenda(item.hariTerlambat, item.status);

  console.log("\n---------- DETAIL DATA PEMINJAMAN ----------");
  console.log(`  ID Peminjaman      : #${item.id}`);
  console.log(`  Judul Buku         : ${item.judulBuku}`);
  console.log(`  Penulis            : ${item.penulis}`);
  console.log(`  Kategori           : ${item.kategori}`);
  console.log(`  Nama Peminjam      : ${item.namaPeminjam}`);
  console.log(`  Lama Pinjam        : ${item.lamaPinjam} hari`);
  console.log(`  Hari Terlambat     : ${item.hariTerlambat} hari (${teksKeterlambatan})`);
  console.log(`  Total Hari Pinjam  : ${totalHari} hari`);
  console.log(`  Status             : ${item.status}`);
  console.log(`  Keterangan         : ${keteranganKeterlambatan(item)}`);
  console.log(`  Denda              : Rp${denda}`);
  console.log("--------------------------------------------");
}

// Fungsi utama Detail by ID (async karena membaca input ID dari pengguna)
export async function lihatDetailBerdasarkanId(
  rl: readline.Interface,
  data: Peminjaman[]
): Promise<void> {
  console.log("\n---------- LIHAT DETAIL BERDASARKAN ID ----------");

  // Penanganan data kosong sebelum meminta input ID
  if (tanganiDataKosong(data)) {
    return;
  }

  let idDicari: number = await mintaIdValid(rl, "Masukkan ID Peminjaman: ");

  const hasil: Peminjaman | undefined = cariPeminjamanById(data, idDicari);

  // Seleksi kondisi: tangani jika ID tidak ditemukan
  if (hasil === undefined) {
    console.log(`\n[INFO] Data peminjaman dengan ID #${idDicari} tidak ditemukan.`);
    return;
  }

  tampilkanDetailPeminjaman(hasil);
}

// ------------------------------------------------------------
// Sub-menu Read & integrasi ke menu utama (src/index.ts)

// Fungsi (ada parameter + return boolean): Memvalidasi pilihan sub-menu Read (0 sampai JUMLAH_SUBMENU_READ)
export function validasiPilihanSubMenuRead(input: string): boolean {
  return validasiPilihanRentang(input, 0, JUMLAH_SUBMENU_READ);
}

// Fungsi (void): Menampilkan daftar pilihan pada sub-menu Read
export function tampilkanSubMenuRead(): void {
  console.log("\n---------- MENU LIHAT DATA (READ) ----------");
  console.log("1. Tampilkan Seluruh Data Peminjaman");
  console.log("2. Tampilkan Detail Berdasarkan ID");
  console.log("0. Kembali ke Menu Utama");
  console.log("--------------------------------------------");
}

// Fungsi utama Read (async karena menggunakan perulangan sub-menu interaktif)
export async function lihatPeminjaman(rl: readline.Interface): Promise<void> {
  // Penanganan data kosong langsung di awal fitur Read
  if (tanganiDataKosong(daftarPeminjaman)) {
    return;
  }

  let diSubMenu: boolean = true;

  // Perulangan while agar pengguna dapat melihat beberapa data sebelum kembali ke menu utama
  while (diSubMenu) {
    tampilkanSubMenuRead();
    const input: string = await rl.question("Pilih sub-menu Read (0-2): ");

    if (!validasiPilihanSubMenuRead(input)) {
      console.log("\n[ERROR] Pilihan tidak valid! Masukkan angka 0 sampai 2.");
      continue;
    }

    const pilihan: number = Number(input);

    switch (pilihan) {
      case 1:
        tampilkanSemuaPeminjaman(daftarPeminjaman);
        break;
      case 2:
        await lihatDetailBerdasarkanId(rl, daftarPeminjaman);
        break;
      case 0:
        diSubMenu = false;
        break;
      default:
        console.log("\n[ERROR] Sub-menu tidak dikenali.");
    }
  }
}

// ============================================================
// FITUR UPDATE & DELETE - Ubah dan Hapus Data (Progress 5)
// ------------------------------------------------------------
// [PROGRESS 5]
// Validasi angka non-negatif, validasi status, input ID valid, dan cariIndeksById
// ------------------------------------------------------------

// Fungsi (ada parameter + return boolean): Validasi angka bulat >= 0 (untuk hari terlambat)
export function validasiAngkaNonNegatif(input: string): boolean {
  if (input.trim() === "") {
    return false;
  }
  const angka: number = Number(input);
  // Harus berupa angka, bilangan bulat, dan tidak negatif (>= 0)
  if (Number.isNaN(angka) || !Number.isInteger(angka) || angka < 0) {
    return false;
  }
  return true;
}

// Fungsi (ada parameter + return boolean): Validasi input status ("Dipinjam"/"Dikembalikan" atau "1"/"2")
export function validasiStatusPinjam(input: string): boolean {
  const bersih: string = input.trim().toLowerCase();
  if (bersih === "1" || bersih === "2") {
    return true;
  }
  for (const status of STATUS_TERSEDIA) {
    if (status.toLowerCase() === bersih) {
      return true;
    }
  }
  return false;
}

// Fungsi (ada parameter + return StatusPinjam): Menormalisasi input status menjadi tipe StatusPinjam
export function normalisasiStatusPinjam(input: string): StatusPinjam {
  const bersih: string = input.trim().toLowerCase();
  if (bersih === "1" || bersih === "dipinjam") {
    return "Dipinjam";
  }
  return "Dikembalikan";
}

// Fungsi (ada 2 parameter + return number): Mencari indeks data di array menggunakan findIndex
export function cariIndeksById(data: Peminjaman[], id: number): number {
  return data.findIndex((item: Peminjaman) => item.id === id);
}

// Fungsi pembantu (async): Meminta input ID bilangan bulat positif secara berulang sampai valid
export async function mintaIdValid(
  rl: readline.Interface,
  pesanPrompt: string
): Promise<number> {
  let idValid: boolean = false;
  let idHasil: number = 0;

  while (!idValid) {
    const inputId: string = await rl.question(pesanPrompt);
    if (!validasiAngkaPositif(inputId)) {
      console.log("[ERROR] ID harus berupa angka bulat positif (lebih dari 0)!");
    } else {
      idHasil = Number(inputId);
      idValid = true;
    }
  }
  return idHasil;
}
// ------------------------------------------------------------
// [PROGRESS 5]
// Implementasi fitur Update (ubahPeminjaman) dengan melewati kolom kosong
// ------------------------------------------------------------

// Fungsi pembantu (async): Membaca input teks opsional (Enter = pertahankan nilai lama)
async function mintaTeksOpsional(
  rl: readline.Interface,
  label: string,
  nilaiLama: string,
  pesanError: string
): Promise<string> {
  while (true) {
    const input: string = await rl.question(`${label} [${nilaiLama}]: `);
    if (input === "") {
      return nilaiLama; // lewati perubahan jika pengguna hanya menekan Enter
    }
    if (!validasiTeksWajib(input)) {
      console.log(pesanError);
    } else {
      return input.trim();
    }
  }
}

// Fungsi utama Update (async): Mengubah data peminjaman berdasarkan ID
export async function ubahPeminjaman(rl: readline.Interface): Promise<void> {
  console.log("\n---------- UBAH DATA PEMINJAMAN ----------");

  // Penanganan data kosong sebelum mencari ID
  if (tanganiDataKosong(daftarPeminjaman)) {
    return;
  }

  const idDicari: number = await mintaIdValid(rl, "Masukkan ID Peminjaman yang akan diubah: ");
  const indeks: number = cariIndeksById(daftarPeminjaman, idDicari);

  // Penanganan jika ID tidak ditemukan
  if (indeks === -1) {
    console.log(`\n[INFO] Data peminjaman dengan ID #${idDicari} tidak ditemukan.`);
    return;
  }

  const dataLama: Peminjaman = daftarPeminjaman[indeks];

  // Tampilkan nilai lama terlebih dahulu sebelum mengubah
  console.log("\nData saat ini:");
  tampilkanDetailPeminjaman(dataLama);
  console.log("Masukkan nilai baru, atau tekan Enter untuk mempertahankan nilai lama.\n");

  // --- Input Judul Buku, Penulis, Kategori, Nama Peminjam ---
  const judulBaru: string = await mintaTeksOpsional(
    rl,
    "Judul Buku",
    dataLama.judulBuku,
    "[ERROR] Judul buku tidak boleh hanya berisi spasi!"
  );

  const penulisBaru: string = await mintaTeksOpsional(
    rl,
    "Penulis",
    dataLama.penulis,
    "[ERROR] Nama penulis tidak boleh hanya berisi spasi!"
  );

  tampilkanDaftarKategori();
  let kategoriBaru: string = dataLama.kategori;
  let kategoriValid: boolean = false;
  while (!kategoriValid) {
    const inputKategori: string = await rl.question(`Kategori [${dataLama.kategori}]: `);
    if (inputKategori === "") {
      kategoriValid = true; // pertahankan kategori lama
    } else if (!validasiKategori(inputKategori)) {
      console.log("[ERROR] Kategori tidak valid! Pilih dari daftar di atas atau tekan Enter.");
    } else {
      kategoriBaru = normalisasiKategori(inputKategori);
      kategoriValid = true;
    }
  }

  const namaPeminjamBaru: string = await mintaTeksOpsional(
    rl,
    "Nama Peminjam",
    dataLama.namaPeminjam,
    "[ERROR] Nama peminjam tidak boleh hanya berisi spasi!"
  );

  // --- Input Lama Pinjam (opsional, jika diisi harus angka bulat > 0) ---
  let lamaPinjamBaru: number = dataLama.lamaPinjam;
  let lamaValid: boolean = false;
  while (!lamaValid) {
    const inputLama: string = await rl.question(`Lama Pinjam (hari) [${dataLama.lamaPinjam}]: `);
    if (inputLama === "") {
      lamaValid = true;
    } else if (!validasiAngkaPositif(inputLama)) {
      console.log("[ERROR] Lama pinjam harus berupa angka bulat lebih dari 0!");
    } else {
      lamaPinjamBaru = Number(inputLama);
      lamaValid = true;
    }
  }

  // --- Input Hari Terlambat (opsional, jika diisi harus angka bulat >= 0) ---
  let hariTerlambatBaru: number = dataLama.hariTerlambat;
  let terlambatValid: boolean = false;
  while (!terlambatValid) {
    const inputTerlambat: string = await rl.question(
      `Hari Terlambat [${dataLama.hariTerlambat}]: `
    );
    if (inputTerlambat === "") {
      terlambatValid = true;
    } else if (!validasiAngkaNonNegatif(inputTerlambat)) {
      console.log("[ERROR] Hari terlambat harus berupa angka bulat 0 atau lebih!");
    } else {
      hariTerlambatBaru = Number(inputTerlambat);
      terlambatValid = true;
    }
  }

  // --- Input Status Peminjaman (opsional, jika diisi harus Dipinjam / Dikembalikan) ---
  let statusBaru: StatusPinjam = dataLama.status;
  let statusValid: boolean = false;
  while (!statusValid) {
    const inputStatus: string = await rl.question(
      `Status (1. Dipinjam / 2. Dikembalikan) [${dataLama.status}]: `
    );
    if (inputStatus === "") {
      statusValid = true;
    } else if (!validasiStatusPinjam(inputStatus)) {
      console.log("[ERROR] Status tidak valid! Ketik 1, 2, Dipinjam, atau Dikembalikan.");
    } else {
      statusBaru = normalisasiStatusPinjam(inputStatus);
      statusValid = true;
    }
  }

  // Bentuk objek hasil pembaruan dengan ID tetap sama
  const dataBaru: Peminjaman = {
    id: dataLama.id,
    judulBuku: judulBaru,
    penulis: penulisBaru,
    kategori: kategoriBaru,
    namaPeminjam: namaPeminjamBaru,
    lamaPinjam: lamaPinjamBaru,
    hariTerlambat: hariTerlambatBaru,
    status: statusBaru,
  };

  // Simpan perubahan pada indeks yang ditemukan
  daftarPeminjaman[indeks] = dataBaru;
  console.log(`\n[SUKSES] Data peminjaman #${dataBaru.id} berhasil diperbarui!`);
  tampilkanDetailPeminjaman(dataBaru);
}

// ------------------------------------------------------------
// [PROGRESS 5]
// Implementasi fitur Delete (hapusPeminjaman) dengan konfirmasi Y/N & splice()
// ------------------------------------------------------------

// Fungsi pembantu (async): Meminta konfirmasi ya/tidak secara tegas (hanya menerima y atau n)
async function konfirmasiYaTidak(
  rl: readline.Interface,
  pertanyaan: string
): Promise<boolean> {
  while (true) {
    const jawaban: string = (await rl.question(pertanyaan)).trim().toLowerCase();
    if (jawaban === "y") {
      return true;
    }
    if (jawaban === "n") {
      return false;
    }
    console.log("[ERROR] Masukkan huruf 'y' untuk Ya atau 'n' untuk Tidak.");
  }
}

// Fungsi utama Delete (async): Menghapus data peminjaman berdasarkan ID dengan konfirmasi Y/N
export async function hapusPeminjaman(rl: readline.Interface): Promise<void> {
  console.log("\n---------- HAPUS DATA PEMINJAMAN ----------");

  // Penanganan data kosong sebelum mencari ID
  if (tanganiDataKosong(daftarPeminjaman)) {
    return;
  }

  const idDicari: number = await mintaIdValid(rl, "Masukkan ID Peminjaman yang akan dihapus: ");
  const indeks: number = cariIndeksById(daftarPeminjaman, idDicari);

  // Penanganan jika ID tidak ditemukan
  if (indeks === -1) {
    console.log(`\n[INFO] Data peminjaman dengan ID #${idDicari} tidak ditemukan.`);
    return;
  }

  // Tampilkan data yang akan dihapus agar pengguna yakin
  console.log("\nData yang akan dihapus:");
  tampilkanDetailPeminjaman(daftarPeminjaman[indeks]);

  const setuju: boolean = await konfirmasiYaTidak(
    rl,
    "Apakah Anda yakin ingin menghapus data ini? (y/n): "
  );

  if (setuju) {
    // Hapus 1 elemen pada posisi indeks menggunakan metode array splice()
    daftarPeminjaman.splice(indeks, 1);
    console.log(`\n[SUKSES] Data peminjaman #${idDicari} berhasil dihapus!`);
  } else {
    console.log("\n[INFO] Penghapusan data dibatalkan.");
  }
}

// ============================================================
// FITUR SEARCH - Cari Data Peminjaman (Progress 6)
// Dibagi menjadi 3 bagian untuk 3 anggota tim:
//   - [PROGRESS 6 - ANGGOTA 1]: Struktur Kriteria, Pencocokan Case-Insensitive, & filter()
//   - [PROGRESS 6 - ANGGOTA 2]: Antarmuka Input Filter & Tampilan Hasil Search
//   - [PROGRESS 6 - ANGGOTA 3]: Integrasi Menu Utama (src/index.ts), README, & Laporan
// ============================================================

// ------------------------------------------------------------
// [PROGRESS 6 - ANGGOTA 1]
// Tugas: Fungsi pencocokan kata kunci (case-insensitive) dan penyaringan array dengan filter()
// ------------------------------------------------------------

// Fungsi (ada 2 parameter + return boolean): Mencocokkan kata kunci pada judul, penulis, peminjam, atau ID
export function cocokKataKunci(item: Peminjaman, kataKunci: string): boolean {
  const kunci: string = kataKunci.trim().toLowerCase();
  if (kunci === "") {
    return true; // jika kata kunci kosong, cocok dengan semua data
  }

  // Pencarian tidak sensitif huruf besar/kecil (case-insensitive) dengan operator ||
  return (
    item.judulBuku.toLowerCase().includes(kunci) ||
    item.penulis.toLowerCase().includes(kunci) ||
    item.namaPeminjam.toLowerCase().includes(kunci) ||
    String(item.id) === kunci
  );
}

// Fungsi (ada 2 parameter + return Peminjaman[]): Menyaring data menggunakan metode array filter()
export function filterPeminjaman(
  data: Peminjaman[],
  kriteria: KriteriaPencarian
): Peminjaman[] {
  return data.filter((item: Peminjaman) => {
    const sesuaiKataKunci: boolean = cocokKataKunci(item, kriteria.kataKunci);
    const sesuaiKategori: boolean =
      kriteria.kategoriFilter === "" ||
      item.kategori.toLowerCase() === kriteria.kategoriFilter.toLowerCase();
    const sesuaiStatus: boolean =
      kriteria.statusFilter === "" || item.status === kriteria.statusFilter;

    // Harus memenuhi kata kunci DAN filter tambahan (operator &&)
    return sesuaiKataKunci && sesuaiKategori && sesuaiStatus;
  });
}

// ------------------------------------------------------------
// [PROGRESS 6 - ANGGOTA 2]
// Tugas: Fungsi utama Search interaktif (kata kunci + filter kategori & status)
// ------------------------------------------------------------

// Fungsi utama Search (async): Membaca kata kunci & filter lalu menampilkan hasil pencarian
export async function cariPeminjaman(rl: readline.Interface): Promise<void> {
  console.log("\n---------- CARI DATA PEMINJAMAN ----------");

  // Penanganan data kosong sebelum pencarian
  if (tanganiDataKosong(daftarPeminjaman)) {
    return;
  }

  console.log("Petunjuk: Tekan Enter jika ingin melewati kata kunci atau filter tertentu.\n");

  // --- Input Kata Kunci (judul buku / penulis / nama peminjam / ID) ---
  const kataKunci: string = (
    await rl.question("Kata kunci (judul/penulis/peminjam/ID, Enter = semua): ")
  ).trim();

  // --- Input Filter Kategori (opsional, validasi jika diisi) ---
  tampilkanDaftarKategori();
  let kategoriFilter: string = "";
  let kategoriValid: boolean = false;
  while (!kategoriValid) {
    const inputKategori: string = await rl.question(
      "Filter Kategori (ketik nama kategori, Enter = semua): "
    );
    if (inputKategori.trim() === "") {
      kategoriValid = true;
    } else if (!validasiKategori(inputKategori)) {
      console.log("[ERROR] Kategori tidak valid! Pilih dari daftar di atas atau tekan Enter.");
    } else {
      kategoriFilter = normalisasiKategori(inputKategori);
      kategoriValid = true;
    }
  }

  // --- Input Filter Status (opsional, validasi jika diisi) ---
  let statusFilter: StatusPinjam | "" = "";
  let statusValid: boolean = false;
  while (!statusValid) {
    const inputStatus: string = await rl.question(
      "Filter Status (1. Dipinjam / 2. Dikembalikan, Enter = semua): "
    );
    if (inputStatus.trim() === "") {
      statusValid = true;
    } else if (!validasiStatusPinjam(inputStatus)) {
      console.log("[ERROR] Status tidak valid! Ketik 1, 2, Dipinjam, Dikembalikan, atau Enter.");
    } else {
      statusFilter = normalisasiStatusPinjam(inputStatus);
      statusValid = true;
    }
  }

  const kriteria: KriteriaPencarian = {
    kataKunci: kataKunci,
    kategoriFilter: kategoriFilter,
    statusFilter: statusFilter,
  };

  if (kataKunci === "" && kategoriFilter === "" && statusFilter === "") {
    console.log("\n[INFO] Tidak ada kata kunci/filter dipilih, menampilkan seluruh data.");
  }

  const hasil: Peminjaman[] = filterPeminjaman(daftarPeminjaman, kriteria);

  // Penanganan jika tidak ada data yang cocok
  if (hasil.length === 0) {
    console.log(PESAN_HASIL_SEARCH_KOSONG);
    console.log(
      `Kriteria -> Kata kunci: "${kataKunci || "-"}" | Kategori: ${kategoriFilter || "Semua"} | Status: ${statusFilter || "Semua"}`
    );
    return;
  }

  console.log(`\n[HASIL] Ditemukan ${hasil.length} data peminjaman yang sesuai:`);
  tampilkanSemuaPeminjaman(hasil);
}
