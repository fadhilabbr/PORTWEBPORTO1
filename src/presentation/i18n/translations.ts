import type { Locale } from '../../domain/entities/locale'

export interface Translations {
  meta: {
    title: string
    description: string
  }
  layout: {
    skipToContent: string
    footerLocation: string
    downloadCv: string
    mobileDrawerLabel: string
  }
  header: {
    openMenuLabel: string
    downloadCv: string
    languageSwitcherLabel: string
  }
  sidebar: {
    portfolioEyebrow: string
    location: string
    closeMenuLabel: string
    navLabel: string
    profile: string
    featuredWork: string
    projectDirectory: string
    allProjects: string
  }
  quickContact: {
    title: string
    openComposer: string
    closeComposer: string
    emailCopied: string
    copyEmail: string
    copySuccessToast: string
    copyErrorToast: string
    namePlaceholder: string
    nameLabel: string
    emailPlaceholder: string
    emailLabel: string
    messagePlaceholder: string
    messageLabel: string
    sending: string
    send: string
    sentSuccessToast: string
    sentSuccessInline: string
    sendError: string
    openEmail: string
    mailtoSubjectPrefix: string
    mailtoSubjectSuffix: string
  }
  home: {
    profileSummary: string
    viewAllProjects: string
    contactViaEmail: string
    emailCopied: string
    copyEmail: string
    copySuccessToast: string
    copyErrorToast: string
    universityName: string
    featuredProjects: string
    focusPrefix: string
    viewDirectory: string
    experienceAndEducation: string
  }
  projects: {
    directoryTitle: string
    countLabel: (count: number) => string
    categoryHeading: (categoryLabel: string) => string
    allProjectsHeading: string
    description: string
    allFilter: string
    emptyState: string
  }
  projectCard: {
    openPrefix: string
  }
  projectDetail: {
    backToAll: string
    overview: string
    problem: string
    solution: string
    contributions: string
    keyFeatures: string
    result: string
    liveSite: string
    projectNavLabel: string
    allProjects: string
    viewAllProjects: string
  }
  notFound: {
    errorCode: string
    backToProfile: string
    routeTitle: string
    routeDescription: string
    projectTitle: string
    projectDescription: string
    viewAllProjects: string
  }
  toast: {
    regionLabel: string
    closeLabel: string
  }
}

