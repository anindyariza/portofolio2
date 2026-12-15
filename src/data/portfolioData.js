// Aset lokal disimpan di folder public/assets/ dan diakses lewat BASE_URL
// agar tetap berjalan saat di-deploy di subfolder (mis. GitHub Pages).
const asset = (filename) => `${import.meta.env.BASE_URL}assets/${filename}`;

// TODO: Ganti seluruh URL placeholder Unsplash dan videoUrl null dengan aset asli Anda.

export const NAV_LINKS = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Latar Belakang', href: '#latar-belakang' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Fotografi', href: '#fotografi' },
  { label: 'Videografi', href: '#videografi' },
  { label: 'Kontak', href: '#kontak' },
];

export const HERO_DATA = {
  intro: 'Hey, my name is',
  title: 'ANINDYA.',
  subtitle: 'Photographer and Videographer',
  // Gambar latar homepage: letakkan file di public/assets/halaman_utama.jpg
  backgroundImage: asset('halaman_utama.jpg'),
  backgroundAlt: 'Latar belakang halaman utama Anindya Riza Al-Fath',
};

export const ABOUT_DATA = {
  watermark: 'Portofolio. — Anindya Riza Al-Fath',
  title: 'TENTANG SAYA.',
  subtitle: 'Profil Saya',
  description:
    'Saya mahasiswa Informatika yang punya passion di bidang fotografi dan seni visual. Lewat eksplorasi mandiri menggunakan kamera saya, saya fokus menangkap momen dan mengolahnya menjadi karya yang baik untuk dipublikasikan.',
  // Split-frame portrait: foto atas public/assets/me.jpg, foto bawah public/assets/me1.jpg
  splitPortraitTopImage: asset('me.jpg'),
  splitPortraitBottomImage: asset('me1.jpg'),
  splitPortraitTopAlt: 'Foto profil Anindya Riza Al-Fath',
  splitPortraitBottomAlt: 'Foto Anindya Riza Al-Fath saat berkegiatan',
};

export const BACKGROUND_DATA = {
  title: 'LATAR BELAKANG.',
  intro:
    'Saya memiliki latar belakang sekolah di SMAN 2 Berau. Di situ, saya mengembangkan skill fotografi dan videografi saya hingga lebih baik.',
  collageImages: [
    {
      id: 'school-corridor',
      src: 'https://images.unsplash.com/photo-1501979376754-2ff867a4f659?auto=format&fit=crop&w=1000&q=80',
      alt: 'Placeholder foto suasana koridor sekolah',
      caption: 'Dokumentasi lingkungan sekolah',
      width: 1000,
      height: 1250,
    },
    {
      id: 'cave-exploration',
      src: 'https://images.unsplash.com/photo-1754237495556-db3fb7268590?auto=format&fit=crop&w=1000&q=80',
      alt: 'Placeholder foto pemandangan gua alam dengan cahaya alami',
      caption: 'Eksplorasi visual alam & gua',
      width: 1000,
      height: 750,
    },
  ],
  education: [
    {
      institution: 'SMAN 2 Berau',
      detail: 'Lulus Pada Tahun 2025',
    },
    {
      institution: 'Institut Teknologi Kalimantan (ITK)',
      detail: 'Sekarang (Mahasiswa Informatika)',
    },
  ],
  experience: [
    {
      role: 'Creative Media and Design',
      detail: 'Sebagai tim Creative Media pada acara INFINITE VOL.5 (2026)',
    },
    {
      role: 'Badan Media Informasi',
      detail:
        'Sebagai Staff Produksi dan Media (ProMed) di HIMPUNAN MAHASISWA INFORMATIKA ITK (HMIF ITK) (2026)',
    },
  ],
};

export const SKILLS_DATA = {
  title: 'KEAHLIAN.',
  gearBrand: 'Canon',
  gearNote: 'Kamera & perlengkapan produksi visual',
  items: [
    {
      id: 'fotografi',
      title: 'FOTOGRAFI',
      description:
        'Mampu menghasilkan foto-foto dengan komposisi, angle, dan pencahayaan yang tepat sehingga mendukung kebutuhan dokumentasi dan publikasi.',
    },
    {
      id: 'videografi',
      title: 'VIDEOGRAFI',
      description:
        'Mampu melakukan proses shooting video, mulai dari perencanaan, pengambilan gambar, hingga menghasilkan footage yang berkualitas.',
    },
  ],
};

