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

// Tiga proyek pemrograman di bagian Keahlian. Setiap kartu membuka repositori
// GitHub masing-masing di tab baru; tangkapan layar diambil dari public/assets/.
export const PROGRAMMING_PROJECTS = {
  eyebrow: 'Karya Teknis',
  title: 'PROYEK PEMROGRAMAN.',
  intro:
    'Eksplorasi teknis di luar karya visual: sistem operasi mini, kamus digital berbasis struktur data, dan simulasi pathfinding.',
  items: [
    {
      id: 'prabroroos',
      index: '01',
      title: 'PrabroroOS',
      category: 'Sistem Operasi Mini',
      description:
        'Sistem operasi mini x86 32-bit yang berjalan di QEMU dengan shell interaktif, banner versi 1.0, dan perintah help untuk menjelajahi fiturnya.',
      tags: ['x86 32-bit', 'QEMU', 'Shell CLI'],
      repoUrl: 'https://github.com/anindyariza/PrabroroOS',
      screenshot: asset('prabroroos.png'),
      screenshotAlt:
        'Tangkapan layar shell PrabroroOS di QEMU dengan banner Mini OS x86 32-bit versi 1.0 dan prompt root@prabroro',
      screenshotWidth: 1917,
      screenshotHeight: 1040,
    },
    {
      id: 'kamus-batak-toba',
      index: '02',
      title: 'Kamus Bahasa Batak Toba',
      category: 'Kamus Digital',
      description:
        'Kamus digital dua arah Batak Toba dan Indonesia dengan pencarian kosakata serta autocomplete berbasis Red-Black Tree, dilengkapi interaksi multimedia untuk kosakata budaya tertentu.',
      tags: ['C++17', 'Red-Black Tree', 'Vanilla JS'],
      repoUrl: 'https://github.com/anindyariza/kamus-bahasa-batak-toba',
      siteUrl: 'https://kamus-bahasa-batak-toba.vercel.app/',
      screenshot: asset('kamus-bahasa-batak-toba.png'),
      screenshotAlt:
        'Tangkapan layar halaman utama Kamus Batak Toba dengan judul Kamus Batak Toba, ilustrasi buku, statistik lema, dan formulir pencarian dua arah',
      screenshotWidth: 1912,
      screenshotHeight: 1075,
    },
    {
      id: 'bomberman-pathfinding',
      index: '03',
      title: 'Bomberman Pathfinding',
      category: 'Simulasi Pathfinding',
      description:
        'Arena simulasi Bomberman 2D berbasis web untuk membandingkan lima algoritma pathfinding (BFS, Dijkstra, UCS, GBFS, dan A*) dalam mode Player vs Bot maupun Bot vs Bot.',
      tags: ['Python', 'FastAPI', 'HTML5 Canvas'],
      repoUrl: 'https://github.com/anindyariza/Bomberman-Pathfinding',
      screenshot: asset('bomberman.jpg'),
      screenshotAlt:
        'Tangkapan layar menu utama Bomberman Pathfinding dengan tombol Player Vs Bot dan Bot Vs Bot',
      screenshotWidth: 1843,
      screenshotHeight: 977,
    },
  ],
};

