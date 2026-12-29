import { Link } from '@tanstack/react-router'
import { CATEGORY_LABELS, type Project } from '../../domain/entities/project'
import { useLanguage } from '../hooks/useLanguage'
import { ArrowRightIcon } from './Icons'
import { Image } from './Image'

interface ProjectCardProps {
  project: Project
  variant?: 'default' | 'featured'
  headingAs?: 'h2' | 'h3'
  eager?: boolean
}

export function ProjectCard({
  project,
  variant = 'default',
  headingAs: HeadingTag = 'h2',
  eager = false,
}: ProjectCardProps) {
  const { t } = useLanguage()

  return (
    <article className="group flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[12px] border border-[#BDC9C6] bg-[#F1F4F3] transition-[border-color] duration-150 ease-out hover:border-[#005C55]">
      <div>
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="block overflow-hidden border-b border-[#BDC9C6] bg-[#E1EEEA]"
        >
          <Image
            src={project.image}
            alt={project.title}
            width={640}
            height={360}
            priority={eager}
            className="aspect-video w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
          />
        </Link>

        <div className="flex flex-col gap-2 p-5">
          <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums leading-[14px] tracking-[0.2px]">
            <span className={variant === 'featured' ? 'text-[#005C55]' : 'text-[#3E4947]'}>
              {CATEGORY_LABELS[project.category]} · {project.year}
            </span>
            <span className="rounded-[4px] border border-[#BDC9C6] bg-white px-1.5 py-0.5 text-[11px] text-[#3E4947]">
              {project.tag}
            </span>
          </div>

          <HeadingTag className="text-[16px] font-semibold leading-[22px] text-[#181C1C]">
            {project.title}
          </HeadingTag>

          <p className="line-clamp-3 text-[13px] leading-[20px] text-[#3E4947]">
            {project.summary}
          </p>
        </div>
      </div>

      <footer className="px-5 pb-4">
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] font-mono text-[12px] leading-[16px] tracking-[0.2px] text-[#005C55] underline underline-offset-4 transition-colors duration-150 ease-out hover:text-[#0F766E] sm:min-h-[32px]"
        >
          <span>
            {t.projectCard.openPrefix} {project.shortTitle}
          </span>
          <ArrowRightIcon className="size-3.5 shrink-0" />
        </Link>
      </footer>
    </article>
  )
}
