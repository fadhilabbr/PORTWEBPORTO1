import { Link } from '@tanstack/react-router'

interface NotFoundStateProps {
  title: string
  description: string
  ctaLabel: string
  ctaTo: '/' | '/projects'
}

export function NotFoundState({
  title,
  description,
  ctaLabel,
  ctaTo,
}: NotFoundStateProps) {
  return (
    <div className="py-16">
      <p className="font-mono text-[12px] text-[#005C55]">Error 404</p>
      <h1 className="mt-2 font-display text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-[#181C1C]">
        {title}
      </h1>
      <p className="mt-2 text-[14px] leading-[22px] text-[#3E4947]">{description}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          to={ctaTo}
          className="inline-flex min-h-[44px] items-center rounded-[6px] border border-[#BDC9C6] bg-white px-4 py-2 font-mono text-[13px] font-medium leading-[18px] text-[#181C1C] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.97]"
        >
          {ctaLabel}
        </Link>
        {ctaTo === '/projects' && (
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center rounded-[4px] px-1 font-mono text-[13px] leading-[18px] text-[#005C55] underline underline-offset-4 transition-colors duration-150 hover:text-[#0F766E]"
          >
            Kembali ke Profil
          </Link>
        )}
      </div>
    </div>
  )
}
