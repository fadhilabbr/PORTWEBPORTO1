import { Link } from '@tanstack/react-router'
import type { ProfileInfo } from '../../../domain/entities/profile'
import {
  CATEGORY_LABELS,
  type Project,
  type ProjectCategory,
} from '../../../domain/entities/project'
import { useLanguage } from '../../hooks/useLanguage'
import { BriefcaseIcon, CloseIcon, FolderIcon, UserIcon } from '../Icons'
import { Image } from '../Image'
import { QuickContactCard } from './QuickContactCard'

interface SidebarProps {
  profile: ProfileInfo
  featuredProjects: Project[]
  availableCategories: ProjectCategory[]
  totalProjects: number
  isHome: boolean
  onNavigate?: () => void
  onCloseMobile?: () => void
}

const navItemClass =
  'flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[6px] border border-transparent px-3.5 py-2 text-left text-[14px] leading-[20px] text-[#3E4947] transition-[background-color,border-color,color,transform] duration-150 ease-out hover:bg-[#EBEFED] hover:text-[#181C1C] active:scale-[0.99] lg:min-h-[38px]'

const navActiveProps = {
  className:
    'flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[6px] border border-[#005C55] bg-white px-3.5 py-2 text-left text-[14px] font-semibold leading-[20px] text-[#181C1C] transition-[background-color,border-color,color] duration-150 ease-out lg:min-h-[38px]',
}

export function Sidebar({
  profile,
  featuredProjects,
  availableCategories,
  totalProjects,
  isHome,
  onNavigate,
  onCloseMobile,
}: SidebarProps) {
  const { t } = useLanguage()

  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="flex flex-col gap-5">
        <div className="flex items-center gap-3.5">
          {!isHome && (
            <Image
              src={profile.avatarUrl}
              alt={profile.name}
              width={48}
              height={48}
              priority
              className="size-12 shrink-0 rounded-full border border-[#BDC9C6] object-cover object-top"
            />
          )}
          <div className="min-w-0 flex-1">
            <span className="font-mono text-[11px] leading-[14px] tracking-[0.2px] text-[#005C55]">
              {t.sidebar.portfolioEyebrow}
            </span>
            <p className="truncate font-display text-[18px] font-semibold leading-[24px] text-[#181C1C]">
              {profile.name}
            </p>
            <p className="truncate text-[12px] leading-[18px] text-[#3E4947]">
              {t.sidebar.location}
            </p>
          </div>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label={t.sidebar.closeMenuLabel}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[#BDC9C6] bg-white text-[#3E4947] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.97] lg:hidden"
            >
              <CloseIcon className="size-4" />
            </button>
          )}
        </div>

        <nav aria-label={t.sidebar.navLabel} className="flex flex-col gap-1 text-[14px]">
          <Link
            to="/"
            onClick={onNavigate}
            activeOptions={{ exact: true }}
            className="flex min-h-[44px] w-full items-center gap-2 rounded-[6px] border border-transparent px-3.5 py-2 text-left text-[15px] font-semibold leading-[22px] text-[#3E4947] transition-[background-color,border-color,color,transform] duration-150 ease-out hover:bg-[#EBEFED] hover:text-[#181C1C] active:scale-[0.99] lg:min-h-[40px]"
            activeProps={{
              className:
                'flex min-h-[44px] w-full items-center gap-2 rounded-[6px] border border-[#005C55] bg-white px-3.5 py-2 text-left text-[15px] font-semibold leading-[22px] text-[#181C1C] transition-[background-color,border-color,color] duration-150 ease-out lg:min-h-[40px]',
            }}
          >
            <UserIcon className="size-4 shrink-0 text-[#005C55]" />
            <span>{t.sidebar.profile}</span>
          </Link>

          <div className="flex items-center gap-1.5 px-2 pb-1 pt-4 font-mono text-[12px] font-medium leading-[16px] text-[#3E4947]">
            <BriefcaseIcon className="size-3.5 shrink-0" />
            <span>{t.sidebar.featuredWork}</span>
          </div>

          <div className="flex flex-col gap-0.5 pl-3">
            {featuredProjects.map((project) => (
              <Link
                key={project.slug}
                to="/projects/$slug"
                params={{ slug: project.slug }}
                onClick={onNavigate}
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
            <span>{t.sidebar.projectDirectory}</span>
          </div>

          <div className="flex flex-col gap-2 pl-3">
            <Link
              to="/projects"
              onClick={onNavigate}
              activeOptions={{ exact: true, includeSearch: true }}
              className={navItemClass}
              activeProps={navActiveProps}
            >
              <span>{t.sidebar.allProjects}</span>
              <span className="font-mono text-[12px] font-normal tabular-nums leading-[14px]">
                {totalProjects}
              </span>
            </Link>

            <div className="flex flex-wrap gap-1.5 px-1">
              {availableCategories.map((category) => (
                <Link
                  key={category}
                  to="/projects"
                  search={{ category }}
                  onClick={onNavigate}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[#BDC9C6] bg-white px-3 py-1.5 font-mono text-[12px] leading-[16px] text-[#3E4947] transition-[border-color,color,background-color] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] lg:min-h-[30px] lg:min-w-0 lg:px-2.5 lg:py-1 lg:text-[11px]"
                  activeProps={{
                    className:
                      'inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[#005C55] bg-[#005C55] px-3 py-1.5 font-mono text-[12px] leading-[16px] text-white lg:min-h-[30px] lg:min-w-0 lg:px-2.5 lg:py-1 lg:text-[11px]',
                  }}
                >
                  {CATEGORY_LABELS[category]}
                </Link>
              ))}
            </div>
          </div>
        </nav>
      </div>

      <QuickContactCard profile={profile} />
    </div>
  )
}
