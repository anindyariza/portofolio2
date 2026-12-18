# Folder Aset Foto

Letakkan file gambar Anda di folder ini (`public/assets/`). File akan otomatis
diakses lewat `/assets/<nama-file>` oleh aplikasi. Video tidak disimpan di
folder ini karena diputar lewat embed YouTube.

## File yang sudah terhubung (halaman utama)

| Nama file             | Digunakan di                                   | Saran ukuran / rasio                     |
| --------------------- | ---------------------------------------------- | ----------------------------------------- |
| `halaman_utama.jpg`   | Background homepage (bagian "ANINDYA.")        | Landscape 16:9, mis. 1920×1080 px         |
| `me.jpg`              | Foto profil bagian "Tentang Saya" (atas)       | Portrait, mis. 1000×1250 px               |
| `me1.jpg`             | Foto kedua bagian "Tentang Saya" (bawah)       | Portrait, mis. 832×1248 px                |
| `lb1.jpg`             | Kolase "Latar Belakang" (foto 1)               | Landscape 4:3, mis. 1400×1050 px          |
| `lb2.jpg`             | Kolase "Latar Belakang" (foto 2)               | Landscape 4:3, mis. 1400×1050 px          |
| `fg1.jpg`             | Galeri "Fotografi" urutan 1                    | Bebas (tampil 4:5, mis. 1600×1200 px)     |
| `fg2.jpg`             | Galeri "Fotografi" urutan 2                    | Landscape 4:3, mis. 1195×896 px           |
| `fg3.jpg`             | Galeri "Fotografi" urutan 3                    | Landscape 4:3, mis. 1600×1200 px          |
| `fg4.jpg`             | Galeri "Fotografi" urutan 4                    | Landscape 4:3, mis. 1600×1200 px          |
| `con1.jpg`            | Foto kiri bagian "Kontak"                      | Bebas (tampil 3:4, mis. 1200×900 px)      |
| `con2.jpg`            | Foto kanan bagian "Kontak"                     | Bebas (tampil 3:4, mis. 1200×677 px)      |

## Album Fotografi (`/album/fotografi`)

Halaman album membaca file `alfg01`–`alfg20` di folder ini secara otomatis
saat build.

| Slot     | File saat ini | Keterangan                                          |
| -------- | ------------- | --------------------------------------------------- |
| `alfg01` | `alfg01.jpg`  | Architectural & Candid Portrait (sama dengan `fg1`) |
| `alfg02` | `alfg02.jpg`  | Golden Dew on Wild Grass (sama dengan `fg2`)        |
| `alfg03` | `alfg03.jpg`  | Landscape / Nature Spot (sama dengan `fg3`)         |
| `alfg04` | `alfg04.jpg`  | Human Interest & Water (sama dengan `fg4`)          |

- Untuk menambah karya ke album, cukup salin file ke folder ini dengan nama
  `alfg05.jpg` sampai `alfg20.jpg` (format `.jpg`, `.jpeg`, `.png`, atau `.webp`).
  Slot yang belum ada tidak akan ditampilkan.
- Judul, kategori, deskripsi, dan teks alternatif untuk slot baru otomatis
  memakai teks default. Ubah `ALBUM_PHOTO_META` di `src/data/portfolioData.js`
  jika ingin memberi kurasi khusus.
- Beranda tetap memakai `fg1.jpg`–`fg4.jpg` untuk galeri ringkas.

## Video YouTube & Album Videografi (`/album/videografi`)

Video diputar langsung di website lewat embed YouTube. Thumbnail kartu diambil
otomatis dari YouTube, jadi tidak perlu file MP4 lokal.

| Slot album | Proyek                       | Link YouTube                 |
| ---------- | ---------------------------- | ---------------------------- |
| `alvd01`   | Jerat Maya                   | https://youtu.be/N-cwhYQEKPs |
| `alvd02`   | Cagar Budaya Museum Batu Bara | https://youtu.be/TUP6mygV3mg |

- Album videografi memakai penomoran slot `alvd01`–`alvd20` pada
  `ALBUM_VIDEOGRAPHY` di `src/data/portfolioData.js`.
- Untuk menambah video ke album, tambahkan objek baru dengan `slot: 'alvd03'`
  dan properti YouTube yang sama seperti `VIDEOGRAPHY_WORKS` (`youtubeId`,
  `youtubeUrl`, `thumbnailSrc`, `thumbnailFallbackSrc`, `thumbnailAlt`,
  `accentTint`, `thumbnailCaption`, `subtitle`, `description`). Jangan
  menambahkan file MP4 ke repository.

## Catatan

- Nama file untuk halaman utama harus sama persis (huruf kecil, ekstensi
  `.jpg`). Khusus album fotografi, ekstensi `.jpg`, `.jpeg`, `.png`, dan
  `.webp` dikenali otomatis.
- Format `.jpg` disarankan agar ukuran file tetap ringan; kompres hingga
  di bawah ±500 KB per gambar supaya halaman cepat dimuat.
- Jika salah satu file belum ada, halaman akan menampilkan latar gelap/teks
  fallback pada bagian tersebut tanpa mengganggu bagian lain.
- Halaman album memakai rute `/album/fotografi` dan `/album/videografi`.
  `vercel.json` mengatur rewrite `/album/:path*` ke `/index.html` agar URL
  tersebut tetap bisa dibuka dan di-refresh langsung di Vercel.
- Foto asli yang belum dioptimalkan disimpan di folder `raw-assets/` di root
  proyek (tidak ikut ter-build dan tidak di-commit).
