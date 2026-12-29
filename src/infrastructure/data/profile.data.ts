import type { Locale } from '../../domain/entities/locale'
import type { ExperienceItem, ProfileInfo } from '../../domain/entities/profile'

const baseProfile = {
  name: 'Rifqi Fadhil Abrar',
  stack: ['React', 'Next.js', 'TypeScript', 'Python'],
  based: 'Lhokseumawe, Aceh / Malang, Indonesia',
  email: 'rifqifadhil502@gmail.com',
  githubUrl: 'https://github.com/fadhilabbr',
  linkedinUrl: 'https://linkedin.com/in/rifqifadhila',
  instagramUrl: 'https://instagram.com/rifqifadhil21_',
  avatarUrl: '/uploads/dsc04128--1--1791296016028.jpg',
  cvUrl: '/CV_ATS_Rifqi_Fadhil_Abrar.pdf',
}

export const profileDataByLocale: Record<Locale, ProfileInfo> = {
  id: {
    ...baseProfile,
    role: 'Mahasiswa Teknik Informatika & Frontend Developer',
    tagline: 'Halo, saya Rifqi Fadhil Abrar',
    bio: 'Mahasiswa Teknik Informatika Universitas Brawijaya sekaligus Frontend Developer yang berpengalaman membangun aplikasi web responsif dan ramah pengguna untuk kebutuhan organisasi. Terampil menggunakan React, Next.js, TypeScript, dan Python, serta memiliki pengalaman di bidang robotika, sistem UAV, dan teknologi berbasis data. Berfokus mengubah ide menjadi solusi fungsional yang rapi.',
    focus: 'Frontend, Robotika & Sistem UAV',
  },
  en: {
    ...baseProfile,
    role: 'Informatics Engineering Student & Frontend Developer',
    tagline: "Hi, I'm Rifqi Fadhil Abrar",
    bio: 'Informatics Engineering student at Universitas Brawijaya and Frontend Developer experienced in building responsive, user-friendly web applications for organizations. Skilled in React, Next.js, TypeScript, and Python, with hands-on experience in robotics, UAV systems, and data-driven technology. Focused on turning ideas into clean, functional solutions.',
    focus: 'Frontend, Robotics & UAV Systems',
  },
}

export const experiencesDataByLocale: Record<Locale, ExperienceItem[]> = {
  id: [
    {
      id: 'exp-1',
      period: 'Feb 2026 — Sekarang',
      subtitle: 'SGE FILKOM UB 2026 · Malang',
      role: 'Staf IT Solution (Frontend Developer)',
      description:
        'Mengembangkan fitur MVP situs resmi SGE FILKOM UB 2026, meliputi halaman detail organisasi, info kabinet, berita, serta open registration kepanitiaan yang mendukung 21 pendaftaran dalam 1 periode.',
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
        'Membangun antarmuka platform orientasi SIMABA untuk 900+ mahasiswa baru, mencakup penugasan dan absensi peserta serta panel panitia untuk melihat data mahasiswa, membuat penugasan, dan penilaian.',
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
  ],
  en: [
    {
      id: 'exp-1',
      period: 'Feb 2026 — Present',
      subtitle: 'SGE FILKOM UB 2026 · Malang',
      role: 'IT Solution Staff (Frontend Developer)',
      description:
        'Developed MVP features for the official SGE FILKOM UB 2026 website, covering organization detail pages, cabinet info, news, and committee open registration supporting 21 registrations in a single term.',
      order: 0,
    },
    {
      id: 'exp-2',
      period: 'Feb 2026 — Present',
      subtitle: 'ROBOTIIK FILKOM UB 2026 · Malang',
      role: 'Atyabrama Staff (Electrical)',
      description:
        'Supported electrical systems for robotics projects, including wiring, component integration, and electrical troubleshooting to maintain reliability throughout robot development and testing.',
      order: 1,
    },
    {
      id: 'exp-3',
      period: 'Jul 2026 — Dec 2026',
      subtitle: 'PKKMB & Startup Academy FILKOM UB 2026 · Malang',
      role: 'PIT Staff (Frontend Developer)',
      description:
        'Built the SIMABA orientation platform interface for 900+ new students, covering participant assignments and attendance as well as a committee panel for viewing student data, creating assignments, and grading.',
      order: 2,
    },
    {
      id: 'exp-4',
      period: '2026',
      subtitle: 'KTRI TD 2026 · IKN',
      role: '2nd Place — Robotics & UAV Team',
      description:
        'Won second place with a competitive robotics team, contributing to the development and implementation of robotics and UAV systems.',
      order: 3,
    },
    {
      id: 'exp-5',
      period: 'Aug 2025 — Present',
      subtitle: 'Universitas Brawijaya · Malang',
      role: 'B.Sc. in Informatics Engineering',
      description:
        'Focus areas: software engineering, algorithms and data structures, web development, data science, and artificial intelligence. Sharpening technical and problem-solving skills through academic and organizational projects.',
      order: 4,
    },
  ],
}
