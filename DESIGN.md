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
* **Kanan:** Navigasi *smooth-scroll* ke `#tentang`, `#latar-belakang`, `#keahlian`, `#fotografi`, `#videografi`, `#kontak`.

### B. Hero Section (`#home`)
* **Layout:** *Full-screen* (`min-h-screen`), rata tengah (*centered*).
* **Background:** Foto makro alam/tumbuhan hijau gelap dengan *overlay* gelap agar teks putih sangat kontras.
* **Konten Teks:**
  * Sub-judul atas: `Hey, my name is`
  * Judul Utama (Besar): `ANINDYA.`
  * Sub-judul bawah: `Photographer and Videographer`
  * *CTA Button (Opsional):* Tombol minimalis `"Lihat Karya"` (scroll ke galeri) & `"Hubungi Saya"`.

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
* **Layout:** Grid 2 kolom (Kiri: Ilustrasi kamera film vintage, *film roll*, dan *clapperboard* bergaya *flat/textured illustration*; Kanan: Daftar keahlian dan *gear*).
* **Konten Teks (Kanan):**
  * Judul: `KEAHLIAN.`
  * Badge/Brand Gear: **Canon** (tampilkan ikon/badge kamera Canon).
  * **Card 1 — FOTOGRAFI:** *"Mampu menghasilkan foto-foto dengan komposisi, angle, dan pencahayaan yang tepat sehingga mendukung kebutuhan dokumentasi dan publikasi."*
  * **Card 2 — VIDEOGRAFI:** *"Mampu melakukan proses shooting video, mulai dari perencanaan, pengambilan gambar, hingga menghasilkan footage yang berkualitas."*
  * **Gaya Kartu (Diperbarui):** Kedua kartu memakai bingkai putih seragam (`border-2 border-white/90`, radius `16px`, latar `#1E1E1E`) tanpa offset atau border asimetris, dan masing-masing merupakan tautan ke halaman album: `Buka Album FOTOGRAFI` → `/album/fotografi` dan `Buka Album VIDEOGRAFI` → `/album/videografi` dengan ikon panah. Saat hover/fokus, border berubah menjadi aksen biru `#3B82F6`.

### F. Galeri Fotografi (`#fotografi`)
* **Layout:** *Bento Grid* / *Asymmetric Masonry Grid* dengan bingkai putih (`border-2 border-white rounded-2xl`), dilengkapi fitur **Lightbox Modal** saat foto diklik untuk melihat ukuran penuh.
* **Judul Section:** `FOTOGRAFI.`
* **Daftar Aset Foto (4 Karya Utama):**
  1. *Architectural & Candid Portrait:* Dua siswi berhijab menghadap fasad bangunan putih minimalis.
  2. *Golden Dew on Wild Grass:* Close-up bulir rumput liar yang berkilau keemasan saat *golden hour*, dengan tetesan embun dan benang jaring laba-laba di antara tangkainya.
  3. *Landscape / Nature Spot:* Dermaga/jembatan kecil biru di tengah danau jernih yang dikelilingi hutan lebat (Labuan Cermin / Berau).
  4. *Human Interest & Water:* Dua orang menaiki perahu kayu kecil membelah perairan tenang dengan pantulan cahaya keemasan.

### G. Karya Videografi (`#videografi`)
* **Layout:** 2 Card Video besar bertumpuk vertikal atau berdampingan (*2-column showcase*) dengan *thumbnail* berbingkai putih, tombol *Play* interaktif, dan tautan eksternal.
* **Judul Section:** `VIDEOGRAFI.`
* **Daftar Proyek Video:**
  1. **JERAT MAYA**
     * *Thumbnail:* Piala penghargaan emas dengan latar biru dan judul "Jerat Maya" (diambil dari YouTube).
     * *Aksi:* Tombol `"Tonton Video"` membuka modal berisi embed YouTube `https://youtu.be/N-cwhYQEKPs`, plus tautan eksternal ke YouTube.
  2. **CAGAR BUDAYA MUSEUM BATUBARA (Museum Batu Bara Teluk Bayur)**
     * *Thumbnail:* Fasad bangunan Museum Batu Bara Teluk Bayur dengan plang nama "KOTA TUA - Museum Batu Bara Teluk Bayur" (diambil dari YouTube).
     * *Aksi:* Tombol `"Tonton Video"` membuka modal berisi embed YouTube `https://youtu.be/TUP6mygV3mg`, plus tautan eksternal ke YouTube.

