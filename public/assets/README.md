# Folder Aset Foto

Letakkan file gambar Anda di folder ini (`public/assets/`). File akan otomatis
diakses lewat `/assets/<nama-file>` oleh aplikasi. Video tidak disimpan di
folder ini karena diputar lewat embed YouTube.

## File yang sudah terhubung (halaman utama)

| Nama file           | Digunakan di                             | Saran ukuran / rasio                   |
| ------------------- | ---------------------------------------- | -------------------------------------- |
| `halaman_utama.jpg` | Background homepage (bagian "ANINDYA.")  | Landscape 16:9, mis. 1920×1080 px       |
| `me.jpg`            | Foto profil bagian "Tentang Saya" (atas) | Portrait, mis. 1000×1250 px             |
| `me1.jpg`           | Foto kedua bagian "Tentang Saya" (bawah) | Portrait, mis. 832×1248 px              |
| `lb1.jpg`           | Kolase "Latar Belakang" (foto 1)         | Landscape 4:3, mis. 1400×1050 px        |
| `lb2.jpg`           | Kolase "Latar Belakang" (foto 2)         | Landscape 4:3, mis. 1400×1050 px        |
| `con1.jpg`          | Foto kiri bagian "Kontak"                | Bebas (tampil 3:4, mis. 1200×900 px)    |
| `con2.jpg`          | Foto kanan bagian "Kontak"               | Bebas (tampil 3:4, mis. 1200×677 px)    |

## Tangkapan Layar Proyek Pemrograman (bagian Keahlian)

Tiga proyek pemrograman ditampilkan sebagai kartu di bawah kartu Fotografi dan
Videografi pada bagian `#keahlian`. Setiap kartu membuka repositori GitHub
proyek terkait di tab baru. Data judul, deskripsi, tag, tautan, dan teks
alternatif diatur di `PROGRAMMING_PROJECTS` pada `src/data/portfolioData.js`.

| Nama file               | Proyek                    | Repositori GitHub                                       | Situs langsung                                  | Ukuran gambar |
| ----------------------- | ------------------------- | ------------------------------------------------------- | ----------------------------------------------- | ------------- |
| `prabroroos.png`        | PrabroroOS                | https://github.com/anindyariza/PrabroroOS               | -                                               | 1917×1040 px  |
| `kamus-bahasa-batak-toba.png` | Kamus Bahasa Batak Toba | https://github.com/anindyariza/kamus-bahasa-batak-toba  | https://kamus-bahasa-batak-toba.vercel.app/     | 1912×1075 px   |
| `bomberman.jpg`         | Bomberman Pathfinding     | https://github.com/anindyariza/Bomberman-Pathfinding    | -                                               | 1843×977 px   |

- Kartu Kamus Bahasa Batak Toba memiliki field `siteUrl` sehingga menampilkan
  tombol `BUKA SITUS` di bawah tag teknologi. Tombol ini membuka situs live di
  tab baru, sedangkan klik di area kartu lainnya tetap membuka repositori
  GitHub.
- Tangkapan layar tampil dalam rasio 16:9 (`object-cover object-top`), jadi
  gunakan gambar landscape sekitar 16:9 dengan bagian penting tidak terlalu
  dekat ke tepi bawah.
- Untuk mengganti tangkapan layar, timpa file dengan nama yang sama. Ukuran
  di atas sudah di bawah ±500 KB sehingga aman untuk performa halaman.

## Album Fotografi (`/album/fotografi`)

Halaman album membaca file `alfg01`–`alfg36` di folder ini secara otomatis
saat build. Beranda tidak lagi memiliki section galeri fotografi; seluruh karya
foto ditampilkan di halaman album.

