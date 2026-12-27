import { Link } from '@tanstack/react-router'
import type { ProfileInfo } from '../../../domain/entities/profile'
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
  return (
    <header className="sticky top-0 z-30 flex min-h-16 w-full shrink-0 items-center justify-between gap-3 border-b border-[#BDC9C6] bg-white/95 pb-2 pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] pt-[max(0.5rem,env(safe-area-inset-top))] backdrop-blur-sm sm:px-6">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-sidebar-drawer"
          aria-label="Buka menu navigasi"
          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[6px] border border-[#BDC9C6] bg-white text-[#181C1C] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.97] lg:hidden"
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

      <a
        href={profile.cvUrl}
        download="CV_ATS_Rifqi_Fadhil_Abrar.pdf"
        className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-[6px] border border-[#BDC9C6] bg-white px-3.5 py-2 font-mono text-[13px] font-medium leading-[18px] text-[#181C1C] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.97] sm:min-h-[38px] sm:px-4"
      >
        <DownloadIcon className="size-4 shrink-0" />
        <span>Unduh CV</span>
      </a>
    </header>
  )
}
