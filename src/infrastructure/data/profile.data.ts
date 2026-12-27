import type { ExperienceItem, ProfileInfo } from '../../domain/entities/profile'

export const profileData: ProfileInfo = {
  name: 'Rifqi Fadhil Abrar',
  role: 'Mahasiswa Teknik Informatika & Frontend Developer',
  tagline: 'Halo, saya Rifqi Fadhil Abrar',
  bio: 'Mahasiswa Teknik Informatika Universitas Brawijaya sekaligus Frontend Developer yang berpengalaman membangun aplikasi web responsif dan ramah pengguna untuk kebutuhan organisasi. Terampil menggunakan React, Next.js, TypeScript, dan Python, serta memiliki pengalaman di bidang robotika, sistem UAV, dan teknologi berbasis data. Berfokus mengubah ide menjadi solusi fungsional yang rapi.',
  focus: 'Frontend, Robotika & Sistem UAV',
  stack: ['React', 'Next.js', 'TypeScript', 'Python'],
  based: 'Lhokseumawe, Aceh / Malang, Indonesia',
  email: 'rifqifadhil502@gmail.com',
  githubUrl: 'https://github.com/fadhilabbr',
  linkedinUrl: 'https://linkedin.com/in/rifqifadhila',
  instagramUrl: 'https://instagram.com/rifqifadhil21_',
  avatarUrl: '/uploads/dsc04128--1--1791296016028.jpg',
  cvUrl: '/CV_ATS_Rifqi_Fadhil_Abrar.pdf',
}

export const experiencesData: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: 'Feb 2026 — Sekarang',
    subtitle: 'SGE FILKOM UB 2026 · Malang',
    role: 'Staf IT Solution (Frontend Developer)',
    description:
      'Mengembangkan situs web SGE FILKOM UB 2026 dengan mengimplementasikan desain UI dan membangun fitur interaktif. Mengoptimalkan tata letak responsif agar konsisten di berbagai perangkat serta berkolaborasi dengan tim IT Solution.',
    order: 0,
  },
  {
    id: 'exp-2',
    period: 'Feb 2026 — Sekarang',
    subtitle: 'ROBOTIIK FILKOM UB 2026 · Malang',
    role: 'Staf Atyabrama (Elektrikal)',
    description:
      'Mendukung sistem kelistrikan proyek robotika, meliputi pengkabelan, integrasi komponen, dan penanganan gangguan elektrikal untuk menjaga keandalan selama pengembangan dan pengujian robot.',
    order: 1,
  },
  {
    id: 'exp-3',
    period: 'Jul 2026 — Des 2026',
    subtitle: 'PKKMB & Startup Academy FILKOM UB 2026 · Malang',
    role: 'Staf PIT (Frontend Developer)',
    description:
      'Mengembangkan dan mengimplementasikan antarmuka pengguna responsif untuk platform acara. Mengintegrasikan fitur situs web dan berkolaborasi dengan tim demi menghadirkan platform digital yang mudah digunakan.',
    order: 2,
  },
  {
    id: 'exp-4',
    period: '2026',
    subtitle: 'KTRI TD 2026 · IKN',
    role: 'Juara 2 — Tim Robotika & UAV',
    description:
      'Meraih juara kedua bersama tim robotika kompetitif, berkontribusi dalam pengembangan dan implementasi sistem robotika serta UAV.',
    order: 3,
  },
  {
    id: 'exp-5',
    period: 'Agu 2025 — Sekarang',
    subtitle: 'Universitas Brawijaya · Malang',
    role: 'S1 Teknik Informatika',
    description:
      'Bidang fokus: pengembangan perangkat lunak, algoritma dan struktur data, pengembangan web, sains data, serta kecerdasan buatan. Mengasah kemampuan teknis dan pemecahan masalah melalui proyek akademik maupun organisasi.',
    order: 4,
  },
]
