# DESIGN.md — Website Portofolio Anindya Riza Al-Fath

Dokumen ini berisi spesifikasi desain, struktur konten, sistem visual, dan arsitektur komponen React untuk membangun website portofolio **Anindya Riza Al-Fath** (Photographer & Videographer).

---

## 1. Konsep & Identitas Visual (Aesthetic & Vibe)
* **Tema Utama:** *Dark Editorial & Cinematic Visual Showcase* (Nuansa gelap elegan yang menonjolkan karya fotografi dan videografi sebagai fokus utama).
* **Karakter:** Modern, bersih (*clean*), *storytelling-driven*, dengan sentuhan *framing* foto berbingkai putih (*rounded white borders*) yang menjadi ciri khas desain PDF asli.
* **Target Pengalaman Pengguna:** Transisi *scroll* yang mulus (*smooth scrolling*), galeri interaktif (*lightbox/modal* untuk foto dan *video player* untuk karya videografi), serta tata letak responsif (*mobile-first* hingga *desktop wide*).

---

## 2. Sistem Warna (Color Palette)
Gunakan token warna berikut dalam konfigurasi Tailwind CSS (`tailwind.config.js`) atau variabel CSS:

* **Background Utama:** `#141414` (Charcoal Black / Matte Dark)
* **Background Sekunder / Card:** `#1E1E1E` (Elevated Dark Surface)
* **Background Hero Overlay:** `rgba(20, 20, 20, 0.65)` (Gelap transparan di atas foto alam/makro)
* **Teks Utama (Heading):** `#FFFFFF` (Pure White)
* **Teks Sekunder (Body):** `#CCCCCC` (Light Gray untuk keterbacaan optimal di latar gelap)
* **Teks Muted / Label:** `#888888` (Medium Gray untuk sub-label seperti "Portofolio.")
* **Aksen & Bingkai Foto (Signature Frame):** `#FFFFFF` (Border solid `2px` atau `3px` berwarna putih dengan `border-radius: 16px` pada setiap kontainer gambar)
* **Aksen Interaktif / Hover:** `#E5E5E5` atau `#3B82F6` (Subtle highlight untuk tautan video & kontak)

---

## 3. Tipografi (Typography)
Gunakan kombinasi font modern *sans-serif* yang tegas untuk judul dan bersih untuk paragraf:

* **Display / Hero Title:** `Plus Jakarta Sans` atau `Montserrat` (ExtraBold `800` / Black `900`, *Uppercase*, *tight tracking* `-0.02em`).
  * *Contoh:* `ANINDYA.`, `TENTANG SAYA.`, `LATAR BELAKANG.`, `FOTOGRAFI.`, `VIDEOGRAFI.`, `KONTAK.`
* **Subtitle / Intro:** `Inter` atau `Plus Jakarta Sans` (Light `300` / Regular `400`).
  * *Contoh:* `Hey, my name is`, `Photographer and Videographer`
* **Body Text:** `Inter` (Regular `400`, *line-height* `1.6`, ukuran `16px` / `1rem`).
* **Header/Footer Watermark:** `Portofolio.` (Bold) & `Anindya Riza Al-Fath` (Regular, ukuran kecil `12px–14px`).

---

## 4. Elemen Khas Layout (Signature UI Elements)
1. **Framed Media Cards (Bingkai Foto/Video):**
   * Setiap foto dan *thumbnail* video wajib memiliki sudut melengkung (`rounded-2xl` / `16px`) dan garis tepi putih tipis (`border-2 border-white/90`), mereplikasi tampilan *slide* PDF.
   * Beberapa foto menggunakan efek *split-frame* (dua potongan bingkai vertikal/horizontal yang berdekatan membentuk satu kesatuan visual, seperti pada bagian *Tentang Saya* dan *Kontak*).
2. **Subtle Geometric Background Lines:**
   * Latar belakang gelap memiliki aksen garis geometris diagonal tipis berwarna abu-abu sangat gelap (`#222222` / `opacity: 0.3`) untuk memberikan tekstur visual tanpa mengganggu konten.
3. **Section Header Pattern:**
   * Setiap *section* memiliki label kecil di atas judul utama: `Portofolio. / Anindya Riza Al-Fath` diikuti judul besar berakhiran titik (`.`).

---

## 5. Struktur Halaman & Konten Lengkap (Section-by-Section)

### A. Navbar (Sticky / Floating Minimalist)
* **Kiri:** Logo teks `Portofolio.` / `Anindya Riza Al-Fath`
* **Kanan:** Navigasi *smooth-scroll* ke `#tentang`, `#latar-belakang`, `#keahlian`, `#kontak`.

