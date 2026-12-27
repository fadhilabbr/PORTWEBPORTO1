import { useEffect, useState } from 'react'
import { Link, Outlet, createRootRoute, useLocation } from '@tanstack/react-router'
import {
  BriefcaseIcon,
  CheckIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  FolderIcon,
  MenuIcon,
  UserIcon,
} from '../components/Icons'
import {
  CATEGORY_LABELS,
  PROJECT_CATEGORIES,
  getFeaturedProjects,
  profileInfo,
  projects,
} from '../data/projects'

function RootLayout() {
  const featuredProjects = getFeaturedProjects()
  const [copied, setCopied] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileInfo.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const closeMenu = () => setMenuOpen(false)

  const navItemClass =
    'flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[6px] border border-transparent px-3.5 py-2 text-left text-[14px] leading-[20px] text-[#3E4947] transition-[background-color,border-color,color,transform] duration-150 ease-out hover:bg-[#EBEFED] hover:text-[#181C1C] active:scale-[0.99] lg:min-h-[38px]'
  const navActiveProps = {
    className:
      'flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[6px] border border-[#005C55] bg-white px-3.5 py-2 text-left text-[14px] font-semibold leading-[20px] text-[#181C1C] transition-[background-color,border-color,color] duration-150 ease-out lg:min-h-[38px]',
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="flex flex-col gap-5">
        {/* Identity */}
        <div className="flex items-center gap-3.5">
          {!isHome && (
            <img
              src={profileInfo.avatarUrl}
              alt={profileInfo.name}
              width={48}
              height={48}
              className="size-12 shrink-0 rounded-full border border-[#BDC9C6] object-cover object-top"
            />
          )}
          <div className="min-w-0 flex-1">
            <span className="font-mono text-[11px] leading-[14px] tracking-[0.2px] text-[#005C55]">
              Portofolio
            </span>
            <p className="truncate font-display text-[18px] font-semibold leading-[24px] text-[#181C1C]">
              {profileInfo.name}
            </p>
            <p className="truncate text-[12px] leading-[18px] text-[#3E4947]">
              Malang, Indonesia
            </p>
          </div>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Tutup menu navigasi"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[#BDC9C6] bg-white text-[#3E4947] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.97] lg:hidden"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        <nav aria-label="Navigasi portofolio" className="flex flex-col gap-1 text-[14px]">
          <Link
            to="/"
            onClick={closeMenu}
            activeOptions={{ exact: true }}
            className="flex min-h-[44px] w-full items-center gap-2 rounded-[6px] border border-transparent px-3.5 py-2 text-left text-[15px] font-semibold leading-[22px] text-[#3E4947] transition-[background-color,border-color,color,transform] duration-150 ease-out hover:bg-[#EBEFED] hover:text-[#181C1C] active:scale-[0.99] lg:min-h-[40px]"
            activeProps={{
              className:
                'flex min-h-[44px] w-full items-center gap-2 rounded-[6px] border border-[#005C55] bg-white px-3.5 py-2 text-left text-[15px] font-semibold leading-[22px] text-[#181C1C] transition-[background-color,border-color,color] duration-150 ease-out lg:min-h-[40px]',
            }}
          >
            <UserIcon className="size-4 shrink-0 text-[#005C55]" />
            <span>Profil</span>
          </Link>

          <div className="flex items-center gap-1.5 px-2 pb-1 pt-4 font-mono text-[12px] font-medium leading-[16px] text-[#3E4947]">
            <BriefcaseIcon className="size-3.5 shrink-0" />
            <span>Karya pilihan</span>
          </div>

          <div className="flex flex-col gap-0.5 pl-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                to="/projects/$slug"
                params={{ slug: project.slug }}
                onClick={closeMenu}
                className={navItemClass}
                activeProps={navActiveProps}
              >
                <span className="min-w-0 truncate">{project.shortTitle}</span>
                <span className="shrink-0 font-mono text-[12px] font-normal tabular-nums leading-[14px]">
                  {project.year}
                </span>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-1.5 px-2 pb-1 pt-4 font-mono text-[12px] font-medium leading-[16px] text-[#3E4947]">
            <FolderIcon className="size-3.5 shrink-0" />
            <span>Direktori proyek</span>
          </div>

          <div className="flex flex-col gap-2 pl-3">
            <Link
              to="/projects"
              onClick={closeMenu}
              activeOptions={{ exact: true, includeSearch: true }}
              className={navItemClass}
              activeProps={navActiveProps}
            >
              <span>Semua Proyek</span>
              <span className="font-mono text-[12px] font-normal tabular-nums leading-[14px]">
                {projects.length}
              </span>
            </Link>

            <div className="flex flex-wrap gap-1.5 px-1">
              {PROJECT_CATEGORIES.map((category) => (
                <Link
                  key={category}
                  to="/projects"
                  search={{ category }}
                  onClick={closeMenu}
                  className="inline-flex min-h-[40px] items-center rounded-[6px] border border-[#BDC9C6] bg-white px-3 py-1.5 font-mono text-[12px] leading-[16px] text-[#3E4947] transition-[border-color,color,background-color] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] lg:min-h-[30px] lg:px-2.5 lg:py-1 lg:text-[11px]"
                  activeProps={{
                    className:
                      'inline-flex min-h-[40px] items-center rounded-[6px] border border-[#005C55] bg-[#005C55] px-3 py-1.5 font-mono text-[12px] leading-[16px] text-white lg:min-h-[30px] lg:px-2.5 lg:py-1 lg:text-[11px]',
                  }}
                >
                  {CATEGORY_LABELS[category]}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>

      {/* Quick Contact Box */}
      <div className="flex flex-col gap-2 rounded-[10px] border border-[#BDC9C6] bg-white p-4">
        <span className="font-mono text-[12px] leading-[16px] text-[#3E4947]">
          Kontak cepat
        </span>
        <div className="flex min-w-0 items-center justify-between gap-2">
          <a
            href={`mailto:${profileInfo.email}`}
            className="min-w-0 truncate rounded-[4px] font-mono text-[12px] leading-[16px] text-[#005C55] underline underline-offset-4"
          >
            {profileInfo.email}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label={copied ? 'Email tersalin' : 'Salin alamat email'}
            title={copied ? 'Email tersalin' : 'Salin alamat email'}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[6px] border border-[#BDC9C6] bg-[#F1F4F3] text-[#3E4947] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.94] lg:min-h-[32px] lg:min-w-[32px]"
          >
            {copied ? (
              <CheckIcon className="size-4 text-[#005C55]" />
            ) : (
              <CopyIcon className="size-4" />
            )}
          </button>
          <span aria-live="polite" className="sr-only">
            {copied ? 'Alamat email berhasil disalin' : ''}
          </span>
        </div>
        <div className="flex items-center gap-4 border-t border-[#BDC9C6] pt-2.5 font-mono text-[12px] leading-[16px] text-[#3E4947]">
          <a
            href={profileInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-[#005C55] lg:min-h-0"
          >
            GitHub ↗
          </a>
          <a
            href={profileInfo.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-[#005C55] lg:min-h-0"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#181C1C]">
      {/* Skip link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-[6px] focus:bg-[#005C55] focus:px-4 focus:py-2 focus:font-mono focus:text-[13px] focus:text-white"
      >
        Lewati ke konten utama
      </a>

      {/* Top Bar — Full width & sticky */}
      <header className="sticky top-0 z-30 flex min-h-16 w-full shrink-0 items-center justify-between gap-3 border-b border-[#BDC9C6] bg-white/95 pb-2 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(0.5rem,env(safe-area-inset-top))] backdrop-blur-sm sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-sidebar-drawer"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[6px] border border-[#BDC9C6] bg-white text-[#181C1C] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.97] lg:hidden"
          >
            {menuOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>

          <Link
            to="/"
            onClick={closeMenu}
            className="truncate rounded-[4px] font-display text-[16px] font-semibold leading-[24px] tracking-[-0.01em] text-[#181C1C]"
          >
            {profileInfo.name}
          </Link>
        </div>

        <a
          href={profileInfo.cvUrl}
          download="CV_ATS_Rifqi_Fadhil_Abrar.pdf"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[6px] border border-[#BDC9C6] bg-white px-3.5 py-2 font-mono text-[13px] font-medium leading-[18px] text-[#181C1C] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.97] sm:min-h-[38px] sm:px-4"
        >
          <DownloadIcon className="size-4 shrink-0" />
          <span>Unduh CV</span>
        </a>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi portofolio"
        >
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={closeMenu}
            className="fixed inset-0 bg-[#181C1C]/35 backdrop-blur-[1px]"
          />
          <aside
            id="mobile-sidebar-drawer"
            className="relative z-10 flex h-full w-[min(320px,86vw)] flex-col overflow-y-auto overscroll-contain border-r border-[#BDC9C6] bg-[#F1F4F3] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] pt-[max(1.25rem,env(safe-area-inset-top))] shadow-xl"
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Desktop Sticky Sidebar */}
        <aside className="hidden w-[300px] shrink-0 flex-col border-r border-[#BDC9C6] bg-[#F1F4F3] p-6 lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:overscroll-contain xl:w-[320px]">
          {sidebarContent}
        </aside>

        {/* Right Content Pane */}
        <main
          id="main-content"
          className="flex min-h-[calc(100vh-4rem)] min-w-0 flex-1 flex-col justify-between gap-12 scroll-mt-16 bg-white px-5 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8 lg:px-10 xl:px-12"
        >
          <div className="w-full">
            <Outlet />
          </div>

          <footer className="flex w-full flex-wrap items-center justify-between gap-2 border-t border-[#BDC9C6] pt-4 font-mono text-[12px] tabular-nums leading-[16px] text-[#3E4947]">
            <span>
              © {currentYear} {profileInfo.name}
            </span>
            <span>Universitas Brawijaya · Malang</span>
          </footer>
        </main>
      </div>
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="py-16">
      <p className="font-mono text-[12px] text-[#005C55]">Error 404</p>
      <h1 className="mt-2 font-display text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-[#181C1C]">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 text-[14px] leading-[22px] text-[#3E4947]">
        Rute yang Anda tuju tidak tersedia.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex min-h-[44px] items-center rounded-[6px] border border-[#BDC9C6] bg-white px-4 py-2 font-mono text-[13px] font-medium leading-[18px] text-[#181C1C] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.97]"
      >
        Kembali ke Profil
      </Link>
    </div>
  )
}

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})
