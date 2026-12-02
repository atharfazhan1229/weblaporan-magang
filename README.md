# Laporan Magang CIHOPRINTSHOP

Website laporan Praktik Kerja Lapangan SMKN 20 Jakarta untuk periode 2 Oktober–30 November 2026.

## Menjalankan website

Buka `html\laporan.html` langsung di browser, atau gunakan Live Server di VS Code. Seluruh bagian perusahaan, jurnal, dokumentasi, dan profil anggota berada di satu halaman panjang. Gunakan scroll untuk membaca berurutan; navbar dan daftar isi akan melompat ke bagian terkait. Tidak diperlukan instalasi paket atau proses build.

Website menggunakan gambar portofolio CIHOPRINTSHOP dan font Google Fonts, jadi koneksi internet diperlukan untuk memuat aset tersebut. Fitur jurnal dan tata letak halaman tetap tersedia saat dibuka secara lokal.

## Berkas proyek

- `html\laporan.html` — satu halaman lengkap berisi seluruh bagian laporan.
- `css\laporan.css` — gaya, tema, tata letak responsif, dan aturan cetak.
- `js\laporan.js` — interaksi jurnal, galeri, tema, dan navigasi.
- `assets\foto-kelompok-magang.png` — foto kelompok untuk latar bagian beranda.
- `README.md` — panduan penggunaan dan pengisian laporan.

## Sebelum dikumpulkan

1. Isi NIS/NISN, kompetensi, tools, pengalaman, dan foto profil untuk kelima anggota. Lengkapi juga alamat perusahaan serta nama dan jabatan pembimbing.
2. Pilih tab anggota 1–5. Masing-masing memiliki 60 tanggal jurnal (300 total) dari 2 Oktober–30 November. Uraian Riki Saputra Anwar sudah diisikan berdasarkan kegiatan yang diberikan; lengkapi atau ubah jurnal anggota lainnya dengan mengklik tanggal dan mengisi pekerjaan hari itu saja. Isian tersimpan otomatis di browser yang sama.
3. Galeri awal menampilkan 10 gambar referensi portofolio perusahaan, bukan foto bukti kegiatan. Pilih minimal 10 foto kegiatan asli melalui tombol **Pilih foto kegiatan**. Foto dan profil yang dipilih hanya dipratinjau di browser; untuk menyimpannya dalam proyek, masukkan file gambar ke folder proyek dan perbarui sumber gambar di `js\laporan.js` atau `html\laporan.html`.
4. Pilih video dokumentasi magang melalui tombol **Pilih video dokumentasi**. Video hanya dipratinjau secara lokal di browser; tambahkan file ke proyek dan perbarui sumbernya agar ikut tersimpan saat website dipublikasikan.
5. Tambahkan tautan website yang sudah dipublikasikan dan tangkapan layar desktop, mobile, serta empat menu utama jika diminta sekolah.

## Fitur

- Navigasi responsif dan penanda menu aktif.
- Pencarian jurnal dan filter bulan Oktober/November.
- Lima tab jurnal terpisah dengan 60 tanggal per anggota; klik tanggal untuk membuka deskripsi pekerjaan hari itu. Progres tersimpan otomatis di browser yang digunakan.
- Galeri foto dengan tampilan lightbox.
- Tema gelap/terang yang mengingat preferensi browser.
- Tombol kembali ke atas dan cetak laporan.
- Unggah dan pratinjau video langsung dari perangkat.
