import type { Locale } from '../../domain/entities/locale'
import type { Project } from '../../domain/entities/project'

type LocalizedProjectFields = Pick<
  Project,
  | 'title'
  | 'shortTitle'
  | 'tagline'
  | 'summary'
  | 'overview'
  | 'problem'
  | 'solution'
  | 'result'
  | 'categoryLabel'
  | 'techStack'
  | 'contributions'
  | 'keyFeatures'
>

type BaseProject = Omit<Project, keyof LocalizedProjectFields>

interface BilingualProjectEntry {
  base: BaseProject
  locales: Record<Locale, LocalizedProjectFields>
}

const projectEntries: BilingualProjectEntry[] = [
  {
    base: {
      slug: 'sge-filkom-ub-2026',
      category: 'web',
      tag: 'Next.js',
      year: '2026',
      image: '/uploads/bem--1791361931453.jpg',
      featured: true,
      order: 0,
      liveUrl: 'https://bemfilkom.ub.ac.id',
    },
    locales: {
      id: {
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
        categoryLabel: 'APLIKASI WEB',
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
      },
      en: {
        title: 'Official Website of SGE FILKOM UB 2026',
        shortTitle: 'SGE FILKOM UB',
        tagline:
          'Official SGE FILKOM UB 2026 website featuring cabinet info, news, organization details, and committee open registration',
        summary:
          'Served as a Front-end Developer to build MVP features for the official SGE FILKOM UB 2026 website, including organization detail pages, cabinet info, news, and committee open registration.',
        overview:
          'The official web platform for SGE FILKOM UB 2026 serving as the central hub for organizational information and committee recruitment. As a Front-end Developer, I focused on implementing responsive views and interaction flows across core MVP features.',
        problem:
          'The organization needed a single clean, accessible official site so students could view cabinet profiles, read the latest news, explore organizational details, and register for committees without scattered information.',
        solution:
          'Built a Next.js and React interface in TypeScript with Tailwind CSS matching the Figma design, prioritizing clear information hierarchy, lightweight navigation, and responsive layouts across mobile and desktop.',
        result:
          'Successfully launched the MVP features to production, supporting 21 committee open registrations during one SGE FILKOM UB 2026 term and serving as the primary hub for cabinet info and news.',
        categoryLabel: 'WEB APPLICATION',
        techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
        contributions: [
          'Served as Front-end Developer implementing responsive UI components aligned with the Figma design.',
          'Built the SGE FILKOM organization detail pages, cabinet information views, and organizational news feed.',
          'Developed the committee open registration UI flow optimized for both desktop and mobile devices.',
          'Collaborated with the IT Solution team on integration and visual polish through production release.',
        ],
        keyFeatures: [
          'SGE FILKOM organization detail pages and cabinet structure overview',
          'Committee open registration supporting 21 recruitment cycles in a single term',
          'Official organizational news and announcement channel',
          'Responsive layout with fast page loads powered by Next.js',
        ],
      },
    },
  },
  {
    base: {
      slug: 'pkkmb-startup-academy-filkom-2026',
      category: 'web',
      tag: 'React',
      year: '2026',
      image: '/uploads/screenshot-2026-10-06-231956-1791361954775.png',
      featured: true,
      order: 1,
      liveUrl: 'https://simaba-filkom.ub.ac.id',
    },
    locales: {
      id: {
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
        categoryLabel: 'APLIKASI WEB',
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
      },
      en: {
        title: 'SIMABA — PKKMB & Startup Academy FILKOM UB',
        shortTitle: 'PKKMB & Startup',
        tagline:
          'New student orientation platform for assignments, attendance, and participant management by the committee',
        summary:
          'Served as a Front-end Developer on the new student orientation platform featuring participant assignments and attendance, alongside a committee dashboard to view student data, grade submissions, and create tasks.',
        overview:
          'SIMABA is a digital platform supporting the PKKMB & Startup Academy FILKOM UB 2026 orientation series. For freshmen, it handles assignments, attendance, and event info; for the committee, it provides student data management, task creation, and grading workflows.',
        problem:
          'Managing assignments, attendance, and grading for over 900 new students required a clear web interface that separated participant and committee workflows so orientation operations stayed orderly.',
        solution:
          'Built a modular, responsive React and TypeScript interface with the PIT team, cleanly separating participant and committee flows so student records, task authoring, and grading remained easy to operate.',
        result:
          'Delivered a stable orientation platform actively used by 900+ new students and committee members throughout PKKMB & Startup Academy FILKOM UB 2026.',
        categoryLabel: 'WEB APPLICATION',
        techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Frontend Architecture'],
        contributions: [
          'Served as Front-end Developer building responsive interfaces for both incoming students and committee members.',
          'Implemented assignment submission, attendance tracking, and event information views for participants.',
          'Built committee features for browsing student records, creating new assignments, and grading submissions.',
          'Collaborated with the PIT team on feature integration ahead of orientation kickoff.',
        ],
        keyFeatures: [
          'Student portal for assignments, attendance, and activity updates',
          'Committee panel to view and manage incoming student records',
          'Assignment creation and participant grading tools for the committee',
          'Responsive UI powered by modular React and TypeScript components',
        ],
      },
    },
  },
  {
    base: {
      slug: 'ktri-td-2026-robotics-uav',
      category: 'hardware',
      tag: 'Python',
      year: '2026',
      image: '/uploads/screenshot-2026-10-06-232210-1791361963602.png',
      featured: true,
      order: 2,
    },
    locales: {
      id: {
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
        categoryLabel: 'ROBOTIKA / UAV',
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
      },
      en: {
        title: 'KTRI TD 2026 Robotics & UAV Systems',
        shortTitle: 'KTRI TD 2026 UAV',
        tagline:
          'Robotics and UAV electrical systems engineering for the 2nd Place national team at KTRI TD 2026 IKN',
        summary:
          'Contributed to robotics and UAV electrical systems, covering wiring harness layout, power and control component integration, and hardware troubleshooting during competition trials.',
        overview:
          'A competitive robotics and UAV project for KTRI TD 2026 in Ibu Kota Nusantara (IKN). My contribution focused on electrical system reliability, hardware integration, and telemetry support.',
        problem:
          'Robot and UAV platforms require clean, dependable electrical and wiring systems capable of withstanding operational loads, vibration, and field telemetry communication demands.',
        solution:
          'Designed structured wiring routes, integrated power distribution with control and sensor modules, and established rapid inspection and troubleshooting routines during field tests.',
        result:
          'The team won 2nd Place nationally at KTRI TD 2026 in IKN with a stable electrical system throughout the competition.',
        categoryLabel: 'ROBOTICS / UAV',
        techStack: [
          'Python',
          'Robotics',
          'UAV Systems',
          'Electrical Wiring',
          'Troubleshooting',
        ],
        contributions: [
          'Designed and executed electrical wiring and component integration across the robot and UAV platforms.',
          'Conducted power stability testing and fault troubleshooting during system integration phases.',
          'Collaborated across sub-teams to ensure hardware readiness for field trials.',
        ],
        keyFeatures: [
          'Electrical power distribution with structured wiring harnesses',
          'Telemetry sensor and flight/control hardware integration on UAV platforms',
          'Serviceable layout enabling fast inspection and field troubleshooting',
        ],
      },
    },
  },
  {
    base: {
      slug: 'iqbal-laundry',
      category: 'web',
      tag: 'Next.js',
      year: '2026',
      image: '/uploads/iqbal-laundry.png',
      featured: false,
      order: 3,
      repoUrl: 'https://github.com/fadhilabbr/IqbalLaundry',
    },
    locales: {
      id: {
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
        categoryLabel: 'APLIKASI WEB',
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
      },
      en: {
        title: 'Iqbal Laundry — Service & Operations Portal',
        shortTitle: 'Iqbal Laundry',
        tagline:
          'Laundry service web app for guests, members, couriers, and admins with Midtrans integration',
        summary:
          'Built the laundry service frontend using Next.js 16, React 19, and TypeScript featuring pickup-delivery booking, order tracking, Midtrans Snap payments, and dedicated role-based portals.',
        overview:
          'An academic web application integrated with a REST API connecting four user roles — guest customers, members, couriers, and admins — in a unified workflow for booking, delivery, payment, and laundry operations.',
        problem:
          'Order booking, status tracking, courier dispatch, and payment records are difficult to keep consistent without dedicated interfaces tailored to each role.',
        solution:
          'Developed a modular Next.js 16 (App Router) frontend featuring cookie-based authentication, single-flight token auto-refresh, two-layer role route protection, Zod form validation, and Midtrans Snap plus Cash/COD payments.',
        result:
          'Delivered an end-to-end laundry workflow spanning cost estimation, guest order tracking, courier pickup/dropoff photo proof, and monthly admin financial reports.',
        categoryLabel: 'WEB APPLICATION',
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
          'Built customer, member, courier, and admin portal UIs with React Hook Form and Zod validation.',
          'Implemented an authenticated cookie-based HTTP client with single-flight token auto-refresh.',
          'Designed two-layer route protection in the Next.js proxy layer and client-side RoleGuard per user role.',
          'Integrated Midtrans Snap payments, resume/retry payment options, Cash/COD, and guest order tracking.',
        ],
        keyFeatures: [
          'Service catalog, automatic cost estimation, and pickup-delivery booking with Google Maps pins',
          'Guest order tracking alongside transaction history and invoices in the member portal',
          'Courier portal with daily task lists, Google Maps routing, and pickup/delivery photo proof upload',
          'Admin panel for order management, courier assignment, service CRUD, expenses, and financial reports',
        ],
      },
    },
  },
  {
    base: {
      slug: 'parkir-ub',
      category: 'web',
      tag: 'JavaScript',
      year: '2026',
      image: '/uploads/parkir-ub.png',
      featured: false,
      order: 4,
      repoUrl: 'https://github.com/fadhilabbr/UBParkir',
      liveUrl: 'https://ubparkir.vercel.app/',
    },
    locales: {
      id: {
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
        categoryLabel: 'APLIKASI WEB',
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
      },
      en: {
        title: 'ParkirUB — Campus Parking Slot Monitor',
        shortTitle: 'ParkirUB',
        tagline:
          'Universitas Brawijaya parking slot monitoring web app with peak-hour predictions and alternative recommendations',
        summary:
          'Built the ParkirUB static web interface using HTML5, CSS3, JavaScript (ES6), and Bootstrap 5 to view slot availability, visual maps, peak-hour forecasts, and parking incident reports.',
        overview:
          'An academic 11-page web prototype helping Universitas Brawijaya students check parking occupancy across faculties, supporting both Guest Mode and a demo UB SSO Account flow.',
        problem:
          'During peak lecture hours, students often struggle to tell which parking zones still have space, when congestion peaks, and where to find nearby alternatives.',
        solution:
          'Designed a responsive interface with a global-first CSS architecture and ES6 JavaScript modules covering a favorite-zones dashboard, status filters, visual slot maps, hourly prediction charts, and an incident report form.',
        result:
          'Delivered a lightweight, bundler-free 11-page web prototype deployed on Vercel as a campus parking monitoring simulation for Universitas Brawijaya.',
        categoryLabel: 'WEB APPLICATION',
        techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Bootstrap Icons'],
        contributions: [
          'Built 11 web interface pages using a global-first CSS approach and consistent UI components.',
          'Implemented Guest Mode and demo UB SSO Account flows along with session-based page access guards.',
          'Created interactive peak-hour prediction bar charts, parking status filters, and a visual slot map modal.',
          'Persisted favorite zones, vehicle data, and preferred navigation app settings in browser local storage.',
        ],
        keyFeatures: [
          'Summary dashboard with up to 3 favorite zones and hourly peak-congestion forecast charts',
          'Directory of 5 faculty parking zones with status filters (Available, Almost Full, Full) and visual maps',
          'Nearest alternative recommendations with distance, travel time estimates, and map app shortcuts',
          'Incident reporting form, 1–5 star feedback, student profile, and vehicle preferences',
        ],
      },
    },
  },
  {
    base: {
      slug: 'saling-jaga-warga-filkom-ub-2026',
      category: 'web',
      tag: 'Next.js',
      year: '2026',
      image: '/uploads/sjw-filkom-ub.png',
      featured: false,
      order: 5,
      liveUrl: 'https://sjwfilkom.ub.ac.id/',
    },
    locales: {
      id: {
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
        categoryLabel: 'APLIKASI WEB',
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
      },
      en: {
        title: 'Saling Jaga Warga (SJW) FILKOM UB 2026',
        shortTitle: 'SJW FILKOM UB',
        tagline:
          'Mental health, counseling, and safe-space platform for FILKOM UB students by SGE FILKOM UB 2026',
        summary:
          'Served as Front-end Developer building the Saling Jaga Warga (SJW) FILKOM UB platform interface for counseling services, Whisper Wall, Hope Corner, articles, and a student handbook.',
        overview:
          'The official Saling Jaga Warga (SJW) platform under SGE FILKOM UB 2026 (Social Equity and Environment with the IT Solutions Bureau), providing counseling access, an anonymous sharing space, encouragement notes, and mental health education for FILKOM UB students.',
        problem:
          'Students needed a safe, welcoming, and accessible channel to seek mental health support, book counseling without stigma, and share stories or encouragement across the campus community.',
        solution:
          'Built a responsive web interface connected to a REST API with structured service flows—including counseling options (Peer Counselors, ULKT, DWP), UB email registration, Whisper Wall and Hope Corner, educational articles, FAQs, and an embedded digital handbook.',
        result:
          'Successfully launched the official SJW FILKOM UB 2026 site to production as a peer-support hub, counseling portal, and safe space for FILKOM UB students.',
        categoryLabel: 'WEB APPLICATION',
        techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
        contributions: [
          'Served as Front-end Developer implementing responsive views and primary service navigation for SJW FILKOM UB.',
          'Built counseling pillar information views (Peer Counselors, ULKT, DWP), counselor profile lists, and counseling registration flows.',
          'Implemented interactive features including daily fun-fact cards, Whisper Wall, Hope Corner, FAQs, and an embedded digital handbook.',
          'Collaborated with the SGE FILKOM UB IT Solution team to integrate the frontend with backend services through production release.',
        ],
        keyFeatures: [
          'Counseling information and registration (Peer Counselors, ULKT, and DWP) with counselor profiles',
          'Student-authenticated Whisper Wall anonymous sharing space and Hope Corner encouragement board',
          'Daily "Did you know?" educational cards, article/video channels, and FAQ section',
          'Embedded interactive digital handbook (flipbook) readable directly on the site',
        ],
      },
    },
  },
]

export function getProjectsData(locale: Locale): Project[] {
  return projectEntries.map(({ base, locales }) => ({
    ...base,
    ...locales[locale],
  }))
}
