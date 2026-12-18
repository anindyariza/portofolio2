import albumAssets from 'virtual:album-assets';

// Aset lokal disimpan di folder public/assets/ dan diakses lewat BASE_URL.
// Situs di-deploy di root domain (Vercel), sehingga BASE_URL bernilai '/'.
const asset = (filename) => `${import.meta.env.BASE_URL}assets/${filename}`;

// Thumbnail resmi YouTube; dipakai sebagai pratinjau kartu videografi.
const youtubeThumbnail = (id) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const youtubeThumbnailFallback = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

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
      id: 'latar-belakang-1',
      src: asset('lb1.jpg'),
      alt: 'Dua siswi SMAN 2 Berau berdiskusi di koridor sekolah',
      caption: 'Dokumentasi lingkungan sekolah',
      width: 1400,
      height: 1050,
    },
    {
      id: 'latar-belakang-2',
      src: asset('lb2.jpg'),
      alt: 'Eksplorasi visual gua alami dengan pencahayaan dari celah cahaya',
      caption: 'Eksplorasi visual alam & gua',
      width: 1400,
      height: 1050,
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
      albumPath: '/album/fotografi',
    },
    {
      id: 'videografi',
      title: 'VIDEOGRAFI',
      description:
        'Mampu melakukan proses shooting video, mulai dari perencanaan, pengambilan gambar, hingga menghasilkan footage yang berkualitas.',
      albumPath: '/album/videografi',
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
    // Foto galeri 1: public/assets/fg1.jpg
    src: asset('fg1.jpg'),
    alt: 'Karya fotografi architectural dan candid portrait dua siswi di depan fasad bangunan putih',
    width: 1600,
    height: 1200,
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'nature-golden-grass',
    title: 'Golden Dew on Wild Grass',
    category: 'Alam & Detail',
    description:
      'Detail bulir rumput liar yang berkilau keemasan saat terkena cahaya matahari sore, dipertegas oleh tetesan embun dan benang jaring laba-laba di antara tangkainya.',
    // Foto galeri 2: public/assets/fg2.jpg
    src: asset('fg2.jpg'),
    alt: 'Karya fotografi close-up bulir rumput liar keemasan dengan tetesan embun dan benang jaring laba-laba',
    width: 1195,
    height: 896,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'labuan-cermin-pier',
    title: 'Landscape / Nature Spot',
    category: 'Lanskap Berau',
    description:
      'Dermaga kayu di tepi perairan danau jernih yang dikelilingi vegetasi hutan lebat (Labuan Cermin / Berau).',
    // Foto galeri 3: public/assets/fg3.jpg
    src: asset('fg3.jpg'),
    alt: 'Karya fotografi dermaga kayu di danau jernih yang dikelilingi hutan lebat',
    width: 1600,
    height: 1200,
    aspectClass: 'aspect-[3/2]',
  },
  {
    id: 'human-interest-boat',
    title: 'Human Interest & Water',
    category: 'Human Interest',
    description:
      'Perahu kayu kecil di perairan tenang dengan pantulan cahaya keemasan senja.',
    // Foto galeri 4: public/assets/fg4.jpg
    src: asset('fg4.jpg'),
    alt: 'Karya fotografi perahu kayu di perairan tenang dengan pantulan cahaya keemasan senja',
    width: 1600,
    height: 1200,
    aspectClass: 'aspect-[10/7]',
  },
];

const pickPhotoAlbumMeta = ({ title, category, description, alt, width, height }) => ({
  title,
  category,
  description,
  alt,
  width,
  height,
});

// Metadata kurasi untuk slot album fotografi. File dibaca otomatis dari
// public/assets/alfg01.jpg–alfg20.jpg; slot tanpa metadata memakai teks default.
export const ALBUM_PHOTO_META = {
  alfg01: pickPhotoAlbumMeta(PHOTOGRAPHY_WORKS[0]),
  alfg02: pickPhotoAlbumMeta(PHOTOGRAPHY_WORKS[1]),
  alfg03: pickPhotoAlbumMeta(PHOTOGRAPHY_WORKS[2]),
  alfg04: pickPhotoAlbumMeta(PHOTOGRAPHY_WORKS[3]),
};