export const translations: Record<Locale, Translations> = {
  id: {
    meta: {
      title: 'Rifqi Fadhil Abrar — Portofolio',
      description:
        'Portofolio Rifqi Fadhil Abrar — Mahasiswa Teknik Informatika Universitas Brawijaya dengan fokus Frontend Development, Robotika, dan Sistem UAV.',
    },
    layout: {
      skipToContent: 'Lewati ke konten utama',
      footerLocation: 'Universitas Brawijaya, Malang',
      downloadCv: 'Unduh CV',
      mobileDrawerLabel: 'Menu navigasi portofolio',
    },
    header: {
      openMenuLabel: 'Buka menu navigasi',
      downloadCv: 'Unduh CV',
      languageSwitcherLabel: 'Pilih bahasa',
    },
    sidebar: {
      portfolioEyebrow: 'Portofolio',
      location: 'Malang, Indonesia',
      closeMenuLabel: 'Tutup menu navigasi',
      navLabel: 'Navigasi portofolio',
      profile: 'Profil',
      featuredWork: 'Karya pilihan',
      projectDirectory: 'Direktori proyek',
      allProjects: 'Semua Proyek',
    },
    quickContact: {
      title: 'Kontak cepat',
      openComposer: 'Tulis pesan',
      closeComposer: 'Tutup',
      emailCopied: 'Email tersalin',
      copyEmail: 'Salin alamat email',
      copySuccessToast: 'Alamat email berhasil disalin.',
      copyErrorToast: 'Gagal menyalin email. Silakan salin secara manual.',
      namePlaceholder: 'Nama (opsional)',
      nameLabel: 'Nama pengirim',
      emailPlaceholder: 'Email kamu (opsional)',
      emailLabel: 'Email pengirim',
      messagePlaceholder: 'Tulis pesan singkat...',
      messageLabel: 'Pesan singkat',
      sending: 'Mengirim...',
      send: 'Kirim Pesan',
      sentSuccessToast: 'Pesan berhasil terkirim. Terima kasih!',
      sentSuccessInline: 'Pesan terkirim. Terima kasih!',
      sendError: 'Gagal mengirim pesan. Coba lagi atau kirim lewat email langsung.',
      openEmail: 'Buka email',
      mailtoSubjectPrefix: 'Halo ',
      mailtoSubjectSuffix: ' — Pesan dari Portofolio',
    },
    home: {
      profileSummary: 'Ringkasan Profil',
      viewAllProjects: 'Lihat Semua Proyek',
      contactViaEmail: 'Hubungi via email',
      emailCopied: 'Email tersalin',
      copyEmail: 'Salin alamat email',
      copySuccessToast: 'Alamat email berhasil disalin.',
      copyErrorToast: 'Gagal menyalin email. Silakan salin secara manual.',
      universityName: 'Universitas Brawijaya',
      featuredProjects: 'Proyek Unggulan',
      focusPrefix: 'Fokus:',
      viewDirectory: 'Lihat direktori proyek',
      experienceAndEducation: 'Pengalaman & Pendidikan',
    },
    projects: {
      directoryTitle: 'Direktori Proyek',
      countLabel: (count) => `${count} proyek ditampilkan`,
      categoryHeading: (categoryLabel) => `Proyek ${categoryLabel}`,
      allProjectsHeading: 'Semua Proyek',
      description:
        'Kumpulan karya pengembangan web, robotika, dan sistem UAV yang pernah saya kerjakan. Pilih kategori untuk menelusuri proyek yang relevan.',
      allFilter: 'Semua',
      emptyState: 'Belum ada proyek pada kategori ini.',
    },
    projectCard: {
      openPrefix: 'Buka',
    },
    projectDetail: {
      backToAll: 'Semua Proyek',
      overview: 'Ringkasan',
      problem: 'Masalah',
      solution: 'Solusi',
      contributions: 'Kontribusi saya',
      keyFeatures: 'Fitur utama',
      result: 'Hasil',
      liveSite: 'Situs Langsung ↗',
      projectNavLabel: 'Navigasi antar proyek',
      allProjects: 'Semua Proyek',
      viewAllProjects: 'Lihat Semua Proyek',
    },
    notFound: {
      errorCode: 'Error 404',
      backToProfile: 'Kembali ke Profil',
      routeTitle: 'Halaman tidak ditemukan',
      routeDescription: 'Rute yang Anda tuju tidak tersedia.',
      projectTitle: 'Proyek tidak ditemukan',
      projectDescription:
        'Proyek yang Anda cari tidak tersedia atau tautannya sudah berubah.',
      viewAllProjects: 'Lihat semua proyek',
    },
    toast: {
      regionLabel: 'Notifikasi',
      closeLabel: 'Tutup notifikasi',
    },
  },
  en: {
    meta: {
      title: 'Rifqi Fadhil Abrar — Portfolio',
      description:
        'Portfolio of Rifqi Fadhil Abrar — Informatics Engineering student at Universitas Brawijaya focused on Frontend Development, Robotics, and UAV Systems.',
    },
    layout: {
      skipToContent: 'Skip to main content',
      footerLocation: 'Universitas Brawijaya, Malang',
      downloadCv: 'Download CV',
      mobileDrawerLabel: 'Portfolio navigation menu',
    },
    header: {
      openMenuLabel: 'Open navigation menu',
      downloadCv: 'Download CV',
      languageSwitcherLabel: 'Select language',
    },
    sidebar: {
      portfolioEyebrow: 'Portfolio',
      location: 'Malang, Indonesia',
      closeMenuLabel: 'Close navigation menu',
      navLabel: 'Portfolio navigation',
      profile: 'Profile',
      featuredWork: 'Featured work',
      projectDirectory: 'Project directory',
      allProjects: 'All Projects',
    },
    quickContact: {
      title: 'Quick contact',
      openComposer: 'Write message',
      closeComposer: 'Close',
      emailCopied: 'Email copied',
      copyEmail: 'Copy email address',
      copySuccessToast: 'Email address copied to clipboard.',
      copyErrorToast: 'Failed to copy email. Please copy it manually.',
      namePlaceholder: 'Name (optional)',
      nameLabel: 'Sender name',
      emailPlaceholder: 'Your email (optional)',
      emailLabel: 'Sender email',
      messagePlaceholder: 'Write a short message...',
      messageLabel: 'Short message',
      sending: 'Sending...',
      send: 'Send Message',
      sentSuccessToast: 'Message sent. Thank you!',
      sentSuccessInline: 'Message sent. Thank you!',
      sendError: 'Failed to send message. Try again or send an email directly.',
      openEmail: 'Open email',
      mailtoSubjectPrefix: 'Hi ',
      mailtoSubjectSuffix: ' — Message from Portfolio',
    },
    home: {
      profileSummary: 'Profile Overview',
      viewAllProjects: 'View All Projects',
      contactViaEmail: 'Contact via email',
      emailCopied: 'Email copied',
      copyEmail: 'Copy email address',
      copySuccessToast: 'Email address copied to clipboard.',
      copyErrorToast: 'Failed to copy email. Please copy it manually.',
      universityName: 'Universitas Brawijaya',
      featuredProjects: 'Featured Projects',
      focusPrefix: 'Focus:',
      viewDirectory: 'View project directory',
      experienceAndEducation: 'Experience & Education',
    },
    projects: {
      directoryTitle: 'Project Directory',
      countLabel: (count) =>
        `${count} ${count === 1 ? 'project' : 'projects'} shown`,
      categoryHeading: (categoryLabel) => `${categoryLabel} Projects`,
      allProjectsHeading: 'All Projects',
      description:
        'A collection of web development, robotics, and UAV systems work I have built. Select a category to explore relevant projects.',
      allFilter: 'All',
      emptyState: 'No projects in this category yet.',
    },
    projectCard: {
      openPrefix: 'Open',
    },
    projectDetail: {
      backToAll: 'All Projects',
      overview: 'Overview',
      problem: 'Problem',
      solution: 'Solution',
      contributions: 'My contributions',
      keyFeatures: 'Key features',
      result: 'Result',
      liveSite: 'Live Site ↗',
      projectNavLabel: 'Project navigation',
      allProjects: 'All Projects',
      viewAllProjects: 'View All Projects',
    },
    notFound: {
      errorCode: 'Error 404',
      backToProfile: 'Back to Profile',
      routeTitle: 'Page not found',
      routeDescription: 'The route you requested is not available.',
      projectTitle: 'Project not found',
      projectDescription:
        'The project you are looking for is unavailable or its link has changed.',
      viewAllProjects: 'View all projects',
    },
    toast: {
      regionLabel: 'Notifications',
      closeLabel: 'Close notification',
    },
  },
}
