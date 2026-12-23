/**
 * Data pengalaman organisasi (HIMMA) dan kepemimpinan (PKKMB).
 *
 * Catatan konsistensi:
 * Nama organisasi resmi adalah Himpunan Mahasiswa Manajemen (HIMMA).
 *
 * Cara menambahkan dokumentasi foto/video organisasi:
 * 1. Simpan file di `public/uploads/organization/`.
 * 2. Tambahkan objek ke dalam array `gallery`:
 *    {
 *      id: 'org-1',
 *      src: '/uploads/organization/dokumentasi-pkkmb.jpg',
 *      type: 'image', // atau 'video' untuk .mp4 / .webm
 *      title: 'Dokumentasi PKKMB Manajemen',
 *      caption: 'Keterangan singkat kegiatan',
 *      category: 'PKKMB' // contoh: 'HIMMA' atau 'PKKMB'
 *    }
 */

export const organizationData = {
  himma: {
    name: 'Himpunan Mahasiswa Manajemen (HIMMA)',
    shortName: 'HIMMA',
    role: 'Divisi Publikasi dan Dokumentasi',
    description:
      'Pembuatan konten publikasi kegiatan organisasi serta dokumentasi acara.',
    highlights: ['Publikasi Kegiatan', 'Dokumentasi Acara', 'Visual Informasi'],
  },
  leadership: {
    title: 'Ketua Pelaksana PKKMB Program Studi Manajemen',
    theme: 'Embrace Your Inner Light, Celebrate Your New Journey.',
    description:
      'Pengalaman dalam mengoordinasikan kegiatan, bekerja sama dengan tim, mengatur pelaksanaan acara, dan memastikan kegiatan berjalan sesuai rencana.',
    highlights: [
      'Koordinasi Tim',
      'Manajemen Acara',
      'Perencanaan Eksekusi',
      'Komunikasi Lintas Divisi',
    ],
  },
  gallery: [],
};

export default organizationData;
