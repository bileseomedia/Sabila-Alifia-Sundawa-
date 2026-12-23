Portofolio Personal — Sabila Alifia Sundawa (Playful Pastel Edition)

Website portofolio personal bergaya Playful Pastel — Cute, Whimsical, Colorful & Interactive berbasis React + Vite + Tailwind CSS. Website ini berjalan sebagai static frontend murni (tanpa database, tanpa Firebase/Supabase, tanpa login, dan tanpa Admin Dashboard). Seluruh teks, pengalaman, project, serta foto/video dikelola langsung melalui file JavaScript di folder src/data/ dan media lokal di public/uploads/.

1. Highlight Konsep Visual
Palet Warna Playful Pastel: Soft Pink (#F5C6D6), Baby Blue (#BFDDF2), Butter Yellow (#F8E5A5), Sage Green (#C6D8BB), Cream (#FFF7EB), Lavender (#DCD1F1), Soft Peach (#F5D0B5), dan Warm White (#FFFCF7) — bergantian secara harmonis di tiap section.
Tipografi Playful & Nyaman Dibaca (Google Fonts legal):
DynaPuff: Judul utama, heading, angka, dan aksen bubbly.
Fredoka: Navigasi, tombol, badge, sticker, dan filter kategori.
Caveat: Catatan kecil bergaya scrapbook.
Nunito: Paragraf panjang yang bersih dan nyaman dibaca.
Dekorasi & Elemen Timbul (Soft 3D Clay): Layered SVG Wave Dividers antar section, pola polkadot bervariasi, organic morphing blobs, clouds, flower doodles, stars/sparkles, washi tape, puffy embossed cards, tactile 3D buttons, dan radial navigation bergaya macaron.
Light Mode (Playful Pastel, default) & Twilight Mode: Toggle opsional di header atas.
Aksesibel & Responsif: Mendukung prefers-reduced-motion, navigasi keyboard (Escape, ArrowLeft, ArrowRight), serta tata letak adaptif untuk desktop, laptop, tablet, dan smartphone.
2. Cara Instalasi & Menjalankan di Komputer Lokal

Pastikan Node.js sudah terpasang (disarankan versi 18 atau lebih baru).

Buka terminal di dalam folder project sabila-portfolio.
Instal dependency:
bash
npm install
Jalankan server pengembangan lokal:
bash
npm run dev
Buka alamat yang tampil di terminal (biasanya http://localhost:5173).
Build produksi (untuk memastikan tidak ada error sebelum deploy):
bash
npm run build
Opsional — melihat hasil build produksi secara lokal:
bash
npm run preview
3. Struktur Folder Project
text
sabila-portfolio/
├── public/
│   ├── assets/                 # Aset pendukung umum
│   └── uploads/                # Semua foto & video dokumentasi portofolio
│       ├── profile/            # Foto profil utama & About
│       ├── experience/         # Foto/video pengalaman kerja
│       ├── organization/       # Foto/video HIMMA & PKKMB
│       ├── projects/           # Cover & galeri dokumentasi project
│       └── showcase/           # Foto/video Visual Scrapbook
├── src/
│   ├── components/
│   │   ├── DecorativeElements.jsx # WaveDivider, FlowerDoodle, FluffyCloud, Stars, WashiTape, StickerBadge
│   │   ├── Navbar.jsx          # Header atas, pill nav, rainbow scroll bar & toggle tema
│   │   ├── RadialSidebar.jsx   # Navigasi orbit melingkar di pojok kanan bawah
│   │   ├── Hero.jsx            # Pembuka poster Playful Pastel & potret arch scrapbook
│   │   ├── About.jsx           # Polaroid frame, education stamp & 3 clay pillar cards
│   │   ├── Experience.jsx      # Perjalanan pengalaman dengan kartu pastel & washi tape
│   │   ├── Organization.jsx    # Scrapbook PKKMB & pinboard HIMMA + galeri dokumentasi
│   │   ├── VerticalShowcase.jsx# Visual Scrapbook interaktif dengan tab vertikal
│   │   ├── Projects.jsx        # Selected Works bento asimetris + filter kategori berjumlah
│   │   ├── ProjectModal.jsx    # Modal detail project & carousel media
│   │   ├── Skills.jsx          # Bubble sticker Hard Skills & Soft Skills
│   │   ├── Contact.jsx         # Kartu undangan & 3D puffy buttons (WA, Email, LinkedIn, IG)
│   │   ├── Footer.jsx          # Footer & tombol Back to Top
│   │   ├── ThemeToggle.jsx     # Toggle Pastel / Twilight Mode
│   │   ├── MediaGallery.jsx    # Galeri foto/video bergaya scrapbook + filter kategori
│   │   ├── EditorialFrame.jsx  # Frame foto/video dengan placeholder ilustrasi kamera pastel
│   │   ├── Lightbox.jsx        # Preview foto/video layar penuh + prev/next
│   │   ├── Reveal.jsx          # Animasi scroll reveal bouncy ringan
│   │   └── Toast.jsx           # Notifikasi singkat (contoh: salin email)
│   ├── context/
│   │   └── ThemeContext.jsx    # Pengaturan Pastel Light Mode (default) & Twilight Mode
│   ├── data/                   # ⭐ Edit seluruh isi portofolio di folder ini
│   │   ├── profileData.js
│   │   ├── experienceData.js
│   │   ├── organizationData.js
│   │   ├── projectData.js
│   │   ├── showcaseData.js
│   │   └── skillsData.js
│   ├── hooks/
│   │   ├── useReveal.js
│   │   ├── useScrollSpy.js
│   │   └── useToast.js
│   ├── utils/
│   │   └── media.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
├── vercel.json
├── .gitignore
└── README.md
4. Cara Mengedit Informasi Portofolio

Anda tidak perlu mengubah komponen tampilan. Cukup edit file di folder src/data/:

Konten yang ingin diubah	File yang dibuka
Nama, headline, deskripsi profil, pendidikan, foto profil, kontak	src/data/profileData.js
Daftar pengalaman, nama perusahaan/brand, periode kerja, dokumentasi	src/data/experienceData.js
Informasi HIMMA, Ketua Pelaksana PKKMB, galeri organisasi	src/data/organizationData.js
Daftar project, urutan tampil (order), kategori, cover, galeri	src/data/projectData.js
Isi arsip tipografi vertikal (Visual Scrapbook)	src/data/showcaseData.js
Hard Skills & Soft Skills	src/data/skillsData.js
Contoh Menambah Pengalaman Baru

Buka src/data/experienceData.js, lalu tambahkan objek baru di dalam array experienceData:

js
{
  id: 'exp-8',
  role: 'Social Media Intern',
  company: 'Nama Perusahaan / Brand',
  period: 'Jan 2026 – Mar 2026',
  category: 'Social Media',
  description: 'Ringkasan aktivitas dan kontribusi utama.',
  highlights: ['Content Plan', 'Copywriting'],
  media: [],
},
Contoh Menambah Project Baru

Buka src/data/projectData.js, lalu tambahkan objek baru di dalam array projectData:

js
{
  id: 'proj-6',
  order: 6,
  title: 'Judul Project Baru',
  category: 'Content Creation',
  role: 'Content Creator',
  period: '2026',
  description: 'Penjelasan singkat mengenai project.',
  process: 'Langkah-langkah pengerjaan project.',
  tags: ['Konten', 'Digital Marketing'],
  coverImage: '/uploads/projects/cover-proj-6.jpg',
  gallery: [],
},
5. Cara Menambahkan Foto

Format yang didukung: JPG, JPEG, PNG, WEBP (disarankan ukuran < 500 KB–1 MB agar cepat dimuat).

Simpan file foto ke subfolder yang sesuai di dalam public/uploads/:
public/uploads/profile/foto-sabila.jpg
public/uploads/experience/live-01.jpg
public/uploads/organization/pkkmb-01.jpg
public/uploads/projects/katalog-01.webp
public/uploads/showcase/creative-01.jpg
Isi path relatif yang selalu diawali /uploads/... (jangan gunakan Base64 atau path lokal komputer seperti /Users/...):
Foto profil utama di src/data/profileData.js:
js
profileImage: '/uploads/profile/foto-sabila.jpg',
Foto dokumentasi di experienceData.js, organizationData.js, projectData.js, atau showcaseData.js:
js
{
  id: 'org-1',
  src: '/uploads/organization/pkkmb-01.jpg',
  type: 'image',
  title: 'Dokumentasi PKKMB Manajemen',
  caption: 'Momen pembukaan acara bersama seluruh panitia.',
  category: 'PKKMB',
}
6. Cara Menambahkan Video

Format yang didukung: MP4 dan WEBM (disarankan ringan, < 10–15 MB).

Simpan video ke folder yang sesuai di dalam public/uploads/, misalnya public/uploads/projects/live-clip.mp4.
Tambahkan objek dengan type: 'video' pada data terkait:
js
{
  id: 'proj-2-video-1',
  src: '/uploads/projects/live-clip.mp4',
  type: 'video',
  title: 'Cuplikan Sesi Live Commerce',
  caption: 'Interaksi bersama penonton saat pengenalan produk.',
  category: 'Live Commerce',
}

Video tidak diputar otomatis dengan suara dan menyediakan tombol kontrol lengkap di modal & Lightbox.

7. Cara Upload ke GitHub

Penting: Setiap foto/video baru di folder public/uploads/ wajib ikut di-commit dan di-push ke GitHub agar muncul setelah Vercel selesai deploy ulang.

Buat repository baru di GitHub (contoh: sabila-portfolio).
Buka terminal di dalam folder sabila-portfolio, lalu jalankan:
bash
git init
git add .
git commit -m "Playful Pastel personal portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME_ANDA/sabila-portfolio.git
git push -u origin main
Setiap kali ada pembaruan konten atau foto/video baru:
bash
git add .
git commit -m "Update konten dan dokumentasi portofolio"
git push
8. Cara Deployment ke Vercel
Buka https://vercel.com dan masuk dengan akun GitHub Anda.
Klik Add New… → Project.
Pilih repository sabila-portfolio lalu klik Import.
Pastikan pengaturan build (terdeteksi otomatis dari vercel.json):
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Environment Variables: Tidak diperlukan.
Klik Deploy. Setelah selesai, bagikan tautan publik dari Vercel (contoh: https://sabila-portfolio.vercel.app) kepada recruiter atau HRD.
Setiap push ke branch main di GitHub akan otomatis memperbarui website di Vercel.
