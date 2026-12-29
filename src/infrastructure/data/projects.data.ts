import type { Project } from '../../domain/entities/project'

export const projectsData: Project[] = [
  {
    slug: 'sge-filkom-ub-2026',
    title: 'Situs Resmi SGE FILKOM UB 2026',
    shortTitle: 'SGE FILKOM UB',
    tagline:
      'Situs resmi SGE FILKOM UB 2026 dengan informasi kabinet, berita, detail organisasi, dan open registration kepanitiaan',
    summary:
      'Berperan sebagai Front-end Developer untuk membangun fitur MVP situs resmi SGE FILKOM UB 2026, meliputi halaman detail organisasi, info kabinet, berita, serta open registration kepanitiaan.',
    overview:
      'Platform web resmi SGE FILKOM UB 2026 yang menjadi pusat informasi organisasi dan pendaftaran kepanitiaan. Sebagai Front-end Developer, saya fokus mengimplementasikan tampilan responsif dan alur interaksi pada fitur-fitur utama MVP.',
    problem:
      'Organisasi membutuhkan satu situs resmi yang rapi dan mudah diakses agar mahasiswa dapat melihat profil kabinet, membaca berita terbaru, mengenal detail organisasi, serta mendaftar kepanitiaan tanpa informasi yang tercecer.',
    solution:
      'Membangun antarmuka Next.js dan React berbasis TypeScript dengan Tailwind CSS sesuai desain Figma, memprioritaskan struktur informasi yang jelas, navigasi ringan, dan tampilan responsif di perangkat mobile maupun desktop.',
    result:
      'Fitur MVP situs resmi berhasil diluncurkan ke produksi dan mendukung 21 open registration kepanitiaan selama 1 periode SGE FILKOM UB 2026, serta menjadi pusat info kabinet dan berita organisasi.',
    category: 'web',
    categoryLabel: 'APLIKASI WEB',
    tag: 'Next.js',
    year: '2026',
    image: '/uploads/bem--1791361931453.jpg',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
    contributions: [
      'Berperan sebagai Front-end Developer dalam mengimplementasikan komponen antarmuka responsif sesuai desain Figma.',
      'Membangun halaman detail organisasi SGE FILKOM, informasi kabinet, dan kanal berita organisasi.',
      'Mengembangkan antarmuka alur open registration kepanitiaan yang mudah digunakan di desktop maupun mobile.',
      'Berkolaborasi dengan tim IT Solution untuk integrasi dan penyesuaian tampilan hingga rilis produksi.',
    ],
    keyFeatures: [
      'Halaman detail organisasi SGE FILKOM dan struktur info kabinet',
      'Open registration kepanitiaan dengan 21 pendaftaran dibuka dalam 1 periode',
      'Kanal berita dan pengumuman resmi organisasi',
      'Tata letak responsif dengan performa muat cepat berbasis Next.js',
    ],
    featured: true,
    order: 0,
    liveUrl: 'https://bemfilkom.ub.ac.id',
  },
  {
    slug: 'pkkmb-startup-academy-filkom-2026',
    title: 'SIMABA — PKKMB & Startup Academy FILKOM UB',
    shortTitle: 'PKKMB & Startup',
    tagline:
      'Platform orientasi mahasiswa baru untuk penugasan, absensi, dan pengelolaan peserta oleh panitia',
    summary:
      'Berperan sebagai Front-end Developer pada platform orientasi mahasiswa baru yang mencakup fitur penugasan dan absensi peserta, serta dashboard panitia untuk melihat data mahasiswa, menilai, dan membuat penugasan.',
    overview:
      'SIMABA adalah platform digital untuk mendukung rangkaian PKKMB & Startup Academy FILKOM UB 2026. Di sisi mahasiswa baru, situs ini mengelola penugasan, absensi, dan informasi kegiatan; di sisi panitia, tersedia fitur manajemen data mahasiswa, pembuatan tugas, dan penilaian.',
    problem:
      'Mengelola penugasan, absensi, dan penilaian untuk lebih dari 900 mahasiswa baru membutuhkan antarmuka web yang jelas dan terpisah antara kebutuhan peserta dan panitia agar proses orientasi berjalan tertib.',
    solution:
      'Membangun antarmuka React dan TypeScript yang modular dan responsif bersama tim PIT, memisahkan alur peserta dan alur panitia agar pengelolaan data mahasiswa, pembuatan tugas, serta penilaian mudah dioperasikan.',
    result:
      'Menghadirkan platform orientasi yang stabil untuk digunakan oleh 900+ mahasiswa baru dan panitia selama rangkaian PKKMB & Startup Academy FILKOM UB 2026.',
    category: 'web',
    categoryLabel: 'APLIKASI WEB',
    tag: 'React',
    year: '2026',
    image: '/uploads/screenshot-2026-10-06-231956-1791361954775.png',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Arsitektur Frontend'],
    contributions: [
      'Berperan sebagai Front-end Developer dalam membangun antarmuka responsif untuk mahasiswa baru dan panitia.',
      'Mengimplementasikan tampilan penugasan, absensi, serta kebutuhan informasi kegiatan bagi mahasiswa baru.',
      'Membangun fitur panitia untuk melihat data mahasiswa, membuat penugasan baru, dan melakukan penilaian.',
      'Berkolaborasi dengan tim PIT dalam integrasi fitur hingga siap digunakan saat masa orientasi.',
    ],
    keyFeatures: [
      'Portal mahasiswa baru untuk penugasan, absensi, dan informasi kegiatan',
      'Panel panitia untuk melihat dan mengelola data mahasiswa baru',
      'Fitur pembuatan penugasan dan penilaian hasil tugas peserta oleh panitia',
      'Antarmuka responsif berbasis komponen React dan TypeScript yang modular',
    ],
    featured: true,
    order: 1,
    liveUrl: 'https://simaba-filkom.ub.ac.id',
  },
  {
    slug: 'ktri-td-2026-robotics-uav',
    title: 'Sistem Robotika & UAV KTRI TD 2026',
    shortTitle: 'KTRI TD 2026 UAV',
    tagline:
      'Pengembangan sistem kelistrikan robotika dan UAV peraih Juara 2 nasional di KTRI TD 2026 IKN',
    summary:
      'Berkontribusi pada sistem kelistrikan robotika dan UAV, meliputi perancangan jalur kabel, integrasi komponen daya dan kontrol, serta penanganan gangguan selama uji coba kompetisi.',
    overview:
      'Proyek robotika dan UAV kompetitif untuk ajang KTRI TD 2026 di Ibu Kota Nusantara (IKN). Fokus kontribusi saya berada pada keandalan sistem kelistrikan, integrasi perangkat keras, dan dukungan telemetri.',
    problem:
      'Platform robot dan UAV membutuhkan sistem kelistrikan serta pengkabelan yang rapi dan andal agar tahan terhadap beban operasional, getaran, serta kebutuhan komunikasi telemetri di lapangan.',
    solution:
      'Merancang jalur pengkabelan terstruktur, mengintegrasikan distribusi daya dengan komponen kontrol dan sensor, serta menerapkan alur pengecekan dan troubleshooting yang cepat saat uji coba.',
    result:
      'Tim berhasil meraih Juara 2 nasional pada ajang KTRI TD 2026 di IKN dengan sistem kelistrikan yang stabil sepanjang kompetisi.',
    category: 'hardware',
    categoryLabel: 'ROBOTIKA / UAV',
    tag: 'Python',
    year: '2026',
    image: '/uploads/screenshot-2026-10-06-232210-1791361963602.png',
    techStack: [
      'Python',
      'Robotika',
      'Sistem UAV',
      'Pengkabelan Elektrikal',
      'Troubleshooting',
    ],
    contributions: [
      'Merancang dan mengerjakan pengkabelan serta integrasi komponen elektrikal pada platform robot dan UAV.',
      'Melakukan pengujian kestabilan daya dan troubleshooting gangguan selama tahap integrasi sistem.',
      'Berkolaborasi dengan tim lintas divisi untuk memastikan kesiapan perangkat keras saat uji coba lapangan.',
    ],
    keyFeatures: [
      'Distribusi daya elektrikal dengan jalur pengkabelan yang terstruktur',
      'Integrasi sensor telemetri dan perangkat kontrol pada platform UAV',
      'Kemudahan inspeksi dan penanganan gangguan saat operasi lapangan',
    ],
    featured: true,
    order: 2,
  },
  {
    slug: 'iqbal-laundry',
    title: 'Iqbal Laundry — Portal Layanan & Manajemen',
    shortTitle: 'Iqbal Laundry',
    tagline:
      'Aplikasi web layanan laundry untuk pelanggan, member, kurir, dan admin dengan integrasi Midtrans',
    summary:
      'Membangun frontend aplikasi layanan laundry menggunakan Next.js 16, React 19, dan TypeScript dengan fitur pemesanan antar-jemput, pelacakan pesanan, pembayaran Midtrans Snap, serta portal terpisah per peran.',
    overview:
      'Proyek perkuliahan berupa aplikasi web terintegrasi REST API yang menghubungkan empat peran pengguna — pelanggan tamu, member, kurir, dan admin — dalam satu alur pemesanan, pengantaran, pembayaran, dan pengelolaan operasional laundry.',
    problem:
      'Pemesanan cucian, pelacakan status, penugasan kurir, dan pencatatan pembayaran sulit dijaga konsistensinya jika tidak dipisahkan ke dalam antarmuka yang sesuai dengan kebutuhan masing-masing peran.',
    solution:
      'Mengembangkan frontend modular dengan Next.js 16 (App Router) yang dilengkapi autentikasi cookie, auto refresh token single-flight, proteksi rute dua lapis berbasis peran, validasi form dengan Zod, serta pembayaran Midtrans Snap dan Tunai/COD.',
    result:
      'Menghadirkan alur layanan laundry yang terstruktur mulai dari estimasi biaya, pelacakan pesanan tamu, bukti antar-jemput kurir, hingga laporan keuangan bulanan admin.',
    category: 'web',
    categoryLabel: 'APLIKASI WEB',
    tag: 'Next.js',
    year: '2026',
    image: '/uploads/iqbal-laundry.png',
    techStack: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'React Hook Form',
      'Zod',
      'Midtrans',
    ],
    contributions: [
      'Membangun antarmuka portal pelanggan, member, kurir, dan admin dengan validasi React Hook Form dan Zod.',
      'Mengimplementasikan HTTP client berbasis cookie autentikasi dengan mekanisme auto refresh token single-flight.',
      'Menyusun proteksi rute dua lapis di layer proxy Next.js dan RoleGuard sisi klien sesuai peran pengguna.',
      'Mengintegrasikan pembayaran Midtrans Snap, opsi lanjut/ulang bayar, Tunai/COD, serta pelacakan pesanan tamu.',
    ],
    keyFeatures: [
      'Katalog layanan, estimasi biaya otomatis, dan pemesanan antar-jemput dengan titik Google Maps',
      'Pelacakan pesanan tamu serta riwayat transaksi dan invoice di portal member',
      'Portal kurir dengan daftar tugas harian, rute Google Maps, dan unggah foto bukti antar-jemput',
      'Panel admin untuk kelola order, penugasan kurir, CRUD layanan, pengeluaran, dan laporan keuangan',
    ],
    featured: false,
    order: 3,
    repoUrl: 'https://github.com/fadhilabbr/IqbalLaundry',
  },
  {
    slug: 'parkir-ub',
    title: 'ParkirUB — Pemantauan Slot Parkir Kampus',
    shortTitle: 'ParkirUB',
    tagline:
      'Web pemantauan slot parkir Universitas Brawijaya dengan prediksi jam padat dan rekomendasi alternatif',
    summary:
      'Membangun antarmuka web statis ParkirUB menggunakan HTML5, CSS3, JavaScript (ES6), dan Bootstrap 5 untuk melihat ketersediaan slot, denah visual, prediksi jam sibuk, serta pelaporan kendala parkir.',
    overview:
      'Proyek perkuliahan berupa prototipe aplikasi web 11 halaman untuk membantu mahasiswa Universitas Brawijaya mengecek keterisian parkir tiap fakultas dengan dukungan Mode Tamu dan Akun SSO UB (demo).',
    problem:
      'Saat jam kuliah padat, mahasiswa sering kesulitan mengetahui area parkir mana yang masih tersedia, kapan puncak keramaian terjadi, dan ke mana harus mencari parkir alternatif.',
    solution:
      'Merancang antarmuka responsif dengan arsitektur CSS global-first dan modul JavaScript ES6 yang mencakup dashboard area favorit, filter status area, denah slot visual, grafik prediksi per jam, dan form laporan kejadian.',
    result:
      'Menghasilkan prototipe web 11 halaman yang ringan tanpa bundler dan sudah terdeploy di Vercel sebagai simulasi pemantauan parkir kampus Universitas Brawijaya.',
    category: 'web',
    categoryLabel: 'APLIKASI WEB',
    tag: 'JavaScript',
    year: '2026',
    image: '/uploads/parkir-ub.png',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Bootstrap Icons'],
    contributions: [
      'Membangun 11 halaman antarmuka web dengan pendekatan CSS global-first dan komponen UI yang konsisten.',
      'Mengimplementasikan alur Mode Tamu dan Akun SSO UB (demo) beserta pembatasan akses halaman berbasis sesi.',
      'Membuat grafik batang prediksi jam padat interaktif, filter status area parkir, dan modal denah slot visual.',
      'Menyimpan preferensi area favorit, data kendaraan, dan aplikasi navigasi pilihan di penyimpanan lokal browser.',
    ],
    keyFeatures: [
      'Dashboard ringkasan berisi maksimal 3 area favorit dan grafik prediksi jam padat per jam',
      'Daftar 5 area parkir fakultas dengan filter status (Lega, Hampir penuh, Penuh) dan denah visual',
      'Rekomendasi area alternatif terdekat lengkap dengan estimasi jarak, waktu, dan opsi aplikasi peta',
      'Form laporan kejadian, feedback bintang 1–5, profil mahasiswa, serta pengaturan kendaraan',
    ],
    featured: false,
    order: 4,
    repoUrl: 'https://github.com/fadhilabbr/UBParkir',
    liveUrl: 'https://ubparkir.vercel.app/',
  },
  {
    slug: 'saling-jaga-warga-filkom-ub-2026',
    title: 'Saling Jaga Warga (SJW) FILKOM UB 2026',
    shortTitle: 'SJW FILKOM UB',
    tagline:
      'Platform layanan kesehatan mental, konseling, dan ruang aman mahasiswa FILKOM UB oleh SGE FILKOM UB 2026',
    summary:
      'Berperan sebagai Front-end Developer dalam membangun antarmuka platform Saling Jaga Warga (SJW) FILKOM UB untuk layanan konseling, Whisper Wall, Hope Corner, artikel, dan buku saku mahasiswa.',
    overview:
      'Platform resmi Saling Jaga Warga (SJW) di bawah naungan SGE FILKOM UB 2026 (Social Equity and Environment bersama Biro IT Solutions) yang menghadirkan akses konseling, ruang berbagi anonim, pesan penyemangat, serta edukasi kesehatan mental bagi mahasiswa FILKOM UB.',
    problem:
      'Mahasiswa membutuhkan kanal yang aman, ramah, dan mudah diakses untuk mencari dukungan kesehatan mental, mendaftar konseling tanpa rasa sungkan, serta berbagi cerita atau harapan bersama sesama civitas akademika.',
    solution:
      'Membangun antarmuka web responsif yang terhubung ke REST API dengan alur layanan terstruktur—mencakup pilihan konseling (Konselor Sebaya, ULKT, DWP), pendaftaran dengan email UB, fitur Whisper Wall dan Hope Corner, artikel edukasi, FAQ, serta buku saku digital interaktif.',
    result:
      'Situs resmi SJW FILKOM UB 2026 berhasil diluncurkan ke produksi sebagai wadah dukungan sebaya, akses informasi konseling, dan ruang aman bagi mahasiswa FILKOM UB.',
    category: 'web',
    categoryLabel: 'APLIKASI WEB',
    tag: 'Next.js',
    year: '2026',
    image: '/uploads/sjw-filkom-ub.png',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
    contributions: [
      'Berperan sebagai Front-end Developer dalam mengimplementasikan antarmuka responsif dan navigasi layanan utama SJW FILKOM UB.',
      'Membangun tampilan informasi pilar konseling (Konselor Sebaya, ULKT, DWP), daftar profil konselor, serta alur pendaftaran konseling.',
      'Mengimplementasikan fitur interaktif seperti kartu fun fact harian, Whisper Wall, Hope Corner, bagian FAQ, dan penyematan buku saku digital.',
      'Berkolaborasi bersama tim IT Solution SGE FILKOM UB untuk integrasi frontend dengan layanan backend hingga rilis produksi.',
    ],
    keyFeatures: [
      'Akses informasi dan pendaftaran layanan konseling (Konselor Sebaya, ULKT, dan DWP) lengkap dengan profil konselor',
      'Ruang berbagi anonim Whisper Wall dan papan pesan penyemangat Hope Corner berbasis login mahasiswa',
      'Kartu edukasi harian "Tahukah kamu?", kanal artikel/video, serta bagian FAQ',
      'Buku saku digital tersemat (flipbook) yang dapat langsung dibaca di dalam situs',
    ],
    featured: false,
    order: 5,
    liveUrl: 'https://sjwfilkom.ub.ac.id/',
  },
]
