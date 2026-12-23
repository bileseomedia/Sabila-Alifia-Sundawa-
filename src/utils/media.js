/**
 * Utilitas pengelolaan path dan tipe media lokal (foto & video di public/uploads/).
 */

const VIDEO_EXTENSIONS = ['.mp4', '.webm'];
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];

/**
 * Mengembalikan URL relatif yang aman untuk deployment static/Vite.
 */
export function resolveMediaSrc(src) {
  if (!src || typeof src !== 'string') return '';
  const trimmed = src.trim();
  if (!trimmed) return '';

  // Tolak Base64 data URL sesuai ketentuan performa & kerapian repository
  if (trimmed.startsWith('data:')) {
    console.warn('Base64 media diabaikan. Simpan file di public/uploads/ dan gunakan path relatif.');
    return '';
  }

  // Izinkan URL eksternal https jika suatu saat diperlukan
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  // Pastikan path relatif ke folder public diawali '/'
  return trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
}

/**
 * Menentukan apakah item media berupa video atau gambar.
 */
export function getMediaType(item) {
  if (!item) return 'image';
  const declared = (item.type || item.mediaType || '').toLowerCase();
  if (declared === 'video') return 'video';
  if (declared === 'image') return 'image';

  const src = (item.src || item.url || '').toLowerCase().split('?')[0];
  if (VIDEO_EXTENSIONS.some((ext) => src.endsWith(ext))) return 'video';
  if (IMAGE_EXTENSIONS.some((ext) => src.endsWith(ext))) return 'image';
  return 'image';
}

/**
 * Menormalisasi objek media agar konsisten dipakai di MediaGallery & Lightbox.
 */
export function normalizeMediaItem(item, fallbackCategory = '') {
  if (!item) return null;
  const src = resolveMediaSrc(item.src || item.url || item.mediaUrl || '');
  if (!src) return null;

  return {
    id: item.id || src,
    src,
    type: getMediaType(item),
    title: item.title || '',
    caption: item.caption || '',
    category: item.category || fallbackCategory || 'Dokumentasi',
  };
}

/**
 * Menormalisasi daftar media dan membuang entri kosong.
 */
export function normalizeMediaList(items = [], fallbackCategory = '') {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => normalizeMediaItem(item, fallbackCategory))
    .filter(Boolean);
}
