import type { Project } from '../../domain/entities/project'

export const projectsData: Project[] = [
  {
    slug: 'sge-filkom-ub-2026',
    title: 'Situs Resmi SGE FILKOM UB 2026',
    shortTitle: 'SGE FILKOM UB',
    tagline:
      'Platform web resmi dan ekosistem acara interaktif untuk SGE FILKOM UB 2026',
    summary:
      'Mengembangkan situs web SGE FILKOM UB 2026 dengan mengimplementasikan desain UI, membangun fitur interaktif, dan mengoptimalkan tata letak responsif di berbagai perangkat.',
    overview:
      'Platform digital komprehensif yang dirancang untuk SGE FILKOM UB 2026 dengan performa cepat, tata letak responsif, dan fitur interaksi mahasiswa.',
    problem:
      'Acara membutuhkan platform web modern, aksesibel, dan cepat dimuat untuk mengelola informasi acara, jadwal, serta interaksi peserta secara mulus di perangkat mobile maupun desktop.',
    solution:
      'Menerapkan arsitektur frontend Next.js dan React dengan Tailwind CSS, memastikan eksekusi UI yang presisi, navigasi cepat, serta responsivitas yang stabil.',
    result:
      'Situs resmi berhasil diluncurkan untuk mendukung rangkaian kegiatan SGE FILKOM UB 2026 dengan pengalaman pengguna yang andal.',
    category: 'web',
    categoryLabel: 'APLIKASI WEB',
    tag: 'Next.js',
    year: '2026',
    image: '/uploads/bem--1791361931453.jpg',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
    contributions: [
      'Membangun komponen antarmuka responsif sesuai spesifikasi desain di Figma.',
      'Mengembangkan fitur interaktif sisi klien dan modul informasi acara.',
      'Mengoptimalkan performa tata letak serta konsistensi visual lintas perangkat.',
      'Berkolaborasi aktif dengan tim IT Solution hingga rilis ke produksi.',
    ],
    keyFeatures: [
      'Tata letak responsif untuk perangkat mobile dan desktop',
      'Jadwal acara interaktif dan bagian informasi dinamis',
      'Tampilan teknis bersih dengan kontras warna aksesibel',
      'Waktu muat cepat melalui optimasi komponen Next.js',
    ],
    featured: true,
    order: 0,
    liveUrl: 'https://bemfilkom.ub.ac.id',
    repoUrl: 'https://github.com/fadhilabbr',
  },
  {
    slug: 'pkkmb-startup-academy-filkom-2026',
    title: 'Platform PKKMB & Startup Academy FILKOM UB',
    shortTitle: 'PKKMB & Startup',
    tagline:
      'Sistem orientasi dan acara digital untuk mahasiswa baru serta startup academy',
    summary:
      'Mengembangkan dan mengimplementasikan antarmuka pengguna responsif untuk platform acara. Mengintegrasikan fitur situs dan berkolaborasi bersama tim PIT.',
    overview:
      'Platform digital untuk PKKMB & Startup Academy FILKOM UB 2026 yang memfasilitasi pengumuman acara, modul interaktif, dan proses orientasi peserta.',
    problem:
      'Menyediakan platform digital yang intuitif dan andal bagi ribuan mahasiswa baru untuk mengakses materi orientasi serta informasi tahapan acara.',
    solution:
      'Membangun antarmuka React yang bersih dan responsif dengan TypeScript, struktur komponen modular, serta integrasi fitur yang rapi.',
    result:
      'Menghadirkan platform digital yang stabil bagi ribuan peserta fakultas selama masa orientasi tahun 2026.',
    category: 'web',
    categoryLabel: 'APLIKASI WEB',
    tag: 'React',
    year: '2026',
    image: '/uploads/screenshot-2026-10-06-231956-1791361954775.png',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Arsitektur Frontend'],
    contributions: [
      'Mengembangkan UI frontend responsif untuk registrasi peserta dan informasi acara.',
      'Mengintegrasikan fitur situs web dan alur interaksi pengguna.',
      'Berkolaborasi dengan tim organisasi PIT untuk memenuhi target tepat waktu.',
    ],
    keyFeatures: [
      'Antarmuka ramah perangkat mobile untuk trafik pengunjung tinggi',
      'Hierarki visual jelas dan navigasi acara intuitif',
      'Basis kode komponen TypeScript modular dan mudah dirawat',
    ],
    featured: true,
    order: 1,
    liveUrl: 'https://simaba-filkom.ub.ac.id',
    repoUrl: 'https://github.com/fadhilabbr',
  },
  {
    slug: 'ktri-td-2026-robotics-uav',
    title: 'Sistem Robotika & UAV KTRI TD 2026',
    shortTitle: 'KTRI TD 2026 UAV',
    tagline:
      'Sistem robotika dan UAV peraih Juara 2 nasional di KTRI TD 2026 IKN',
    summary:
      'Berkontribusi dalam pengembangan sistem kelistrikan robotika dan UAV, integrasi komponen, serta kendali telemetri.',
    overview:
      'Proyek rekayasa robotika dan UAV kompetitif untuk ajang KTRI TD 2026 di Ibu Kota Nusantara (IKN) yang berhasil meraih Juara 2 tingkat nasional.',
    problem:
      'Merancang sistem kelistrikan dan pengkabelan komponen berkeandalan tinggi yang tahan beban operasional, getaran, dan kebutuhan telemetri presisi saat kompetisi.',
    solution:
      'Membangun jalur pengkabelan terstruktur, mengintegrasikan distribusi daya dan komponen kontrol, serta menerapkan protokol penanganan gangguan elektrikal.',
    result:
      'Meraih Juara 2 di KTRI TD 2026 IKN sebagai bukti keandalan desain dan sistem kelistrikan di tingkat nasional.',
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
      'Merancang dan mengerjakan pengkabelan serta integrasi komponen pada platform robot.',
      'Melakukan pengujian keandalan daya dan penanganan gangguan selama integrasi sistem.',
      'Berkolaborasi dengan tim robotika multidisiplin untuk mengoptimalkan performa saat uji coba.',
    ],
    keyFeatures: [
      'Distribusi daya elektrikal kustom dengan jalur kabel terstruktur',
      'Integrasi sensor telemetri dan perangkat keras kontroler',
      'Keandalan tinggi dan kemudahan troubleshooting saat operasi lapangan',
    ],
    featured: true,
    order: 2,
  },
]
