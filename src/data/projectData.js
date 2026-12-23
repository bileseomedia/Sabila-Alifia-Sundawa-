/**
 * Data daftar project portofolio Sabila Alifia Sundawa.
 *
 * Urutan tampil di website mengikuti properti `order` (angka kecil tampil lebih dulu).
 *
 * Cara menambah project baru atau foto/video:
 * 1. Simpan file foto/video ke `public/uploads/projects/`.
 * 2. Isi `coverImage` dengan path relatif, contoh: '/uploads/projects/cover-proj-1.jpg'.
 * 3. Tambahkan dokumentasi tambahan ke array `gallery`:
 *    {
 *      id: 'proj-1-media-1',
 *      src: '/uploads/projects/detail-1.jpg',
 *      type: 'image', // 'image' atau 'video'
 *      title: 'Judul Media',
 *      caption: 'Keterangan dokumentasi',
 *      category: 'E-Commerce Management'
 *    }
 */

export const PROJECT_CATEGORIES = [
  'All',
  'E-Commerce Management',
  'Live Commerce',
  'Social Media Management',
  'Content Creation',
  'Digital Marketing',
  'Organization & Event Management',
  'Creative Editing & AI Animation',
];

export const projectData = [
  {
    id: 'proj-1',
    order: 1,
    title: 'Operasional & Katalog E-Commerce',
    category: 'E-Commerce Management',
    role: 'E-Commerce Administrator',
    period: '[Periode — Dapat Diedit]',
    description:
      'Pengelolaan struktur katalog produk, administrasi pesanan harian, serta optimalisasi tampilan etalase toko digital.',
    process:
      'Melakukan pendataan SKU produk, menyusun deskripsi informatif, serta memantau alur pemrosesan pesanan secara berkala.',
    tags: ['Administrasi Toko', 'Katalog Produk', 'Operasional'],
    coverImage: '',
    gallery: [],
  },
  {
    id: 'proj-2',
    order: 2,
    title: 'Sesi Interaktif TikTok & Shopee Live',
    category: 'Live Commerce',
    role: 'Live Commerce Host',
    period: '[Periode — Dapat Diedit]',
    description:
      'Sesi siaran langsung interaktif untuk mengenalkan detail produk, menjawab pertanyaan audiens secara real-time, dan membangun kedekatan dengan calon pembeli.',
    process:
      'Menyiapkan poin utama keunggulan produk, mengatur alur presentasi siaran langsung, dan berinteraksi aktif dengan penonton.',
    tags: ['TikTok Live', 'Shopee Live', 'Interaksi Audiens'],
    coverImage: '',
    gallery: [],
  },
  {
    id: 'proj-3',
    order: 3,
    title: 'Kampanye Konten & Editorial Media Sosial',
    category: 'Social Media Management',
    role: 'Social Media & Content Creator',
    period: '[Periode — Dapat Diedit]',
    description:
      'Perencanaan kalender editorial, pembuatan konten visual promosi, serta penjadwalan publikasi sesuai jam aktif audiens.',
    process:
      'Riset ide konten, penyusunan jadwal unggahan terstruktur, pembuatan materi visual, dan evaluasi interaksi audiens.',
    tags: ['Content Planning', 'Scheduling', 'Engagement'],
    coverImage: '',
    gallery: [],
  },
  {
    id: 'proj-4',
    order: 4,
    title: 'Publikasi & Dokumentasi PKKMB Manajemen',
    category: 'Organization & Event Management',
    role: 'Ketua Pelaksana PKKMB',
    period: '[Periode — Dapat Diedit]',
    description:
      'Koordinasi pelaksanaan acara penyambutan mahasiswa baru bertema "Embrace Your Inner Light, Celebrate Your New Journey." bersama tim kepanitiaan.',
    process:
      'Perencanaan konsep acara, koordinasi lintas divisi, pengelolaan jadwal kegiatan, serta dokumentasi momen utama.',
    tags: ['Leadership', 'Event Coordination', 'HIMMA'],
    coverImage: '',
    gallery: [],
  },
  {
    id: 'proj-5',
    order: 5,
    title: 'Eksplorasi Visual & AI Creative Editing',
    category: 'Creative Editing & AI Animation',
    role: 'Creative Editor',
    period: '[Periode — Dapat Diedit]',
    description:
      'Eksperimen penyuntingan video pendek dan visual kreatif berbantuan kecerdasan buatan untuk kebutuhan storytelling digital.',
    process:
      'Konsep visual, penyuntingan transisi video, serta eksplorasi elemen animasi kreatif.',
    tags: ['Video Editing', 'AI-assisted Creative', 'Storytelling'],
    coverImage: '',
    gallery: [],
  },
];

export default projectData;
