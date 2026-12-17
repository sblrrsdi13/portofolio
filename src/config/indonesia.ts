// Keep the same slugs in both languages so switching languages preserves the page.
type Translation = {
  description: string;
  detailDescription: string;
  features: string[];
};
export const entries: Record<string, Translation> = {
  portofolio: {
    description:
      'Portofolio pribadi untuk menampilkan karya, keahlian, dan pengalaman saya.',
    detailDescription:
      'Saya menggunakan Next.js App Router, React, TypeScript, dan Node.js untuk membangun portofolio yang mudah dijelajahi di berbagai ukuran layar.',
    features: [
      'Galeri proyek',
      'Tata letak responsif',
      'Implementasi Next.js dan TypeScript',
    ],
  },
  'gg-ignite': {
    description:
      'Kerangka gim klub di Roblox dengan penyimpanan data, pengaturan progres, dan animasi antarmuka.',
    detailDescription:
      'GG Ignite menggabungkan modul permainan, data pemain yang tersimpan antarsesi, serta layanan yang bisa digunakan kembali dalam pengalaman klub di Roblox.',
    features: [
      'Penyimpanan data dan progres pemain',
      'Animasi antarmuka untuk aksi utama',
      'Arsitektur layanan Luau yang dapat digunakan kembali',
    ],
  },
  medrecord: {
    description:
      'Aplikasi klinik dengan autentikasi pengguna dan dasbor pengelolaan rekam medis pasien.',
    detailDescription:
      'MedRecord membantu staf klinik mengelola data pasien melalui dasbor responsif. Aplikasi ini menggunakan Next.js, TypeScript, dan Tailwind CSS.',
    features: [
      'Dasbor responsif',
      'Pengelolaan rekam medis pasien',
      'Implementasi Next.js dan TypeScript',
    ],
  },
  'code-generation-and-optimization-using-ibm-granite': {
    description:
      'Praktik membuat dan mengoptimalkan kode dengan bantuan IBM Granite.',
    detailDescription:
      'Pelatihan penggunaan IBM Granite untuk menghasilkan dan meninjau kode, menyusun instruksi untuk AI, serta mendokumentasikan alur kerja pengembangan.',
    features: [
      'Model IBM Granite',
      'Pembuatan kode',
      'Optimasi kode dengan AI',
      'Teknik menyusun instruksi',
    ],
  },
  'Memulai-Dasar-pemrograman-untuk-menjadi-pengembang-software': {
    description:
      'Dasar pengembangan perangkat lunak menggunakan HTML, CSS, dan JavaScript sesuai standar KBJI 2015.',
    detailDescription:
      'Materi mencakup analisis kebutuhan aplikasi, perencanaan perubahan, pemrograman dasar, dan dokumentasi pekerjaan pengembangan perangkat lunak.',
    features: [
      'Analisis kebutuhan aplikasi',
      'Perencanaan dan diagram alur',
      'Perubahan aplikasi',
      'Dokumentasi pemrograman',
    ],
  },
  'Pengenalan-Ke-logika-pemograman-(Programming-Logic-101)': {
    description: 'Pengenalan logika pemrograman dan algoritma untuk pemula.',
    detailDescription:
      'Materi meliputi gerbang logika, dekomposisi, pengenalan pola, abstraksi, dan penulisan algoritma untuk menyelesaikan masalah sehari-hari.',
    features: [
      'Dasar logika dan algoritma',
      'Gerbang logika',
      'Berpikir komputasional',
      'Penerapan pada masalah nyata',
    ],
  },
};
export const skillNotes: Record<string, string> = {
  Luau: 'Sistem permainan Roblox, modul, dan layanan gim.',
  React: 'Antarmuka berbasis komponen dan pengelolaan state.',
  'Next.js': 'App Router, SEO, dan pembuatan halaman statis.',
  TypeScript: 'Tipe data yang membantu mendeteksi kesalahan sejak awal.',
  'Tailwind CSS': 'Tata letak responsif dan gaya antarmuka yang konsisten.',
  JavaScript: 'Interaksi di browser dan logika aplikasi.',
  MySQL: 'Penyimpanan data terstruktur dan dasbor.',
  PostgreSQL: 'Pengelolaan data terstruktur untuk aplikasi.',
  Git: 'Kontrol versi dan kolaborasi pengembangan.',
};
