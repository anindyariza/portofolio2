# Folder Aset Foto

Letakkan file gambar Anda di folder ini (`public/assets/`). File akan otomatis
diakses lewat `assets/<nama-file>` oleh aplikasi.

## File yang sudah terhubung

| Nama file            | Digunakan di                              | Saran ukuran / rasio                        |
| -------------------- | ----------------------------------------- | ------------------------------------------- |
| `halaman_utama.jpg`  | Background homepage (bagian "ANINDYA.")   | Landscape 16:9, mis. 1920×1080 px           |
| `me.jpg`             | Foto profil bagian "Tentang Saya" (atas)  | Landscape 16:10, mis. 1000×625 px           |
| `me1.jpg`            | Foto kedua bagian "Tentang Saya" (bawah)  | Landscape 16:11, mis. 1000×688 px           |

## Catatan

- Nama file harus sama persis (huruf kecil, ekstensi `.jpg`).
- Format `.jpg`/`.jpeg` disarankan agar ukuran file tetap ringan; kompres hingga
  di bawah ±500 KB per gambar supaya halaman cepat dimuat.
- Pada bagian "Tentang Saya", `me.jpg` tampil di bingkai atas (fokus ke bagian
  wajah) dan `me1.jpg` di bingkai bawah. Keduanya di-crop `object-cover`, jadi
  letakkan subjek di tengah.
- Selama file belum ada, halaman akan menampilkan latar gelap/teks fallback.
- Jika nanti ingin mengganti foto section lain (Latar Belakang, Fotografi,
  Videografi, Kontak), simpan juga gambarnya di folder ini lalu perbarui path
  `src` di `src/data/portfolioData.js` menggunakan `asset('nama-file.jpg')`.

## Placeholder yang masih Unsplash

Saat ini gambar berikut masih memakai URL Unsplash di
`src/data/portfolioData.js` dan bisa diganti kapan saja:

- Latar Belakang: `BACKGROUND_DATA.collageImages`
- Galeri Fotografi: `PHOTOGRAPHY_WORKS`
- Thumbnail Videografi: `VIDEOGRAPHY_WORKS`
- Kontak: `CONTACT_DATA.splitSeaImage`
