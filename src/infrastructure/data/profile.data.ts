import type { ExperienceItem, ProfileInfo } from '../../domain/entities/profile'

export const profileData: ProfileInfo = {
  name: 'Rifqi Fadhil Abrar',
  role: 'Informatics Engineering Student & Frontend Developer',
  tagline: 'Hi, I’m Rifqi Fadhil Abrar',
  bio: 'Informatics Engineering student at Universitas Brawijaya and Frontend Developer with hands-on experience building responsive, user-friendly web applications for organizational projects. Skilled in React, Next.js, TypeScript, and Python, with additional experience in robotics, UAV systems, and data-driven technologies. Driven by curiosity and continuous learning, with a focus on turning ideas into functional solutions.',
  focus: 'Frontend, Robotics & UAV Systems',
  stack: ['React', 'Next.js', 'TypeScript', 'Python'],
  based: 'Lhokseumawe, Aceh / Malang, Indonesia',
  email: 'rifqifadhil502@gmail.com',
  githubUrl: 'https://github.com/fadhilabbr',
  linkedinUrl: 'https://linkedin.com/in/rifqifadhila',
  avatarUrl: '/uploads/dsc04128--1--1791296016028.jpg',
  cvUrl: '/CV_ATS_Rifqi_Fadhil_Abrar.pdf',
}

export const experiencesData: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: 'Feb 2026 — Present',
    subtitle: 'SGE FILKOM UB 2026 • Malang',
    role: 'Staff of IT Solution (Frontend Developer)',
    description:
      'Developed the SGE FILKOM UB 2026 website by implementing UI designs and building interactive features. Optimized responsive layouts for a consistent experience across devices and collaborated with the IT Solution team.',
    order: 0,
  },
  {
    id: 'exp-2',
    period: 'Feb 2026 — Present',
    subtitle: 'ROBOTIIK FILKOM UB 2026 • Malang',
    role: 'Staff of Atyabrama (Electrical Staff)',
    description:
      'Supported the electrical systems of robotic projects, including wiring, component integration, and electrical troubleshooting to ensure high reliability during robot development and testing.',
    order: 1,
  },
  {
    id: 'exp-3',
    period: 'Jul 2026 — Dec 2026',
    subtitle: 'PKKMB & Startup Academy FILKOM UB 2026 • Malang',
    role: 'Staff of PIT (Frontend Developer)',
    description:
      'Developed and implemented responsive user interfaces for the event platform. Integrated website features and collaborated with the team to deliver a functional, user-friendly digital platform.',
    order: 2,
  },
  {
    id: 'exp-4',
    period: '2026',
    subtitle: 'KTRI TD 2026 • IKN',
    role: '2nd Place — Robotics & UAV Team',
    description:
      'Placed second as part of a competitive robotics team, contributing to the development and implementation of advanced robotic and UAV systems.',
    order: 3,
  },
  {
    id: 'exp-5',
    period: 'Aug 2025 — Present',
    subtitle: 'Universitas Brawijaya • Malang',
    role: 'Bachelor of Informatics Engineering',
    description:
      'Focus areas: software development, algorithms and data structures, web development, data science, and artificial intelligence. Building technical and problem-solving skills through academic and organizational projects.',
    order: 4,
  },
]
