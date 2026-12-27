export const PROJECT_CATEGORIES = ['web', 'backend', 'ml', 'hardware'] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  web: 'Web',
  backend: 'Backend',
  ml: 'ML',
  hardware: 'Hardware',
}

export interface ProfileInfo {
  name: string
  role: string
  tagline: string
  bio: string
  focus: string
  stack: string[]
  based: string
  email: string
  githubUrl: string
  linkedinUrl: string
  avatarUrl: string
  cvUrl: string
}

export interface ExperienceItem {
  id: string
  period: string
  subtitle: string
  role: string
  description: string
  order: number
}

export interface Project {
  slug: string
  title: string
  shortTitle: string
  tagline: string
  summary: string
  overview: string
  problem: string
  solution: string
  result: string
  category: ProjectCategory
  categoryLabel: string
  tag: string
  year: string
  image: string
  techStack: string[]
  contributions: string[]
  keyFeatures: string[]
  featured?: boolean
  order: number
  repoUrl?: string
  liveUrl?: string
}

export const profileInfo: ProfileInfo = {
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

export const experiences: ExperienceItem[] = [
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

export const projects: Project[] = [
  {
    slug: 'sge-filkom-ub-2026',
    title: 'SGE FILKOM UB 2026 Official Website',
    shortTitle: 'SGE FILKOM UB',
    tagline:
      'Official web platform and interactive event ecosystem for SGE FILKOM UB 2026',
    summary:
      'Developed the SGE FILKOM UB 2026 website by implementing UI designs, building interactive features, and optimizing responsive layouts for cross-device consistency.',
    overview:
      'A comprehensive digital platform engineered for SGE FILKOM UB 2026, delivering high performance, responsive layouts, and interactive student engagement features.',
    problem:
      'The event required a modern, accessible, and fast-loading web platform to manage event information, schedules, and participant interaction smoothly across mobile and desktop devices.',
    solution:
      'Implemented a clean Next.js and React frontend architecture with Tailwind CSS, ensuring pixel-perfect UI execution, fast navigation, and robust responsiveness.',
    result:
      'Successfully launched the official website supporting SGE FILKOM UB 2026 activities with reliable user experience.',
    category: 'web',
    categoryLabel: 'WEB APP',
    tag: 'Next.js',
    year: '2026',
    image: '/uploads/bem--1791361931453.jpg',
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'UI/UX'],
    contributions: [
      'Built and implemented responsive user interface components according to Figma design specifications.',
      'Engineered interactive client-side features and event information modules.',
      'Optimized layout performance and cross-device visual consistency.',
      'Collaborated actively with the IT Solution team to deploy a production-ready website.',
    ],
    keyFeatures: [
      'Responsive cross-device layout optimized for mobile and desktop',
      'Interactive event schedule and dynamic informational sections',
      'Modern dark/light technical aesthetic with accessible contrast',
      'Fast page load times with Next.js component optimization',
    ],
    featured: true,
    order: 0,
    liveUrl: 'https://bemfilkom.ub.ac.id',
    repoUrl: 'https://github.com/fadhilabbr',
  },
  {
    slug: 'pkkmb-startup-academy-filkom-2026',
    title: 'PKKMB & Startup Academy FILKOM UB Platform',
    shortTitle: 'PKKMB & Startup',
    tagline:
      'Digital onboarding and event system for incoming faculty students & startup academy',
    summary:
      'Developed and implemented responsive user interfaces for the event platform. Integrated website features and collaborated with the PIT team for a seamless user experience.',
    overview:
      'Digital platform for PKKMB & Startup Academy FILKOM UB 2026, facilitating event announcements, interactive modules, and participant onboarding.',
    problem:
      'Providing thousands of incoming freshmen with an intuitive, reliable digital platform that delivers essential orientation content and event milestones.',
    solution:
      'Built clean, responsive React interfaces with TypeScript, modular component structure, and seamless feature integration.',
    result:
      'Delivered a dependable digital platform for thousands of faculty participants during the 2026 onboarding season.',
    category: 'web',
    categoryLabel: 'WEB APP',
    tag: 'React',
    year: '2026',
    image: '/uploads/screenshot-2026-10-06-231956-1791361954775.png',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Frontend Architecture'],
    contributions: [
      'Developed responsive frontend UI for participant registration and event information.',
      'Integrated website features and user interaction workflows.',
      'Collaborated with the PIT organizational team to deliver on-time milestones.',
    ],
    keyFeatures: [
      'Mobile-friendly interface built for high traffic usage',
      'Clear visual hierarchy and intuitive event navigation',
      'Modular and maintainable TypeScript component codebase',
    ],
    featured: true,
    order: 1,
    liveUrl: 'https://simaba-filkom.ub.ac.id',
    repoUrl: 'https://github.com/fadhilabbr',
  },
  {
    slug: 'ktri-td-2026-robotics-uav',
    title: 'KTRI TD 2026 Robotic & UAV System',
    shortTitle: 'KTRI TD 2026 UAV',
    tagline:
      '2nd Place winning national robotics & UAV system at KTRI TD 2026 IKN',
    summary:
      'Contributed to the development and implementation of advanced robotic and UAV electrical systems, component integration, and telemetry control.',
    overview:
      'A competitive robotics and UAV engineering project developed for the KTRI TD 2026 competition at Ibu Kota Nusantara (IKN), securing 2nd Place nationally.',
    problem:
      'Designing high-reliability electrical systems and component wiring capable of handling demanding operational loads, vibration, and precise telemetry under competition conditions.',
    solution:
      'Engineered structured electrical wiring, integrated power distribution and control components, and implemented rigorous electrical troubleshooting protocols.',
    result:
      'Achieved 2nd Place at KTRI TD 2026 IKN, validating system design and electrical reliability at the national competition level.',
    category: 'hardware',
    categoryLabel: 'ROBOTICS / UAV',
    tag: 'Python',
    year: '2026',
    image: '/uploads/screenshot-2026-10-06-232210-1791361963602.png',
    techStack: [
      'Python',
      'Robotics',
      'UAV Systems',
      'Electrical Wiring',
      'Troubleshooting',
    ],
    contributions: [
      'Designed and executed electrical wiring and component integration across the robotic platform.',
      'Conducted electrical troubleshooting and power reliability testing during system integration.',
      'Collaborated with the multidisciplinary robotics team to optimize system performance for competition trials.',
    ],
    keyFeatures: [
      'Custom electrical power distribution and robust wiring harness',
      'Integrated telemetry sensors and controller hardware',
      'High reliability and rapid troubleshooting during field operations',
    ],
    featured: true,
    order: 2,
  },
]

export function getFeaturedProjects(): Project[] {
  return [...projects]
    .filter((project) => project.featured)
    .sort((a, b) => a.order - b.order)
    .slice(0, 3)
}

export function getProjectsByCategory(category?: ProjectCategory): Project[] {
  const sorted = [...projects].sort((a, b) => a.order - b.order)
  if (!category) return sorted
  return sorted.filter((project) => project.category === category)
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