export const PHOTOGRAPHY_WORKS = [
  {
    id: 'arch-portrait',
    title: 'Architectural & Candid Portrait',
    category: 'Portrait & Arsitektur',
    description:
      'Komposisi minimalis yang memadukan subjek candid di depan fasad bangunan putih dengan permainan garis dan cahaya natural.',
    // Placeholder Unsplash untuk fasad bangunan putih minimalis
    src: 'https://images.unsplash.com/photo-1553031775-0aaee2273970?auto=format&fit=crop&w=1200&q=80',
    alt: 'Placeholder karya foto architectural dan candid portrait di fasad bangunan putih minimalis',
    width: 1200,
    height: 1500,
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'nature-silhouette',
    title: 'Nature Vertical Silhouette',
    category: 'Alam & Golden Hour',
    description:
      'Siluet pepohonan tinggi di kawasan hutan saat cahaya keemasan matahari menembus kanopi.',
    src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    alt: 'Placeholder karya foto siluet pepohonan hutan saat cahaya matahari terbit atau terbenam',
    width: 1200,
    height: 1600,
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'labuan-cermin-pier',
    title: 'Landscape / Nature Spot',
    category: 'Lanskap Berau',
    description:
      'Dermaga kecil di tepi perairan danau jernih yang dikelilingi vegetasi hutan lebat (Labuan Cermin / Berau).',
    src: 'https://images.unsplash.com/photo-1768431508072-4b3bd3328dee?auto=format&fit=crop&w=1400&q=80',
    alt: 'Placeholder karya foto dermaga kecil di danau jernih yang dikelilingi hutan lebat',
    width: 1400,
    height: 933,
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'human-interest-boat',
    title: 'Human Interest & Water',
    category: 'Human Interest',
    description:
      'Perahu kayu kecil membelah perairan tenang dengan pantulan cahaya keemasan senja.',
    src: 'https://images.unsplash.com/photo-1539420882751-f10ace23f160?auto=format&fit=crop&w=1400&q=80',
    alt: 'Placeholder karya foto perahu kayu di perairan tenang dengan pantulan cahaya keemasan',
    width: 1400,
    height: 980,
    aspectClass: 'aspect-[10/7]',
  },
];

export const VIDEOGRAPHY_WORKS = [
  {
    id: 'jerat-maya',
    title: 'JERAT MAYA',
    subtitle: 'Karya Film Pendek / Video Penghargaan',
    thumbnailCaption: 'Jerat Maya: Penghargaan & Visual Poster',
    description:
      'Proyek videografi bertema kesadaran digital dengan visual piala penghargaan emas berlatar biru.',
    thumbnailSrc:
      'https://images.unsplash.com/photo-1518117940395-1ac64e773a75?auto=format&fit=crop&w=1200&q=80',
    thumbnailAlt: 'Placeholder thumbnail video Jerat Maya menampilkan piala penghargaan',
    accentTint: 'from-[#0F274A]/85 via-[#132F5B]/60 to-[#141414]/90',
    // TODO: Isi dengan tautan YouTube / Google Drive video asli Jerat Maya
    videoUrl: null,
  },
  {
    id: 'museum-batubara',
    title: 'CAGAR BUDAYA MUSEUM BATUBARA',
    subtitle: 'Museum Batu Bara Teluk Bayur',
    thumbnailCaption: 'KOTA TUA - Museum Batu Bara Teluk Bayur',
    description:
      'Dokumentasi visual cagar budaya dan arsitektur bersejarah Museum Batu Bara Teluk Bayur.',
    thumbnailSrc:
      'https://images.unsplash.com/photo-1770345742900-63aa2c6d3e18?auto=format&fit=crop&w=1200&q=80',
    thumbnailAlt:
      'Placeholder thumbnail video Cagar Budaya Museum Batu Bara Teluk Bayur menampilkan fasad bangunan bersejarah',
    accentTint: 'from-[#141414]/75 via-[#141414]/35 to-[#141414]/90',
    // TODO: Isi dengan tautan YouTube / Google Drive video asli Museum Batu Bara Teluk Bayur
    videoUrl: null,
  },
];

export const CONTACT_DATA = {
  title: 'KONTAK.',
  lead: 'Terbuka untuk kolaborasi dokumentasi, proyek fotografi, maupun produksi video.',
  splitSeaImage:
    'https://images.unsplash.com/photo-1742504436769-3d3039fdc801?auto=format&fit=crop&w=1200&q=80',
  splitSeaLeftAlt: 'Placeholder foto perahu di laut biru bagian kiri',
  splitSeaRightAlt: 'Placeholder foto perahu di laut biru bagian kanan',
  email: '11251017@student.itk.ac.id',
  whatsappDisplay: '085753807946',
  whatsappHref: 'https://wa.me/6285753807946',
  instagramHandle: '@GKITEMNINA',
  instagramHref: 'https://instagram.com/gkitemnina',
};