### B. Hero Section (`#home`)
* **Layout:** *Full-screen* (`min-h-screen`), rata tengah (*centered*).
* **Background:** Foto makro alam/tumbuhan hijau gelap dengan *overlay* gelap agar teks putih sangat kontras.
* **Konten Teks:**
  * Sub-judul atas: `Hey, my name is`
  * Judul Utama (Besar): `ANINDYA.`
  * Sub-judul bawah: `Photographer and Videographer`
  * *CTA Button:* Tombol minimalis `"Lihat Karya"` (menuju album `/album/fotografi`) & `"Hubungi Saya"` (scroll ke `#kontak`).

### C. Tentang Saya (`#tentang`)
* **Layout:** Grid 2 kolom (*Asymmetric Split*).
* **Kolom Kiri (Visual):** Foto profil Anindya dengan gaya *split-card* (terbagi menjadi 2 bingkai berbingkai putih: bagian atas wajah, bagian bawah sedang memegang mikrofon).
* **Kolom Kanan (Teks):**
  * Label: `Portofolio. — Anindya Riza Al-Fath`
  * Judul: `TENTANG SAYA.`
  * Sub-judul: `Profil Saya`
  * Deskripsi: *"Saya mahasiswa Informatika yang punya passion di bidang fotografi dan seni visual. Lewat eksplorasi mandiri menggunakan kamera saya, saya fokus menangkap momen dan mengolahnya menjadi karya yang baik untuk dipublikasikan."*

### D. Latar Belakang (`#latar-belakang`)
* **Layout:** Grid 2 kolom (Kiri: Kolase 2 foto berbingkai putih — foto siswi di koridor sekolah & foto pemandangan dalam gua; Kanan: Narasi & Timeline Pendidikan/Pengalaman).
* **Konten Teks (Kanan):**
  * Judul: `LATAR BELAKANG.`
  * Intro (dengan perbaikan *typo* dari PDF): *"Saya memiliki latar belakang sekolah di SMAN 2 Berau. Di situ, saya mengembangkan skill fotografi dan videografi saya hingga lebih baik."*
  * **Sub-bagian Pendidikan:**
    * **SMAN 2 Berau** — Lulus Pada Tahun 2025
    * **Institut Teknologi Kalimantan (ITK)** — Sekarang (Mahasiswa Informatika)
  * **Sub-bagian Pengalaman:**
    * **Creative Media and Design** — Sebagai tim Creative Media pada acara *INFINITE VOL.5* (2026)
    * **Badan Media Informasi** — Sebagai Staff Produksi dan Media (ProMed) di *HIMPUNAN MAHASISWA INFORMATIKA ITK (HMIF ITK)* (2026)

### E. Keahlian (`#keahlian`)
* **Layout:** Dua bagian bertingkat di dalam satu section.
  * **Atas:** Grid 2 kolom (Kiri: Ilustrasi kamera film vintage, *film roll*, dan *clapperboard* bergaya *flat/textured illustration*; Kanan: Daftar keahlian dan *gear*).
  * **Bawah:** Sub-bagian `Proyek Pemrograman` selebar kontainer (`max-w-6xl`), dipisahkan garis atas `border-white/10` dan jarak `mt-12 sm:mt-16`.
* **Konten Teks (Kanan):**
  * Judul: `KEAHLIAN.`
  * Badge/Brand Gear: **Canon** (tampilkan ikon/badge kamera Canon).
  * **Card 1 — FOTOGRAFI:** *"Mampu menghasilkan foto-foto dengan komposisi, angle, dan pencahayaan yang tepat sehingga mendukung kebutuhan dokumentasi dan publikasi."*
  * **Card 2 — VIDEOGRAFI:** *"Mampu melakukan proses shooting video, mulai dari perencanaan, pengambilan gambar, hingga menghasilkan footage yang berkualitas."*
  * **Gaya Kartu (Diperbarui):** Kedua kartu memakai bingkai putih seragam (`border-2 border-white/90`, radius `16px`, latar `#1E1E1E`) tanpa offset atau border asimetris, dan masing-masing merupakan tautan ke halaman album: `Buka Album FOTOGRAFI` → `/album/fotografi` dan `Buka Album VIDEOGRAFI` → `/album/videografi` dengan ikon panah. Saat hover/fokus, border berubah menjadi aksen biru `#3B82F6`.
