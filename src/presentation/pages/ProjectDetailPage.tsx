import { Link } from '@tanstack/react-router'
import { portfolioUseCases } from '../../composition/container'
import { CATEGORY_LABELS, type Project } from '../../domain/entities/project'
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from '../components/Icons'
import { Image } from '../components/Image'
import { useLanguage } from '../hooks/useLanguage'

interface ProjectDetailPageProps {
  project: Project
}

export function ProjectDetailPage({ project: initialProject }: ProjectDetailPageProps) {
  const { locale, t } = useLanguage()
  const project =
    portfolioUseCases.getProjectBySlug(initialProject.slug, locale) ?? initialProject
  const allProjects = portfolioUseCases.getProjects(locale)
  const currentIndex = allProjects.findIndex((item) => item.slug === project.slug)
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : undefined
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : undefined

  return (
    <article className="flex flex-col gap-7">
      {/* Breadcrumb & Metadata */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] leading-[16px] text-[#3E4947]">
          <div className="flex flex-wrap items-center gap-1.5">
            <Link
              to="/projects"
              className="inline-flex items-center gap-1 hover:text-[#005C55] hover:underline hover:underline-offset-2"
            >
              <ArrowLeftIcon className="size-3.5 shrink-0" />
              <span>{t.projectDetail.backToAll}</span>
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to="/projects"
              search={{ category: project.category }}
              className="hover:text-[#005C55] hover:underline hover:underline-offset-2"
            >
              {CATEGORY_LABELS[project.category]}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#181C1C]">{project.shortTitle}</span>
          </div>
          <span className="tabular-nums">
            {project.year} · {CATEGORY_LABELS[project.category]}
          </span>
        </div>
        <div className="h-px w-full bg-[#BDC9C6]" />
      </div>

      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-[#181C1C] text-balance sm:text-[32px] sm:leading-[38px]">
          {project.title}
        </h1>
        <p className="max-w-prose text-[15px] leading-[24px] text-[#3E4947] text-pretty">
          {project.tagline}
        </p>
      </header>

      {/* Project Screenshot — nested corner radius: outer 14px - padding 10px = inner 4px */}
      <figure
        key={project.slug}
        className="flex flex-col gap-2.5 rounded-[14px] border border-[#BDC9C6] bg-[#E1EEEA] p-2.5"
      >
        <div className="overflow-hidden rounded-[4px] border border-[#BDC9C6] bg-white">
          <Image
            src={project.image}
            alt={project.title}
            width={1280}
            height={720}
            priority
            className="aspect-video w-full object-cover"
          />
        </div>

        <figcaption className="flex items-center justify-between px-1 font-mono text-[12px] tabular-nums leading-[16px]">
          <span className="font-medium text-[#005C55]">
            {project.shortTitle} · {project.year}
          </span>
          <span className="text-[#3E4947]">{project.tag}</span>
        </figcaption>
      </figure>

      {/* Overview */}
      <section className="flex flex-col gap-2">
        <h2 className="font-mono text-[13px] font-medium text-[#3E4947]">
          {t.projectDetail.overview}
        </h2>
        <p className="max-w-prose text-[14px] leading-[23px] text-[#181C1C]">
          {project.overview}
        </p>
      </section>

      {/* Problem & Solution */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-[12px] border border-[#BDC9C6] bg-[#F1F4F3] p-5">
          <h2 className="font-mono text-[13px] font-medium text-[#005C55]">
            {t.projectDetail.problem}
          </h2>
          <p className="mt-2 text-[14px] leading-[22px] text-[#3E4947]">
            {project.problem}
          </p>
        </div>
        <div className="rounded-[12px] border border-[#BDC9C6] bg-[#F1F4F3] p-5">
          <h2 className="font-mono text-[13px] font-medium text-[#005C55]">
            {t.projectDetail.solution}
          </h2>
          <p className="mt-2 text-[14px] leading-[22px] text-[#3E4947]">
            {project.solution}
          </p>
        </div>
      </section>

      {/* Contributions & Key Features */}
      <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <h2 className="font-mono text-[13px] font-medium text-[#3E4947]">
            {t.projectDetail.contributions}
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-[14px] leading-[22px] text-[#181C1C]">
            {project.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="font-mono text-[13px] font-medium text-[#3E4947]">
            {t.projectDetail.keyFeatures}
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-[14px] leading-[22px] text-[#181C1C]">
            {project.keyFeatures.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Result */}
      <section className="rounded-[12px] border border-[#005C55]/30 bg-[#E1EEEA]/50 p-5">
        <h2 className="font-mono text-[13px] font-medium text-[#005C55]">
          {t.projectDetail.result}
        </h2>
        <p className="mt-1.5 text-[14px] leading-[22px] text-[#181C1C]">
          {project.result}
        </p>
      </section>

      {/* Footer Tags + Links */}
      <div className="flex flex-col gap-4 border-t border-[#BDC9C6] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-[5px] border border-[#BDC9C6] bg-[#F1F4F3] px-2.5 py-1 font-mono text-[12px] leading-[16px] text-[#3E4947]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4 font-mono text-[12px] leading-[16px] text-[#005C55]">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 underline underline-offset-4 hover:text-[#0F766E] sm:min-h-0"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 underline underline-offset-4 hover:text-[#0F766E] sm:min-h-0"
              >
                <span>{t.projectDetail.liveSite}</span>
                <ArrowUpRightIcon className="size-3.5 shrink-0" />
              </a>
            )}
          </div>
        </div>

        {/* Previous / Next Project Navigation */}
        <nav
          aria-label={t.projectDetail.projectNavLabel}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-[#BDC9C6] pt-4 font-mono text-[12px] leading-[16px]"
        >
          {prevProject ? (
            <Link
              to="/projects/$slug"
              params={{ slug: prevProject.slug }}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[#005C55] hover:text-[#0F766E] hover:underline hover:underline-offset-4 sm:min-h-0"
            >
              <ArrowLeftIcon className="size-3.5 shrink-0" />
              <span>{prevProject.shortTitle}</span>
            </Link>
          ) : (
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[#3E4947] hover:text-[#005C55] hover:underline hover:underline-offset-4 sm:min-h-0"
            >
              <ArrowLeftIcon className="size-3.5 shrink-0" />
              <span>{t.projectDetail.allProjects}</span>
            </Link>
          )}

          {nextProject ? (
            <Link
              to="/projects/$slug"
              params={{ slug: nextProject.slug }}
              className="ml-auto inline-flex min-h-[44px] items-center gap-1.5 text-[#005C55] hover:text-[#0F766E] hover:underline hover:underline-offset-4 sm:min-h-0"
            >
              <span>{nextProject.shortTitle}</span>
              <ArrowRightIcon className="size-3.5 shrink-0" />
            </Link>
          ) : (
            <Link
              to="/projects"
              className="ml-auto inline-flex min-h-[44px] items-center gap-1.5 text-[#3E4947] hover:text-[#005C55] hover:underline hover:underline-offset-4 sm:min-h-0"
            >
              <span>{t.projectDetail.viewAllProjects}</span>
              <ArrowRightIcon className="size-3.5 shrink-0" />
            </Link>
          )}
        </nav>
      </div>
    </article>
  )
}