export const ALBUM_PHOTOGRAPHY = albumAssets.map(({ slot, file }) => {
  const curated = ALBUM_PHOTO_META[slot];
  const slotNumber = slot.slice(4);

  return {
    id: slot,
    slot,
    title: curated?.title ?? `Karya Fotografi ${slotNumber}`,
    category: curated?.category ?? 'Album Fotografi',
    description:
      curated?.description ??
      'Karya fotografi dari album pilihan Anindya Riza Al-Fath.',
    alt: curated?.alt ?? `Karya fotografi album ${slot}`,
    src: asset(file),
    width: curated?.width ?? 1600,
    height: curated?.height ?? 1200,
  };
});

export const VIDEOGRAPHY_WORKS = [
  {
    id: 'jerat-maya',
    title: 'JERAT MAYA',
    subtitle: 'Film Pendek / Juara 2 Hari Anak Nasional Kab. Berau',
    thumbnailCaption: 'Jerat Maya: Juara 2 Lomba Hari Anak Nasional',
    description:
      'Kisah Maya, seorang siswi SMA yang perlahan terjerumus ke sisi gelap dunia maya hingga mengancam masa depannya. Terinspirasi dari kasus nyata di kalangan remaja, film pendek ini mengingatkan kita untuk bijak, waspada, dan menjaga batasan saat berinteraksi di internet dan media sosial.',
    youtubeId: 'N-cwhYQEKPs',
    youtubeUrl: 'https://youtu.be/N-cwhYQEKPs',
    thumbnailSrc: youtubeThumbnail('N-cwhYQEKPs'),
    thumbnailFallbackSrc: youtubeThumbnailFallback('N-cwhYQEKPs'),
    thumbnailAlt: 'Pratinjau video Jerat Maya',
    accentTint: 'from-[#0F274A]/70 via-[#132F5B]/40 to-[#141414]/85',
  },
  {
    id: 'museum-batubara',
    title: 'CAGAR BUDAYA MUSEUM BATUBARA',
    subtitle: 'Museum Batu Bara Teluk Bayur',
    thumbnailCaption: 'KOTA TUA - Museum Batu Bara Teluk Bayur',
    description:
      'Video dokumenter tentang Museum Batu Bara Teluk Bayur, cagar budaya di Kalimantan Timur yang menyimpan jejak sejarah pertambangan batu bara di Berau.',
    youtubeId: 'TUP6mygV3mg',
    youtubeUrl: 'https://youtu.be/TUP6mygV3mg',
    thumbnailSrc: youtubeThumbnail('TUP6mygV3mg'),
    thumbnailFallbackSrc: youtubeThumbnailFallback('TUP6mygV3mg'),
    thumbnailAlt: 'Pratinjau video Cagar Budaya Museum Batu Bara Teluk Bayur',
    accentTint: 'from-[#141414]/65 via-[#141414]/25 to-[#141414]/85',
  },
];

// Album videografi memakai penomoran slot alvd01–alvd20. Video tetap diputar
// lewat embed YouTube (tanpa file MP4 lokal); tambahkan entri baru dengan pola
// properti yang sama seperti VIDEOGRAPHY_WORKS.
export const ALBUM_VIDEOGRAPHY = [
  { ...VIDEOGRAPHY_WORKS[0], id: 'alvd01', slot: 'alvd01' },
  { ...VIDEOGRAPHY_WORKS[1], id: 'alvd02', slot: 'alvd02' },
];

export const CONTACT_DATA = {
  title: 'KONTAK.',
  lead: 'Terbuka untuk kolaborasi dokumentasi, proyek fotografi, maupun produksi video.',
  splitSeaLeftImage: asset('con1.jpg'),
  splitSeaRightImage: asset('con2.jpg'),
  splitSeaLeftAlt: 'Dua orang menaiki perahu di perairan tenang',
  splitSeaRightAlt: 'Siluet seseorang di perairan saat senja',
  email: 'anindyarizaalfath21@gmail.com',
  instagramHandle: '@GKITEMNINA',
  instagramHref: 'https://instagram.com/gkitemnina',
};