// Metadata kurasi untuk slot album fotografi. File dibaca otomatis dari
// public/assets/alfg01.jpg–alfg36.jpg; slot tanpa metadata memakai teks default.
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
  alfg13: {
    title: 'Golden Hour Over the Lake',
    category: 'Lanskap & Pantai',
    description:
      'Panorama danau saat senja dengan langit keemasan, garis hutan di kejauhan, dan vegetasi tepi air yang membingkai pandangan.',
    alt: 'Panorama danau saat senja dengan langit keemasan dan hutan di kejauhan',
    width: 1600,
    height: 1200,
  },
  alfg14: {
    title: 'Dewdrops on a Green Leaf',
    category: 'Alam & Detail',
    description:
      'Makro sehelai daun hijau yang dipenuhi butiran embun, menonjolkan tekstur permukaan dan pantulan cahaya pada setiap tetesnya.',
    alt: 'Makro daun hijau dengan butiran embun di permukaannya',
    width: 1600,
    height: 1200,
  },
  alfg15: {
    title: 'Stilt Hut on the Lake',
    category: 'Lanskap & Pantai',
    description:
      'Rumah panggung kayu kecil berdiri di tengah danau yang tenang, memantulkan siluet hutan dan langit di permukaan air.',
    alt: 'Rumah panggung kayu di tengah danau tenang dengan pantulan hutan',
    width: 1600,
    height: 900,
  },
  alfg16: {
    title: 'Backlit Grass at Dawn',
    category: 'Alam & Detail',
    description:
      'Helai rumput liar diterpa cahaya pagi dari belakang, menghadirkan rim light dan bokeh lembut di antara tangkainya.',
    alt: 'Rumput liar dengan cahaya pagi dari belakang dan bokeh lembut',
    width: 1600,
    height: 1200,
  },
  alfg17: {
    title: 'Senja di Tepi Danau',
    category: 'Lanskap & Pantai',
    description:
      'Cahaya senja keemasan menyelimuti tepi danau, memperlihatkan rumah panggung, jembatan kayu, dan pantulan langit di genangan air.',
    alt: 'Tepi danau saat senja dengan rumah panggung, jembatan kayu, dan pantulan langit keemasan',
    width: 1600,
    height: 1200,
  },
  alfg18: {
    title: 'Night Ride to Gunung Tembak',
    category: 'Human Interest',
    description:
      'Empat pemuda berpose di dalam angkutan kota saat malam, ditemani papan tujuan Gunung Tembak dan gantungan khas di kaca depan.',
    alt: 'Empat pemuda di dalam angkutan kota saat malam dengan papan tujuan Gunung Tembak',
    width: 1600,
    height: 1200,
  },
  alfg19: {
    title: 'Boats on the Dry Lakebed',
    category: 'Lanskap & Pantai',
    description:
      'Dua perahu kayu terdampar di dasar danau yang surut, dikelilingi tanah berlumut dan sisa batang pohon.',
    alt: 'Dua perahu kayu terdampar di dasar danau yang surut dan berlumut',
    width: 1600,
    height: 1200,
  },
  alfg20: {
    title: 'Morning Dew in the Grass',
    category: 'Alam & Detail',
    description:
      'Tetesan embun bergantung di helai rumput liar, ditangkap dari jarak dekat dengan latar gelap yang membuat subjek menonjol.',
    alt: 'Helai rumput liar dengan tetesan embun berkilau di latar gelap',
    width: 1600,
    height: 1200,
  },
  alfg21: {
    title: 'Clouds Beyond the Fence',
    category: 'Lanskap & Pantai',
    description:
      'Langit senja dengan awan bergulung di balik pagar besi, membingkai hamparan hijau dan jaringan listrik yang melintang.',
    alt: 'Langit senja berawan di balik pagar besi dengan hamparan hijau',
    width: 1600,
    height: 1200,
  },
  alfg22: {
    title: 'Memancing di Danau yang Surut',
    category: 'Human Interest',
    description:
      'Seorang anak berdiri di tepi danau yang surut sambil memancing, dengan ember di sampingnya dan pantulan langit di genangan air.',
    alt: 'Anak memancing di tepi danau yang surut dengan ember di sampingnya',
    width: 1600,
    height: 1200,
  },
  alfg23: {
    title: 'Palm Trees and Power Lines',
    category: 'Lanskap & Pantai',
    description:
      'Deretan pohon kelapa menjulang di bawah langit biru cerah, bersilangan dengan kabel listrik dan tiang lampu jalan.',
    alt: 'Pohon kelapa menjulang di langit biru dengan kabel listrik melintang',
    width: 1600,
    height: 1200,
  },
  alfg24: {
    title: 'Fly on the Blue Railing',
    category: 'Satwa',
    description:
      'Seekor lalat hinggap di ujung pagar kayu biru yang lapuk, dengan latar bokeh rerumputan dan struktur jembatan.',
    alt: 'Seekor lalat hinggap di ujung pagar kayu biru yang lapuk',
    width: 1600,
    height: 1200,
  },
  alfg25: {
    title: 'Golden Hour by the Water',
    category: 'Human Interest',
    description:
      'Sekelompok pemuda berkumpul di tepi danau saat cahaya senja keemasan, sebagian duduk di bebatuan dan satu orang bersiap di atas perahu.',
    alt: 'Sekelompok pemuda berkumpul di tepi danau saat senja keemasan dengan perahu kayu',
    width: 1600,
    height: 1200,
  },
  alfg26: {
    title: 'Fire in the Sky Over the Lake',
    category: 'Lanskap & Pantai',
    description:
      'Awan senja menyala keemasan di atas danau yang tenang, memantulkan cahaya matahari dan siluet perbukitan di permukaan air.',
    alt: 'Langit senja keemasan di atas danau tenang dengan pantulan cahaya',
    width: 1600,
    height: 1200,
  },
  alfg27: {
    title: 'Silhouette by the Night Water',
    category: 'Human Interest',
    description:
      'Siluet seorang pria berdiri di tepi air pada malam hari, diterangi pantulan cahaya terang yang bergetar di permukaan.',
    alt: 'Siluet pria berdiri di tepi air pada malam hari dengan pantulan cahaya',
    width: 1600,
    height: 1200,
  },
  alfg28: {
    title: 'Blue Boardwalk Over the Lake',
    category: 'Lanskap & Pantai',
    description:
      'Jembatan kayu biru membelah danau yang tenang di bawah langit biru cerah, dikelilingi rimbun pohon dan awan putih.',
    alt: 'Jembatan kayu biru di atas danau tenang dengan langit biru berawan',
    width: 1600,
    height: 1200,
  },
  alfg29: {
    title: 'Selfie at Golden Hour',
    category: 'Human Interest',
    description:
      'Sepasang anak muda berfoto selfie dengan ponsel di tepi pagar biru, hangat oleh cahaya matahari sore.',
    alt: 'Sepasang anak muda berfoto selfie dengan ponsel di tepi pagar biru saat sore',
    width: 1600,
    height: 1200,
  },
  alfg30: {
    title: 'Misty Morning by the Boat',
    category: 'Lanskap & Pantai',
    description:
      'Sebuah perahu kayu berhenti di tepi danau berkabut, memperlihatkan pantulan langit pagi dan hamparan tanaman air.',
    alt: 'Perahu kayu di tepi danau berkabut dengan pantulan langit pagi',
    width: 1600,
    height: 1200,
  },
  alfg31: {
    title: 'Night at Miko Cafe',
    category: 'Human Interest',
    description:
      'Suasana malam di Miko Cafe: kerumunan penonton, panggung kecil dengan lampu warna, dan layar proyektor yang menyala.',
    alt: 'Suasana malam di Miko Cafe dengan penonton, panggung, dan layar proyektor',
    width: 1600,
    height: 1200,
  },
  alfg32: {
    title: 'Morning Ride on the Boardwalk',
    category: 'Lanskap & Pantai',
    description:
      'Dua orang bersepeda di atas jembatan kayu yang meliuk di atas danau, diselimuti kabut pagi dan cahaya lembut.',
    alt: 'Dua orang bersepeda di jembatan kayu di atas danau saat kabut pagi',
    width: 1600,
    height: 900,
  },
  alfg33: {
    title: 'Senja di Rumah Panggung',
    category: 'Lanskap & Pantai',
    description:
      'Matahari terbenam di balik bangunan panggung kayu di tepi pantai, memperlihatkan kereta perahu di atas pasir, deretan lampu hias, dan ombak kecil yang mendekati bibir pantai.',
    alt: 'Bangunan panggung kayu di tepi pantai saat matahari terbenam dengan kereta perahu di pasir dan lampu hias',
    width: 1600,
    height: 1200,
  },
  alfg34: {
    title: 'Pastel Sky at Dusk',
    category: 'Lanskap & Pantai',
    description:
      'Awan tipis memenuhi langit senja dengan gradasi ungu kebiruan, jingga, dan merah muda yang lembut.',
    alt: 'Langit senja dengan awan tipis berwarna ungu kebiruan, jingga, dan merah muda lembut',
    width: 1600,
    height: 1200,
  },
  alfg35: {
    title: 'Lampu Hias di Langit Senja',
    category: 'Lanskap & Pantai',
    description:
      'Deretan lampu hias menggantung pada kabel yang membentang diagonal di langit senja, dari biru gelap di kiri atas hingga cahaya keemasan di ufuk.',
    alt: 'Deretan lampu hias menggantung pada kabel di langit senja dengan gradasi biru gelap ke keemasan',
    width: 1600,
    height: 1200,
  },
  alfg36: {
    title: 'Ombak Tenang di Tepi Pantai',
    category: 'Lanskap & Pantai',
    description:
      'Ombak kecil menyapu pasir pantai di bawah langit biru pucat, dengan siluet kapal dan pulau kecil di garis cakrawala.',
    alt: 'Ombak kecil menyapu pasir pantai dengan siluet kapal dan pulau di garis cakrawala',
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