| Slot     | File saat ini | Karya                           |
| -------- | ------------- | ------------------------------- |
| `alfg01` | `alfg01.jpg`  | Architectural & Candid Portrait |
| `alfg02` | `alfg02.jpg`  | Golden Dew on Wild Grass        |
| `alfg03` | `alfg03.jpg`  | Landscape / Nature Spot         |
| `alfg04` | `alfg04.jpg`  | Human Interest & Water          |
| `alfg05` | `alfg05.jpg`  | Batik Air in Flight             |
| `alfg06` | `alfg06.jpg`  | Water Salute for Sriwijaya Air  |
| `alfg07` | `alfg07.jpg`  | Lunar Surface Detail            |
| `alfg08` | `alfg08.jpg`  | Sparrow on the Rooftop          |
| `alfg09` | `alfg09.jpg`  | Morning Glory in Dew            |
| `alfg10` | `alfg10.jpg`  | Golden Hour at the Shore        |
| `alfg11` | `alfg11.jpg`  | Lone Tree in the Sea            |
| `alfg12` | `alfg12.jpg`  | Songbird on Bamboo              |
| `alfg13` | `alfg13.jpg`  | Golden Hour Over the Lake       |
| `alfg14` | `alfg14.jpg`  | Dewdrops on a Green Leaf        |
| `alfg15` | `alfg15.jpg`  | Stilt Hut on the Lake           |
| `alfg16` | `alfg16.jpg`  | Backlit Grass at Dawn           |
| `alfg17` | `alfg17.jpg`  | Senja di Tepi Danau             |
| `alfg18` | `alfg18.jpg`  | Night Ride to Gunung Tembak     |
| `alfg19` | `alfg19.jpg`  | Boats on the Dry Lakebed        |
| `alfg20` | `alfg20.jpg`  | Morning Dew in the Grass        |
| `alfg21` | `alfg21.jpg`  | Clouds Beyond the Fence         |
| `alfg22` | `alfg22.jpg`  | Memancing di Danau yang Surut   |
| `alfg23` | `alfg23.jpg`  | Palm Trees and Power Lines      |
| `alfg24` | `alfg24.jpg`  | Fly on the Blue Railing         |
| `alfg25` | `alfg25.jpg`  | Golden Hour by the Water        |
| `alfg26` | `alfg26.jpg`  | Fire in the Sky Over the Lake   |
| `alfg27` | `alfg27.jpg`  | Silhouette by the Night Water   |
| `alfg28` | `alfg28.jpg`  | Blue Boardwalk Over the Lake    |
| `alfg29` | `alfg29.jpg`  | Selfie at Golden Hour           |
| `alfg30` | `alfg30.jpg`  | Misty Morning by the Boat       |
| `alfg31` | `alfg31.jpg`  | Night at Miko Cafe              |
| `alfg32` | `alfg32.jpg`  | Morning Ride on the Boardwalk   |
| `alfg33` | `alfg33.jpg`  | Senja di Rumah Panggung         |
| `alfg34` | `alfg34.jpg`  | Pastel Sky at Dusk              |
| `alfg35` | `alfg35.jpg`  | Lampu Hias di Langit Senja      |
| `alfg36` | `alfg36.jpg`  | Ombak Tenang di Tepi Pantai     |

- Untuk menambah karya ke album, cukup salin file ke folder ini dengan nama
  `alfg37.jpg` dan seterusnya (format `.jpg`, `.jpeg`, `.png`, atau `.webp`).
  Slot yang belum ada tidak akan ditampilkan.
- Kapasitas album saat ini dibatasi sampai slot `alfg36` di `vite.config.js`.
  Perluas batas tersebut bila menambah slot baru.
- Judul, kategori, deskripsi, dan teks alternatif untuk slot baru otomatis
  memakai teks default. Ubah `ALBUM_PHOTO_META` di `src/data/portfolioData.js`
  jika ingin memberi kurasi khusus.

## Video YouTube & Album Videografi (`/album/videografi`)

Video diputar langsung di website lewat embed YouTube. Thumbnail kartu diambil
otomatis dari YouTube, jadi tidak perlu file MP4 lokal. Beranda tidak lagi
memiliki section videografi; seluruh video ditampilkan di halaman album.

| Slot album | Proyek                        | Link YouTube                 |
| ---------- | ----------------------------- | ---------------------------- |
| `alvd01`   | Jerat Maya                    | https://youtu.be/N-cwhYQEKPs |
| `alvd02`   | Cagar Budaya Museum Batu Bara | https://youtu.be/TUP6mygV3mg |

- Album videografi memakai penomoran slot `alvd01`–`alvd20` pada
  `ALBUM_VIDEOGRAPHY` di `src/data/portfolioData.js`.
- Untuk menambah video ke album, tambahkan objek baru dengan `slot: 'alvd03'`
  dan properti YouTube yang sama (`youtubeId`, `youtubeUrl`, `thumbnailSrc`,
  `thumbnailFallbackSrc`, `thumbnailAlt`, `accentTint`, `thumbnailCaption`,
  `subtitle`, `description`). Jangan menambahkan file MP4 ke repository.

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
