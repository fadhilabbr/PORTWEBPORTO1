import { Link, createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { ProjectCard } from '../../components/ProjectCard'
import {
  CATEGORY_LABELS,
  PROJECT_CATEGORIES,
  getProjectsByCategory,
} from '../../data/projects'

const projectsSearchSchema = z.object({
  category: z.enum(PROJECT_CATEGORIES).optional().catch(undefined),
})

function ProjectsPage() {
  const { category } = Route.useSearch()
  const filteredProjects = getProjectsByCategory(category)

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#BDC9C6] pb-3.5 font-mono text-[12px] leading-[16px] text-[#3E4947]">
        <span>
          Direktori Proyek{category ? ` / ${CATEGORY_LABELS[category]}` : ''}
        </span>
        <span className="tabular-nums">{filteredProjects.length} proyek ditampilkan</span>
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="font-display text-[28px] font-bold leading-[34px] tracking-[-0.02em] text-[#181C1C]">
          Semua Proyek
        </h1>
        <p className="max-w-prose text-[14px] leading-[22px] text-[#3E4947]">
          Kumpulan proyek lintas disiplin. Filter kategori tersinkronisasi dengan
          parameter URL.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Link
          to="/projects"
          search={{}}
          className={`inline-flex min-h-[44px] items-center rounded-[6px] border px-3.5 py-2 font-mono text-[12px] leading-[16px] transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] sm:min-h-[34px] sm:py-1.5 ${
            !category
              ? 'border-[#005C55] bg-[#005C55] text-white'
              : 'border-[#BDC9C6] bg-white text-[#3E4947] hover:border-[#005C55] hover:text-[#005C55]'
          }`}
        >
          Semua
        </Link>

        {PROJECT_CATEGORIES.map((item) => {
          const isActive = category === item

          return (
            <Link
              key={item}
              to="/projects"
              search={{ category: item }}
              className={`inline-flex min-h-[44px] items-center rounded-[6px] border px-3.5 py-2 font-mono text-[12px] leading-[16px] transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] sm:min-h-[34px] sm:py-1.5 ${
                isActive
                  ? 'border-[#005C55] bg-[#005C55] text-white'
                  : 'border-[#BDC9C6] bg-white text-[#3E4947] hover:border-[#005C55] hover:text-[#005C55]'
              }`}
            >
              {CATEGORY_LABELS[item]}
            </Link>
          )
        })}
      </div>

      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              headingAs="h2"
              eager={index < 2}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[12px] border border-dashed border-[#BDC9C6] bg-[#F1F4F3] py-12 text-center font-mono text-[13px] text-[#3E4947]">
          Belum ada proyek pada kategori ini.
        </div>
      )}
    </section>
  )
}

export const Route = createFileRoute('/projects/')({
  validateSearch: projectsSearchSchema,
  component: ProjectsPage,
})
