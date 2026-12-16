# Folder Aset Foto

Letakkan file gambar Anda di folder ini (`public/assets/`). File akan otomatis
diakses lewat `assets/<nama-file>` oleh aplikasi. Video tidak lagi disimpan di
folder ini karena sudah memakai embed YouTube.

## File yang sudah terhubung

| Nama file             | Digunakan di                                   | Saran ukuran / rasio                     |
| --------------------- | ---------------------------------------------- | ----------------------------------------- |
| `halaman_utama.jpg`   | Background homepage (bagian "ANINDYA.")        | Landscape 16:9, mis. 1920×1080 px         |
| `me.jpg`              | Foto profil bagian "Tentang Saya" (atas)       | Portrait, mis. 1000×1250 px               |
| `me1.jpg`             | Foto kedua bagian "Tentang Saya" (bawah)       | Portrait, mis. 832×1248 px                |
| `lb1.jpg`             | Kolase "Latar Belakang" (foto 1)               | Landscape 4:3, mis. 1400×1050 px          |
| `lb2.jpg`             | Kolase "Latar Belakang" (foto 2)               | Landscape 4:3, mis. 1400×1050 px          |
| `fg1.jpg`             | Galeri "Fotografi" urutan 1                    | Bebas (tampil 4:5, mis. 1600×1200 px)     |
| `fg2.jpg`             | Galeri "Fotografi" urutan 2                    | Portrait, mis. 1200×2133 px               |
| `fg3.jpg`             | Galeri "Fotografi" urutan 3                    | Landscape 4:3, mis. 1600×1200 px          |
| `fg4.jpg`             | Galeri "Fotografi" urutan 4                    | Landscape 4:3, mis. 1600×1200 px          |
| `con1.jpg`            | Foto kiri bagian "Kontak"                      | Bebas (tampil 3:4, mis. 1200×900 px)      |
| `con2.jpg`            | Foto kanan bagian "Kontak"                     | Bebas (tampil 3:4, mis. 1200×677 px)      |

## Video YouTube

Video diputar langsung di website lewat embed YouTube. Thumbnail kartu diambil
otomatis dari YouTube, jadi tidak perlu file MP4 lokal.

| Proyek       | Link YouTube                 |
| ------------ | ---------------------------- |
| Jerat Maya   | https://youtu.be/N-cwhYQEKPs |
| Cagar Budaya | https://youtu.be/TUP6mygV3mg |

## Catatan

- Nama file gambar harus sama persis (huruf kecil, ekstensi `.jpg`).
- Format `.jpg` disarankan agar ukuran file tetap ringan; kompres hingga
  di bawah ±500 KB per gambar supaya halaman cepat dimuat.
- Jika salah satu file belum ada, halaman akan menampilkan latar gelap/teks
  fallback pada bagian tersebut tanpa mengganggu bagian lain.
- Foto asli yang belum dioptimalkan disimpan di folder `raw-assets/` di root
  proyek (tidak ikut ter-build dan tidak di-commit).