### H. Halaman Album Fotografi & Videografi (`/album/fotografi` & `/album/videografi`)
* **Rute Publik:** `/album/fotografi` (Album 01) dan `/album/videografi` (Album 02), dibuka dari kedua kartu Keahlian. `vercel.json` me-rewrite `/album/:path*` ke `/index.html` agar URL dapat diakses dan di-refresh langsung di Vercel; rute album yang tidak dikenal menampilkan halaman 404 dengan tautan kembali.
* **Navigasi & Scroll:** Di halaman album, Navbar menampilkan tautan `Beranda`, `Fotografi`, `Videografi` (aktif dengan garis biru), dan tombol `Kembali ke Keahlian` (`/#keahlian`); menu seluler menampilkan daftar yang sama. Scroll-spy hanya aktif di beranda. Halaman album memakai scroll normal (kelas `html.album-route` menonaktifkan scroll snap per layar), dan setiap perpindahan rute menggulir ke atas serta memfokuskan konten utama.
* **Hero Album:** Breadcrumb `Portofolio. / Album / <Kategori>`, pil label `Album 01 — Fotografi` / `Album 02 — Videografi`, judul besar `FOTOGRAFI.` / `VIDEOGRAFI.`, garis aksen biru, paragraf deskripsi, dua tombol (`Kembali ke Keahlian` dan tautan ke album lainnya), serta panel meta berisi jumlah karya, kategori/platform, dan rentang slot album (`alfg01–alfg20` / `alvd01–alvd20`).
* **Album Fotografi (`/album/fotografi`):**
  * File foto dibaca otomatis dari `public/assets/alfg01`–`alfg20` (`.jpg`, `.jpeg`, `.png`, `.webp`) melalui plugin Vite `virtual:album-assets`; metadata kurasi tersimpan di `ALBUM_PHOTO_META`.
  * Grid rapi berbingkai putih dengan rasio `4:3`, badge slot `alfg01`–`alfg20`, label kategori dan judul pada scrim bawah, tombol perbesar, filter kategori (`Semua`, `Portrait & Arsitektur`, `Alam & Detail`, `Lanskap Berau`, `Human Interest`), empty state bila belum ada foto, dan `LightboxModal` (navigasi panah kiri/kanan, Escape, fokus kembali ke kartu).
  * Karya saat ini: `alfg01`–`alfg04` (karya yang sama dengan `fg1`–`fg4`).
* **Album Videografi (`/album/videografi`):**
  * Daftar video memakai penomoran slot `alvd01`–`alvd20` di `ALBUM_VIDEOGRAPHY`; tidak ada file MP4 lokal, semua video diputar lewat embed YouTube.
  * Kartu video berbingkai putih `aspect-video` dengan thumbnail YouTube (fallback `hqdefault`), badge slot `alvd01`/`alvd02`, tombol putar, judul, deskripsi, tombol `Tonton Video` (membuka `VideoModal`), dan tautan `Buka di YouTube`.
  * Karya saat ini: `alvd01` Jerat Maya, `alvd02` Cagar Budaya Museum Batu Bara.
* **Penutup Album:** Kartu CTA `Album Lainnya` untuk berpindah antara Fotografi ↔ Videografi, tombol `Kembali ke Keahlian`, dan footer identitas.
* **Responsif & Aksesibilitas:** Target sentuh minimal `44px`, fokus keyboard terlihat, `prefers-reduced-motion` dihormati lewat `MotionConfig reducedMotion="user"` dan media query CSS, tanpa overflow horizontal pada lebar 320–1440px.

### I. Kontak & Footer (`#kontak`)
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
  * `PhotographyGallery.jsx` (termasuk `LightboxModal.jsx`)
  * `VideographySection.jsx` (termasuk `VideoModal.jsx`)
  * `ContactSection.jsx`
  * `src/pages/PhotographyAlbum.jsx` (halaman `/album/fotografi`)
  * `src/pages/VideographyAlbum.jsx` (halaman `/album/videografi`)
  * `src/pages/NotFoundPage.jsx` (halaman 404 untuk rute album tak dikenal)
  * `src/components/AlbumHero.jsx` & `AlbumOutro.jsx` (kerangka halaman album)
  * `src/lib/router.jsx` (router ringan berbasis History API: `Link`, `navigate`, `useLocation`, `resolveRoute`)
* **Deploy:** `vite.config.js` memakai `base: '/'` dan plugin `virtual:album-assets`; `vercel.json` menangani rewrite rute album ke `index.html`.

---

## 7. Prompt Siap Pakai untuk AI Code Generator
Salin dan tempel *prompt* di bawah ini bersama file `DESIGN.md` ini saat meminta AI membuatkan kode React:

> *"Buatkan website portofolio responsif dalam satu aplikasi React (menggunakan Tailwind CSS dan Lucide Icons) berdasarkan seluruh spesifikasi konten, palet warna, tipografi, dan tata letak di dalam `DESIGN.md`. Pastikan setiap foto dan thumbnail video memiliki ciri khas bingkai putih melengkung (`border-2 border-white rounded-2xl`) di atas latar belakang gelap (`#141414`), lengkapi galeri fotografi dengan fitur Lightbox modal saat diklik, dan buat tautan kontak (Email, Instagram) serta tombol video berfungsi secara interaktif. Gunakan placeholder gambar berkualitas tinggi dari Unsplash yang sesuai dengan deskripsi masing-masing foto di `DESIGN.md` agar siap saya ganti dengan aset asli saya."*