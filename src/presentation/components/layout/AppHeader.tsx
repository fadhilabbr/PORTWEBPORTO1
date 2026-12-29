import { Link } from '@tanstack/react-router'
import { SUPPORTED_LOCALES } from '../../../domain/entities/locale'
import type { ProfileInfo } from '../../../domain/entities/profile'
import { useLanguage } from '../../hooks/useLanguage'
import { DownloadIcon, MenuIcon } from '../Icons'

interface AppHeaderProps {
  profile: ProfileInfo
  menuOpen: boolean
  onOpenMenu: () => void
  onNavigateHome: () => void
}

export function AppHeader({
  profile,
  menuOpen,
  onOpenMenu,
  onNavigateHome,
}: AppHeaderProps) {
  const { locale, setLocale, t } = useLanguage()

  return (
    <header className="sticky top-0 z-30 flex min-h-16 w-full shrink-0 items-center justify-between gap-2 border-b border-[#BDC9C6] bg-white/95 pb-2 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(0.5rem,env(safe-area-inset-top))] backdrop-blur-sm sm:gap-3 sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-sidebar-drawer"
          aria-label={t.header.openMenuLabel}
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[#BDC9C6] bg-white text-[#181C1C] transition-[border-color,color] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] lg:hidden"
        >
          <MenuIcon className="size-5" />
        </button>

        <Link
          to="/"
          onClick={onNavigateHome}
          className="truncate rounded-[4px] font-display text-[16px] font-semibold leading-[24px] tracking-[-0.01em] text-[#181C1C]"
        >
          {profile.name}
        </Link>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <div
          role="group"
          aria-label={t.header.languageSwitcherLabel}
          className="inline-flex min-h-[44px] shrink-0 items-center rounded-[6px] border border-[#BDC9C6] bg-[#F1F4F3] p-0.5 font-mono text-[12px] font-medium leading-[16px] sm:min-h-[38px]"
        >
          {SUPPORTED_LOCALES.map((code) => {
            const isActive = locale === code
            return (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                aria-pressed={isActive}
                className={`inline-flex min-h-[38px] min-w-[34px] cursor-pointer items-center justify-center rounded-[4px] px-2 uppercase transition-colors duration-150 ease-out sm:min-h-[32px] sm:min-w-[36px] sm:px-2.5 ${
                  isActive
                    ? 'bg-[#005C55] text-white'
                    : 'text-[#3E4947] hover:text-[#181C1C]'
                }`}
              >
                {code.toUpperCase()}
              </button>
            )
          })}
        </div>

        <a
          href={profile.cvUrl}
          download="CV_ATS_Rifqi_Fadhil_Abrar.pdf"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[6px] border border-[#BDC9C6] bg-white px-2.5 py-2 font-mono text-[12px] font-medium leading-[18px] text-[#181C1C] transition-[border-color,color] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] sm:min-h-[38px] sm:gap-2 sm:px-4 sm:text-[13px]"
        >
          <DownloadIcon className="size-4 shrink-0" />
          <span className="hidden sm:inline">{t.header.downloadCv}</span>
          <span className="sm:hidden">CV</span>
        </a>
      </div>
    </header>
  )
}