* **Sub-bagian Proyek Pemrograman (`#proyek-pemrograman-heading`):**
  * Eyebrow `Portofolio. / Karya Teknis`, judul `PROYEK PEMROGRAMAN.` dengan garis aksen biru, dan paragraf pengantar singkat. Data diambil dari `PROGRAMMING_PROJECTS` di `src/data/portfolioData.js`.
  * Tiga kartu proyek dalam grid 1 kolom (di bawah `lg`) atau 3 kolom (`lg:grid-cols-3`, `gap-5`). Setiap kartu `<article class="project-card">` memakai bingkai putih seragam (`border-2 border-white/90`, `rounded-2xl`, latar `#1E1E1E`) dan berisi:
    * Tangkapan layar 16:9 (`aspect-video`, `object-cover object-top`, `loading="lazy"`, `decoding="async"`, atribut `width`/`height`, serta fallback teks bila gambar gagal dimuat).
    * Indeks biru `01`–`03` dan kategori proyek, judul `h4` uppercase, deskripsi singkat, dan daftar tag teknologi (chip kecil `bg-[#141414]`).
    * Footer `LIHAT DI GITHUB` dengan ikon panah dalam kotak bergaris.
    * Kartu yang memiliki `siteUrl` (saat ini Kamus Bahasa Batak Toba) juga menampilkan tombol `BUKA SITUS` di bawah tag teknologi. Tombol ini berada di atas tautan kartu (`relative z-20`), membuka situs live di tab baru, dan memakai ikon globe serta panah eksternal.
    * Seluruh area kartu dapat diklik lewat tautan pada judul yang direntangkan (`after:absolute after:inset-0`); tautan membuka repositori GitHub di tab baru (`target="_blank" rel="noopener noreferrer"`). Nama aksesibel tautan adalah judul proyek, sedangkan aksi `Lihat repositori di GitHub (membuka tab baru)` dihubungkan lewat `aria-describedby` ke teks `.sr-only`.
    * Fokus keyboard ditampilkan sebagai outline biru `2px` di seluruh bingkai kartu (`.project-card:focus-within`), sementara hover/fokus mengubah border kartu menjadi `#3B82F6`.
  * **Daftar proyek:**

| Indeks | Proyek | Kategori | Tag | Repositori | Situs | Tangkapan layar |
| --- | --- | --- | --- | --- | --- | --- |
| `01` | PrabroroOS | Sistem Operasi Mini | x86 32-bit, QEMU, Shell CLI | https://github.com/anindyariza/PrabroroOS | - | `public/assets/prabroroos.png` |
| `02` | Kamus Bahasa Batak Toba | Kamus Digital | C++17, Red-Black Tree, Vanilla JS | https://github.com/anindyariza/kamus-bahasa-batak-toba | https://kamus-bahasa-batak-toba.vercel.app/ | `public/assets/kamus-bahasa-batak-toba.png` |
| `03` | Bomberman Pathfinding | Simulasi Pathfinding | Python, FastAPI, HTML5 Canvas | https://github.com/anindyariza/Bomberman-Pathfinding | - | `public/assets/bomberman.jpg` |

  * **Responsif & Aksesibilitas:** Kartu proyek tidak menyebabkan overflow horizontal pada lebar 320–1440px; judul dan deskripsi membungkus normal, tag membungkus ke baris berikutnya, dan footer tetap di dasar kartu. Animasi *reveal* memakai `revealContainer`/`revealItem` dengan `MotionConfig reducedMotion="user"`.

### F. Halaman Album Fotografi & Videografi (`/album/fotografi` & `/album/videografi`)
* **Rute Publik:** `/album/fotografi` (Album 01) dan `/album/videografi` (Album 02), dibuka dari kedua kartu Keahlian. `vercel.json` me-rewrite `/album/:path*` ke `/index.html` agar URL dapat diakses dan di-refresh langsung di Vercel; rute album yang tidak dikenal menampilkan halaman 404 dengan tautan kembali.
* **Navigasi & Scroll:** Di halaman album, Navbar menampilkan tautan `Beranda`, `Fotografi`, `Videografi` (aktif dengan garis biru), dan tombol `Kembali ke Keahlian` (`/#keahlian`); menu seluler menampilkan daftar yang sama. Scroll-spy hanya aktif di beranda. Halaman album memakai scroll normal (kelas `html.album-route` menonaktifkan scroll snap per layar), dan setiap perpindahan rute menggulir ke atas serta memfokuskan konten utama.
* **Hero Album:** Breadcrumb `Portofolio. / Album / <Kategori>`, pil label `Album 01 — Fotografi` / `Album 02 — Videografi`, judul besar `FOTOGRAFI.` / `VIDEOGRAFI.`, garis aksen biru, paragraf deskripsi, dua tombol (`Kembali ke Keahlian` dan tautan ke album lainnya), serta panel meta berisi jumlah karya, kategori/platform, dan rentang slot album (`alfg01–alfg36` / `alvd01–alvd20`).
* **Album Fotografi (`/album/fotografi`):**
  * File foto dibaca otomatis dari `public/assets/alfg01`–`alfg36` (`.jpg`, `.jpeg`, `.png`, `.webp`) melalui plugin Vite `virtual:album-assets`; metadata kurasi tersimpan di `ALBUM_PHOTO_META`.
  * Grid rapi berbingkai putih dengan rasio `4:3`, badge slot `alfg01`–`alfg36`, label kategori dan judul pada scrim bawah, tombol perbesar, filter kategori (`Semua`, `Portrait & Arsitektur`, `Alam & Detail`, `Lanskap & Pantai`, `Human Interest`, `Aviasi`, `Satwa`), empty state bila belum ada foto, dan `LightboxModal` (navigasi panah kiri/kanan, Escape, fokus kembali ke kartu).
  * Karya saat ini: 36 foto pada `alfg01`–`alfg36` (arsitektur, alam, lanskap danau/pantai, human interest, aviasi, dan satwa).
