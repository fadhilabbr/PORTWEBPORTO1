import { Link, createFileRoute } from '@tanstack/react-router'
import { ProjectCard } from '../components/ProjectCard'
import { experiences, getFeaturedProjects, profileInfo } from '../data/projects'

function HomePage() {
  const featuredProjects = getFeaturedProjects()
  const sortedExperiences = [...experiences].sort((a, b) => a.order - b.order)

  return (
    <div className="flex flex-col gap-12">
      {/* Hero / Profile Summary */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#BDC9C6] pb-3.5 font-mono text-[12px] leading-[16px] text-[#3E4947]">
          <span>Ringkasan Profil</span>
          <span>{profileInfo.based}</span>
        </div>

        <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-start sm:justify-between lg:gap-10">
          <div className="flex max-w-3xl flex-1 flex-col gap-4">
            <p className="font-mono text-[12px] leading-[16px] text-[#005C55]">
              {profileInfo.role}
            </p>
            <h1 className="font-display text-[32px] font-bold leading-[38px] tracking-[-0.02em] text-[#181C1C] text-balance lg:text-[42px] lg:leading-[48px]">
              {profileInfo.tagline}
            </h1>
            <p className="max-w-prose text-[15px] leading-[25px] text-[#3E4947] text-pretty">
              {profileInfo.bio}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {profileInfo.stack.map((tech) => (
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
                Lihat Semua Proyek
              </Link>
              <a
                href={`mailto:${profileInfo.email}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[4px] px-1 font-mono text-[13px] leading-[18px] text-[#005C55] underline underline-offset-4 transition-colors duration-150 hover:text-[#0F766E] sm:min-h-[40px]"
              >
                Hubungi via email
              </a>
            </div>
          </div>

          <img
            src={profileInfo.avatarUrl}
            alt={profileInfo.name}
            width={176}
            height={176}
            fetchPriority="high"
            className="size-28 shrink-0 rounded-[12px] border border-[#BDC9C6] object-cover object-top sm:size-40 lg:size-44"
          />
        </div>
      </section>

      {/* Featured Projects */}
      <section className="flex flex-col gap-5">
        <div className="border-b border-[#BDC9C6] pb-3">
          <h2 className="font-display text-[22px] font-semibold leading-[28px] tracking-[-0.015em] text-[#181C1C]">
            Proyek Unggulan
          </h2>
          <p className="mt-0.5 text-[13px] text-[#3E4947]">
            Fokus: {profileInfo.focus}
          </p>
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
            Pengalaman &amp; Pendidikan
          </h2>
        </div>

        <div className="divide-y divide-[#BDC9C6] rounded-[12px] border border-[#BDC9C6] bg-[#F1F4F3]">
          {sortedExperiences.map((item) => (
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

export const Route = createFileRoute('/')({
  component: HomePage,
})
