/**
 * Data profil utama, pendidikan, dan kontak Sabila Alifia Sundawa.
 *
 * Cara mengganti foto profil:
 * 1. Simpan foto (JPG, JPEG, PNG, atau WEBP) ke folder `public/uploads/profile/`.
 * 2. Isi nilai `profileImage` atau `aboutImage` dengan path relatif seperti:
 *    '/uploads/profile/foto-sabila.jpg'
 */

export const profileData = {
  hero: {
    name: 'Sabila Alifia Sundawa',
    greeting: 'Hello, I am',
    badgeLabel: 'Creative Personal Portfolio',
    headline: 'Exploring Business, Digital Creativity & Beyond.',
    description:
      'Mahasiswa S1 Manajemen di Pradita University yang memiliki ketertarikan pada bidang Business, E-Commerce, Digital Marketing, dan Communication.',
    availabilityLabel: 'Open to Collaborate',
    profileImage: '', // Contoh: '/uploads/profile/hero-sabila.jpg'
    profileCaption: 'Sabila Alifia Sundawa — S1 Manajemen, Pradita University',
  },
  about: {
    title: 'A Little About Me',
    description:
      'Saya merupakan mahasiswa S1 Manajemen di Pradita University yang memiliki ketertarikan pada bidang bisnis, e-commerce, digital marketing, dan komunikasi. Saya memiliki pengalaman dalam administrasi e-commerce, pembuatan konten promosi, live commerce, pengelolaan media sosial, serta kegiatan organisasi kampus. Saya senang mempelajari hal baru, mencoba pengalaman berbeda, bekerja sama dalam tim, dan mengembangkan kemampuan melalui berbagai project.',
    education: {
      university: 'Pradita University',
      major: 'S1 Manajemen',
      period: '2025 – Sekarang',
    },
    interests: ['Business', 'E-Commerce', 'Digital Marketing', 'Communication'],
    pillars: [
      {
        title: 'Curious Learner',
        desc: 'Antusias mengeksplorasi dunia bisnis digital, tren pemasaran, dan kreativitas baru.',
      },
      {
        title: 'Collaborative Spirit',
        desc: 'Terbiasa bekerja selaras dalam tim organisasi maupun operasional brand.',
      },
      {
        title: 'Creative Communicator',
        desc: 'Menyampaikan pesan produk secara hangat melalui konten dan live commerce.',
      },
    ],
    aboutImage: '', // Contoh: '/uploads/profile/about-sabila.jpg'
  },
  contact: {
    headline: "Let's Connect and Create Something Meaningful.",
    description:
      'Terbuka untuk peluang kolaborasi, magang, manajemen media sosial, e-commerce, live commerce, maupun diskusi seputar bisnis dan komunikasi digital.',
    email: 'sabilatgr06@gmail.com',
    whatsappNumber: '082249803252',
    whatsapp: 'https://wa.me/6282249803252',
    linkedin:
      'https://www.linkedin.com/in/sabila-alifia-sundawa-982aa7360?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    instagram: 'https://www.instagram.com/sbilalifia_?evlk=NnFzZ3d3aGp4MzN6',
  },
};

export default profileData;