* **Album Videografi (`/album/videografi`):**
  * Daftar video memakai penomoran slot `alvd01`–`alvd20` di `ALBUM_VIDEOGRAPHY`; tidak ada file MP4 lokal, semua video diputar lewat embed YouTube.
  * Kartu video berbingkai putih `aspect-video` dengan thumbnail YouTube (fallback `hqdefault`), badge slot `alvd01`/`alvd02`, tombol putar, judul, deskripsi, tombol `Tonton Video` (membuka `VideoModal`), dan tautan `Buka di YouTube`.
  * Karya saat ini: `alvd01` Jerat Maya, `alvd02` Cagar Budaya Museum Batu Bara.
* **Penutup Album:** Kartu CTA `Album Lainnya` untuk berpindah antara Fotografi ↔ Videografi, tombol `Kembali ke Keahlian`, dan footer identitas.
* **Responsif & Aksesibilitas:** Target sentuh minimal `44px`, fokus keyboard terlihat, `prefers-reduced-motion` dihormati lewat `MotionConfig reducedMotion="user"` dan media query CSS, tanpa overflow horizontal pada lebar 320–1440px.

### G. Kontak & Footer (`#kontak`)
* **Layout:** Grid 2 kolom (Kiri: Foto *split-frame* perahu nelayan/warga di laut biru; Kanan: Informasi kontak).
* **Konten Teks (Kanan):**
  * Judul: `KONTAK.`
  * Daftar Kontak Interaktif (dapat diklik langsung):
    * **Email:** `anindyarizaalfath21@gmail.com` (`mailto:anindyarizaalfath21@gmail.com`) + tombol *Copy Email*.
    * **Instagram:** `@GKITEMNINA` (tautan ke `https://instagram.com/gkitemnina`).

---

## 6. Arsitektur Komponen React & Tech Stack
* **Framework:** React (Vite / Next.js)
* **Styling:** Tailwind CSS
* **Icons:** `lucide-react` (untuk ikon kamera, video, email, telepon, Instagram, *external link*, *close modal*, *copy*).
* **Animations:** `framer-motion` (untuk efek *fade-in on scroll*, *hover zoom* halus di dalam bingkai foto putih, dan transisi *lightbox*).
* **Struktur Komponen yang Disarankan:**
  * `Navbar.jsx`
  * `HeroSection.jsx`
  * `AboutSection.jsx`
  * `BackgroundSection.jsx`
  * `SkillsSection.jsx`
  * `ContactSection.jsx`
  * `src/pages/PhotographyAlbum.jsx` (halaman `/album/fotografi`)
  * `src/pages/VideographyAlbum.jsx` (halaman `/album/videografi`)
  * `src/pages/NotFoundPage.jsx` (halaman 404 untuk rute album tak dikenal)
  * `src/components/AlbumHero.jsx` & `AlbumOutro.jsx` (kerangka halaman album)
  * `src/components/LightboxModal.jsx` & `VideoModal.jsx` (lightbox foto & pemutar video album)
  * `src/lib/router.jsx` (router ringan berbasis History API: `Link`, `navigate`, `useLocation`, `resolveRoute`)
* **Deploy:** `vite.config.js` memakai `base: '/'` dan plugin `virtual:album-assets`; `vercel.json` menangani rewrite rute album ke `index.html`.

---

## 7. Prompt Siap Pakai untuk AI Code Generator
Salin dan tempel *prompt* di bawah ini bersama file `DESIGN.md` ini saat meminta AI membuatkan kode React:

> *"Buatkan website portofolio responsif dalam satu aplikasi React (menggunakan Tailwind CSS dan Lucide Icons) berdasarkan seluruh spesifikasi konten, palet warna, tipografi, dan tata letak di dalam `DESIGN.md`. Pastikan setiap foto dan thumbnail video memiliki ciri khas bingkai putih melengkung (`border-2 border-white rounded-2xl`) di atas latar belakang gelap (`#141414`), sediakan halaman album `/album/fotografi` dengan Lightbox modal dan `/album/videografi` dengan pemutar embed YouTube, serta buat tautan kontak (Email, Instagram) berfungsi secara interaktif. Gunakan placeholder gambar berkualitas tinggi dari Unsplash yang sesuai dengan deskripsi masing-masing foto di `DESIGN.md` agar siap saya ganti dengan aset asli saya."*