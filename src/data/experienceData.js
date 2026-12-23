/**
 * Data pengalaman kerja dan praktik Sabila Alifia Sundawa.
 *
 * Cara mengedit atau menambah pengalaman:
 * - Ganti teks placeholder di `company` dan `period` dengan data sebenarnya.
 * - Jangan ragu menambah item baru di dalam array `experienceData`.
 * - Untuk menambah foto/video dokumentasi:
 *   1. Simpan file di `public/uploads/experience/`.
 *   2. Isi array `media` dengan objek:
 *      {
 *        id: 'exp-1-img-1',
 *        src: '/uploads/experience/nama-file.jpg', // atau .mp4 / .webm
 *        type: 'image', // 'image' atau 'video'
 *        title: 'Judul singkat',
 *        caption: 'Keterangan dokumentasi',
 *        category: 'E-Commerce'
 *      }
 */

export const experienceData = [
  {
    id: 'exp-1',
    role: 'E-Commerce Administrator',
    company: '[Nama Perusahaan / Brand — Dapat Diedit]',
    period: '[Periode — Dapat Diedit]',
    category: 'E-Commerce',
    description:
      'Mengelola administrasi toko online, pengelolaan produk, serta aktivitas operasional pada platform e-commerce.',
    highlights: ['Administrasi Toko', 'Pengelolaan Produk', 'Operasional Harian'],
    media: [],
  },
  {
    id: 'exp-2',
    role: 'TikTok Live dan Shopee Live Host',
    company: '[Nama Brand / Platform — Dapat Diedit]',
    period: '[Periode — Dapat Diedit]',
    category: 'Live Commerce',
    description:
      'Menjadi host TikTok Live dan Shopee Live, memperkenalkan produk, menjelaskan keunggulan produk, serta berinteraksi dengan calon pembeli.',
    highlights: ['Product Knowledge', 'Interaksi Audiens', 'Live Hosting'],
    media: [],
  },
  {
    id: 'exp-3',
    role: 'Content Promotion',
    company: '[Nama Brand / Project — Dapat Diedit]',
    period: '[Periode — Dapat Diedit]',
    category: 'Digital Marketing',
    description:
      'Membuat konten promosi untuk kebutuhan pemasaran produk dan media sosial.',
    highlights: ['Konsep Promosi', 'Copywriting Ringkas', 'Visual Produk'],
    media: [],
  },
  {
    id: 'exp-4',
    role: 'Social Media Management',
    company: '[Nama Akun / Brand — Dapat Diedit]',
    period: '[Periode — Dapat Diedit]',
    category: 'Social Media',
    description:
      'Mengelola konten media sosial, menyusun jadwal posting, memperhatikan waktu publikasi, dan memahami strategi engagement.',
    highlights: ['Content Scheduling', 'Publishing Timing', 'Engagement'],
    media: [],
  },
  {
    id: 'exp-5',
    role: 'Article Writer Intern',
    company: '[Nama Media / Perusahaan — Dapat Diedit]',
    period: '[Periode — Dapat Diedit]',
    category: 'Content Writing',
    description:
      'Memiliki pengalaman dalam penulisan artikel dan penyusunan konten informatif.',
    highlights: ['Penulisan Artikel', 'Riset Topik', 'Konten Informatif'],
    media: [],
  },
  {
    id: 'exp-6',
    role: 'Social Media Analyst',
    company: '[Nama Brand / Tim — Dapat Diedit]',
    period: '[Periode — Dapat Diedit]',
    category: 'Social Media',
    description:
      'Mempelajari performa konten dan interaksi audiens untuk memahami efektivitas media sosial.',
    highlights: ['Content Performance', 'Audience Interaction', 'Insight Dasar'],
    media: [],
  },
  {
    id: 'exp-7',
    role: 'Content Editing dan AI-assisted Creative Editing',
    company: '[Nama Project / Brand — Dapat Diedit]',
    period: '[Periode — Dapat Diedit]',
    category: 'Creative Editing',
    description:
      'Eksperimen penyuntingan konten kreatif, video pendek, dan visual berbantuan kecerdasan buatan untuk storytelling digital.',
    highlights: ['Video Editing', 'AI-assisted Visual', 'Digital Storytelling'],
    media: [],
  },
];

export default experienceData;
