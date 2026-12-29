import { Link } from '@tanstack/react-router'
import { useLanguage } from '../hooks/useLanguage'

interface NotFoundStateProps {
  variant?: 'route' | 'project'
  title?: string
  description?: string
  ctaLabel?: string
  ctaTo: '/' | '/projects'
}

export function NotFoundState({
  variant = 'route',
  title,
  description,
  ctaLabel,
  ctaTo,
}: NotFoundStateProps) {
  const { t } = useLanguage()

  const resolvedTitle =
    title ??
    (variant === 'project' ? t.notFound.projectTitle : t.notFound.routeTitle)
  const resolvedDescription =
    description ??
    (variant === 'project'
      ? t.notFound.projectDescription
      : t.notFound.routeDescription)
  const resolvedCtaLabel =
    ctaLabel ??
    (ctaTo === '/projects'
      ? t.notFound.viewAllProjects
      : t.notFound.backToProfile)

  return (
    <div className="py-16">
      <p className="font-mono text-[12px] text-[#005C55]">{t.notFound.errorCode}</p>
      <h1 className="mt-2 font-display text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-[#181C1C]">
        {resolvedTitle}
      </h1>
      <p className="mt-2 text-[14px] leading-[22px] text-[#3E4947]">
        {resolvedDescription}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          to={ctaTo}
          className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[#BDC9C6] bg-white px-4 py-2 font-mono text-[13px] font-medium leading-[18px] text-[#181C1C] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.97]"
        >
          {resolvedCtaLabel}
        </Link>
        {ctaTo === '/projects' && (
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center rounded-[4px] px-1 font-mono text-[13px] leading-[18px] text-[#005C55] underline underline-offset-4 transition-colors duration-150 hover:text-[#0F766E]"
          >
            {t.notFound.backToProfile}
          </Link>
        )}
      </div>
    </div>
  )
}
