import { Link } from '@tanstack/react-router'
import { portfolioUseCases } from '../../composition/container'
import { useCopyToClipboard } from '../hooks/useCopyToClipboard'
import { useLanguage } from '../hooks/useLanguage'
import { useToast } from '../hooks/useToast'
import { ArrowRightIcon, CheckIcon, CopyIcon } from '../components/Icons'
import { Image } from '../components/Image'
import { ProjectCard } from '../components/ProjectCard'

export function HomePage() {
  const { locale, t } = useLanguage()
  const profile = portfolioUseCases.getProfile(locale)
  const featuredProjects = portfolioUseCases.getFeaturedProjects(locale)
  const experiences = portfolioUseCases.getExperiences(locale)
  const { copied, copy } = useCopyToClipboard()
  const toast = useToast()

  const handleCopyEmail = async () => {
    const ok = await copy(profile.email)
    if (ok) {
      toast.success(t.home.copySuccessToast)
    } else {
      toast.error(t.home.copyErrorToast)
    }
  }

  return (
    <div className="flex flex-col gap-12">
      {/* Hero / Profile Summary */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#BDC9C6] pb-3.5 font-mono text-[12px] leading-[16px] text-[#3E4947]">
          <span>{t.home.profileSummary}</span>
          <span>{profile.based}</span>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1fr)_224px] lg:grid-cols-[minmax(0,1fr)_248px] lg:gap-12">
          <div className="flex max-w-3xl flex-col gap-4">
            <p className="font-mono text-[12px] leading-[16px] text-[#005C55]">
              {profile.role}
            </p>
            <h1 className="font-display text-[32px] font-bold leading-[38px] tracking-[-0.02em] text-[#181C1C] text-balance lg:text-[42px] lg:leading-[48px]">
              {profile.tagline}
            </h1>
            <p className="max-w-prose text-[15px] leading-[25px] text-[#3E4947] text-pretty">
              {profile.bio}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {profile.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[5px] border border-[#BDC9C6] bg-[#F1F4F3] px-2.5 py-1 font-mono text-[12px] leading-[16px] text-[#3E4947]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/projects"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[6px] bg-[#005C55] px-5 py-2 font-mono text-[13px] font-medium leading-[18px] text-white transition-[background-color,transform] duration-150 ease-out hover:bg-[#0F766E] active:scale-[0.97] sm:min-h-[40px]"
              >
                {t.home.viewAllProjects}
              </Link>
              <div className="inline-flex items-center gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] px-1 font-mono text-[13px] leading-[18px] text-[#005C55] underline underline-offset-4 transition-colors duration-150 hover:text-[#0F766E] sm:min-h-[40px]"
                >
                  {t.home.contactViaEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? t.home.emailCopied : t.home.copyEmail}
                  title={copied ? t.home.emailCopied : t.home.copyEmail}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[#BDC9C6] bg-[#F1F4F3] text-[#3E4947] transition-[border-color,color,transform] duration-150 ease-out hover:border-[#005C55] hover:text-[#005C55] active:scale-[0.94] sm:min-h-[34px] sm:min-w-[34px]"
                >
                  {copied ? (
                    <CheckIcon className="size-4 text-[#005C55]" />
                  ) : (
                    <CopyIcon className="size-4" />
                  )}
                </button>
                <span aria-live="polite" className="sr-only">
                  {copied ? t.home.copySuccessToast : ''}
                </span>
              </div>
            </div>
          </div>

          <figure className="w-full max-w-[264px] justify-self-center overflow-hidden rounded-[14px] border border-[#BDC9C6] bg-[#F1F4F3] p-2.5 md:max-w-[248px] md:justify-self-end">
            <div className="overflow-hidden rounded-[4px] border border-[#BDC9C6] bg-[#E1EEEA]">
              <Image
                src={profile.avatarUrl}
                alt={profile.name}
                width={248}
                height={310}
                priority
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
            <figcaption className="flex items-center justify-between gap-2 px-1 pb-0.5 pt-2.5 font-mono text-[11px] leading-[14px]">
              <span className="truncate font-medium text-[#181C1C]">
                {t.home.universityName}
              </span>
              <span className="shrink-0 tabular-nums text-[#005C55]">IF ’25</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[#BDC9C6] pb-3">
          <div>
            <h2 className="font-display text-[22px] font-semibold leading-[28px] tracking-[-0.015em] text-[#181C1C]">
              {t.home.featuredProjects}
            </h2>
            <p className="mt-0.5 text-[13px] text-[#3E4947]">
              {t.home.focusPrefix} {profile.focus}
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex min-h-[36px] items-center gap-1 font-mono text-[12px] leading-[16px] text-[#005C55] underline underline-offset-4 transition-colors duration-150 hover:text-[#0F766E] sm:min-h-0"
          >
            <span>{t.home.viewDirectory}</span>
            <ArrowRightIcon className="size-3.5 shrink-0" />
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              variant="featured"
              headingAs="h3"
              eager
            />
          ))}
        </div>
      </section>

      {/* Experience & Education */}
      <section className="flex flex-col gap-5">
        <div className="border-b border-[#BDC9C6] pb-3">
          <h2 className="font-display text-[22px] font-semibold leading-[28px] tracking-[-0.015em] text-[#181C1C]">
            {t.home.experienceAndEducation}
          </h2>
        </div>

        <div className="divide-y divide-[#BDC9C6] rounded-[12px] border border-[#BDC9C6] bg-[#F1F4F3]">
          {experiences.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-[180px_1fr] sm:gap-6"
            >
              <span className="font-mono text-[12px] tabular-nums leading-[20px] text-[#005C55]">
                {item.period}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-[15px] font-semibold leading-[22px] text-[#181C1C]">
                  {item.role}
                </h3>
                <p className="font-mono text-[12px] leading-[18px] text-[#3E4947]">
                  {item.subtitle}
                </p>
                <p className="mt-1 max-w-prose text-[14px] leading-[22px] text-[#3E4947]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
