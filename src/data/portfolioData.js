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

// Metadata kurasi untuk slot album fotografi. File dibaca otomatis dari
// public/assets/alfg01.jpg–alfg20.jpg; slot tanpa metadata memakai teks default.
export const ALBUM_PHOTO_META = {
  alfg01: {
    title: 'Architectural & Candid Portrait',
    category: 'Portrait & Arsitektur',
    description:
      'Komposisi minimalis yang memadukan subjek candid di depan fasad bangunan putih dengan permainan garis dan cahaya natural.',
    alt: 'Karya fotografi architectural dan candid portrait dua siswi di depan fasad bangunan putih',
    width: 1600,
    height: 1200,
  },
  alfg02: {
    title: 'Golden Dew on Wild Grass',
    category: 'Alam & Detail',
    description:
      'Detail bulir rumput liar yang berkilau keemasan saat terkena cahaya matahari sore, dipertegas oleh tetesan embun dan benang jaring laba-laba di antara tangkainya.',
    alt: 'Karya fotografi close-up bulir rumput liar keemasan dengan tetesan embun dan benang jaring laba-laba',
    width: 1195,
    height: 896,
  },
  alfg03: {
    title: 'Landscape / Nature Spot',
    category: 'Lanskap & Pantai',
    description:
      'Dermaga kayu di tepi perairan danau jernih yang dikelilingi vegetasi hutan lebat (Labuan Cermin / Berau).',
    alt: 'Karya fotografi dermaga kayu di danau jernih yang dikelilingi hutan lebat',
    width: 1600,
    height: 1200,
  },
  alfg04: {
    title: 'Human Interest & Water',
    category: 'Human Interest',
    description:
      'Perahu kayu kecil di perairan tenang dengan pantulan cahaya keemasan senja.',
    alt: 'Karya fotografi perahu kayu di perairan tenang dengan pantulan cahaya keemasan senja',
    width: 1600,
    height: 1200,
  },
  alfg05: {
    title: 'Batik Air in Flight',
    category: 'Aviasi',
    description:
      'Pesawat Batik Air melintas di langit biru cerah, memperlihatkan livery batik yang khas pada badan dan ekornya.',
    alt: 'Pesawat Batik Air terbang di langit biru cerah',
    width: 1600,
    height: 1200,
  },
  alfg06: {
    title: 'Water Salute for Sriwijaya Air',
    category: 'Aviasi',
    description:
      'Water salute dari kendaraan pemadam kebakaran bandara menyambut pesawat Sriwijaya Air, dengan menara ATC dan perbukitan hijau di latar belakang.',
    alt: 'Pesawat Sriwijaya Air disemprot water salute oleh kendaraan pemadam kebakaran bandara',
    width: 1600,
    height: 1200,
  },
  alfg07: {
    title: 'Lunar Surface Detail',
    category: 'Alam & Detail',
    description:
      'Detail permukaan Bulan yang menampilkan kawah, mare gelap, dan tekstur permukaannya, diabadikan dari Bumi dengan lensa tele.',
    alt: 'Foto detail permukaan Bulan dengan kawah dan area gelap',
    width: 1600,
    height: 1200,
  },
  alfg08: {
    title: 'Sparrow on the Rooftop',
    category: 'Satwa',
    description:
      'Burung gereja bertengger di tepi atap beton, dengan dedaunan hijau yang melebur menjadi bokeh hangat di belakangnya.',
    alt: 'Burung gereja bertengger di tepi atap dengan latar bokeh hijau',
    width: 1600,
    height: 1200,
  },
  alfg09: {
    title: 'Morning Glory in Dew',
    category: 'Alam & Detail',
    description:
      'Bunga morning glory putih dengan gradasi ungu dan tetesan embun, ditangkap dari jarak dekat di bawah cahaya lembut.',
    alt: 'Bunga morning glory putih dan ungu dengan tetesan embun',
    width: 1600,
    height: 1200,
  },
  alfg10: {
    title: 'Golden Hour at the Shore',
    category: 'Lanskap & Pantai',
    description:
      'Matahari terbenam di garis cakrawala, memantulkan cahaya keemasan di atas ombak dan siluet pohon kelapa di tepi pantai.',
    alt: 'Matahari terbenam di pantai dengan siluet pohon kelapa dan pantulan cahaya di air',
    width: 1600,
    height: 1200,
  },
  alfg11: {
    title: 'Lone Tree in the Sea',
    category: 'Lanskap & Pantai',
    description:
      'Sebatang pohon berdiri kokoh di tengah perairan biru kehijauan, dikelilingi ombak kecil dan langit mendung yang tenang.',
    alt: 'Pohon tunggal berdiri di tengah laut berwarna biru kehijauan',
    width: 1600,
    height: 1200,
  },
  alfg12: {
    title: 'Songbird on Bamboo',
    category: 'Satwa',
    description:
      'Burung kecil bertengger di ranting bambu, diapit dedaunan hijau dengan latar langit pucat yang bersih.',
    alt: 'Burung kecil bertengger di ranting bambu di antara dedaunan hijau',
    width: 1600,
    height: 1200,
  },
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

// Album videografi memakai penomoran slot alvd01–alvd20. Video tetap diputar
// lewat embed YouTube (tanpa file MP4 lokal); tambahkan entri baru dengan pola
// properti yang sama ke dalam array ini.
export const ALBUM_VIDEOGRAPHY = [
  {
    id: 'alvd01',
    slot: 'alvd01',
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
    id: 'alvd02',
    slot: 'alvd02',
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
