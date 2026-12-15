# Folder Aset Foto & Video

Letakkan file gambar/video Anda di folder ini (`public/assets/`). File akan otomatis
diakses lewat `assets/<nama-file>` oleh aplikasi.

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
| `jerat_maya.mp4`      | Video "Videografi" urutan 1                    | MP4 (H.264 + AAC), mis. 1080p             |
| `cagar_budaya.mp4`    | Video "Videografi" urutan 2                    | MP4 (H.264 + AAC), mis. 1080p             |
| `con1.jpg`            | Foto kiri bagian "Kontak"                      | Bebas (tampil 3:4, mis. 1200×900 px)      |
| `con2.jpg`            | Foto kanan bagian "Kontak"                     | Bebas (tampil 3:4, mis. 1200×677 px)      |

## Catatan

- Nama file harus sama persis (huruf kecil, ekstensi `.jpg` / `.mp4`).
- Format `.jpg` disarankan agar ukuran file tetap ringan; kompres hingga
  di bawah ±500 KB per gambar supaya halaman cepat dimuat. Untuk video, gunakan
  MP4 (H.264) agar dapat diputar di semua browser.
- Jika salah satu file belum ada, halaman akan menampilkan latar gelap/teks
  fallback pada bagian tersebut tanpa mengganggu bagian lain.
- Foto asli yang belum dioptimalkan disimpan di folder `raw-assets/` di root
  proyek (tidak ikut ter-build dan tidak di-commit).
