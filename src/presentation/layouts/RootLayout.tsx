import { useState } from 'react'
import { Outlet, useLocation } from '@tanstack/react-router'
import { portfolioUseCases } from '../../composition/container'
import { PROJECT_CATEGORIES } from '../../domain/entities/project'
import { ArrowUpRightIcon } from '../components/Icons'
import { AppHeader } from '../components/layout/AppHeader'
import { MobileDrawer } from '../components/layout/MobileDrawer'
import { Sidebar } from '../components/layout/Sidebar'
import { useLanguage } from '../hooks/useLanguage'

export function RootLayout() {
  const { locale, t } = useLanguage()
  const profile = portfolioUseCases.getProfile(locale)
  const featuredProjects = portfolioUseCases.getFeaturedProjects(locale)
  const allProjects = portfolioUseCases.getProjects(locale)
  const availableCategories = PROJECT_CATEGORIES.filter((category) =>
    allProjects.some((project) => project.category === category),
  )

  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const currentYear = new Date().getFullYear()

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#181C1C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-[6px] focus:bg-[#005C55] focus:px-4 focus:py-2 focus:font-mono focus:text-[13px] focus:text-white"
      >
        {t.layout.skipToContent}
      </a>

      <AppHeader
        profile={profile}
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
        onNavigateHome={closeMenu}
      />

      <MobileDrawer open={menuOpen} onClose={closeMenu}>
        <Sidebar
          profile={profile}
          featuredProjects={featuredProjects}
          availableCategories={availableCategories}
          totalProjects={allProjects.length}
          isHome={isHome}
          onNavigate={closeMenu}
          onCloseMobile={closeMenu}
        />
      </MobileDrawer>

      <div className="flex flex-1 flex-col lg:flex-row">
        <aside className="hidden w-[300px] shrink-0 flex-col border-r border-[#BDC9C6] bg-[#F1F4F3] p-6 pb-8 lg:sticky lg:top-16 lg:flex lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:overscroll-contain xl:w-[320px]">
          <Sidebar
            profile={profile}
            featuredProjects={featuredProjects}
            availableCategories={availableCategories}
            totalProjects={allProjects.length}
            isHome={isHome}
          />
        </aside>

        <main
          id="main-content"
          className="flex min-h-[calc(100vh-4rem)] min-w-0 flex-1 flex-col justify-between gap-12 scroll-mt-16 bg-white px-5 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-8 lg:px-10 xl:px-12"
        >
          <div className="w-full">
            <Outlet />
          </div>

          <footer className="flex w-full flex-col gap-3 border-t border-[#BDC9C6] pt-4 font-mono text-[12px] tabular-nums leading-[16px] text-[#3E4947] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>
                © {currentYear} {profile.name}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.layout.footerLocation}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[36px] items-center text-[#005C55] underline underline-offset-4 transition-colors duration-150 hover:text-[#0F766E] sm:min-h-0"
              >
                Email
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-0.5 transition-colors duration-150 hover:text-[#005C55] sm:min-h-0"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-0.5 transition-colors duration-150 hover:text-[#005C55] sm:min-h-0"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0" />
              </a>
              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-0.5 transition-colors duration-150 hover:text-[#005C55] sm:min-h-0"
              >
                <span>Instagram</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0" />
              </a>
              <a
                href={profile.cvUrl}
                download="CV_ATS_Rifqi_Fadhil_Abrar.pdf"
                className="inline-flex min-h-[36px] items-center transition-colors duration-150 hover:text-[#005C55] sm:min-h-0"
              >
                {t.layout.downloadCv}
              </a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}
