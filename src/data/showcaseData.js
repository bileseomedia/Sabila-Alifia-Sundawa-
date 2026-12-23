/**
 * Data untuk bagian Editorial Visual Archive (navigasi vertikal interaktif).
 *
 * Cara menambahkan foto atau video ke salah satu kategori:
 * 1. Simpan file di `public/uploads/showcase/`.
 * 2. Tambahkan objek ke dalam array `items` pada kategori yang sesuai:
 *    {
 *      id: 'show-org-1',
 *      src: '/uploads/showcase/himma-event.jpg',
 *      type: 'image', // 'image' atau 'video'
 *      title: 'Judul Dokumentasi',
 *      caption: 'Keterangan singkat foto atau video',
 *      category: 'ORGANIZATION'
 *    }
 */

export const VERTICAL_CATEGORIES = [
  'ABOUT ME',
  'EXPERIENCE',
  'ORGANIZATION',
  'SELECTED WORKS',
  'CREATIVE SPACE',
];

export const showcaseData = {
  'ABOUT ME': {
    caption:
      'Dokumentasi personal & keseharian sebagai mahasiswa Manajemen di Pradita University.',
    placeholderTitles: ['Potret Personal', 'Momen Kampus'],
    items: [],
  },
  EXPERIENCE: {
    caption:
      'Rangkaian aktivitas praktis dalam administrasi e-commerce, live commerce, dan pengelolaan konten.',
    placeholderTitles: ['Sesi Live Commerce', 'Operasional E-Commerce'],
    items: [],
  },
  ORGANIZATION: {
    caption:
      'Momen kolaborasi bersama Himpunan Mahasiswa Manajemen (HIMMA) dan kepanitiaan PKKMB.',
    placeholderTitles: ['Publikasi HIMMA', 'Kegiatan PKKMB Manajemen'],
    items: [],
  },
  'SELECTED WORKS': {
    caption:
      'Kurasi dokumentasi proyek pemasaran digital, kampanye sosial media, dan penulisan artikel.',
    placeholderTitles: ['Konten Promosi', 'Artikel & Editorial'],
    items: [],
  },
  'CREATIVE SPACE': {
    caption:
      'Ruang eksplorasi video editing, desain konten promosi, dan eksperimen AI-assisted creative editing.',
    placeholderTitles: ['Eksplorasi Visual', 'Video Editing & AI Creative'],
    items: [],
  },
};

export default showcaseData;
