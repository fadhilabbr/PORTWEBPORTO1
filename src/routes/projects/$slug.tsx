import { createFileRoute, notFound } from '@tanstack/react-router'
import { portfolioUseCases } from '../../composition/container'
import { NotFoundState } from '../../presentation/components/NotFoundState'
import { ProjectDetailPage } from '../../presentation/pages/ProjectDetailPage'

function ProjectDetailRoute() {
  const project = Route.useLoaderData()
  return <ProjectDetailPage project={project} />
}

export const Route = createFileRoute('/projects/$slug')({
  loader: ({ params }) => {
    const project = portfolioUseCases.getProjectBySlug(params.slug)
    if (!project) {
      throw notFound()
    }
    return project
  },
  component: ProjectDetailRoute,
  notFoundComponent: () => (
    <NotFoundState
      title="Proyek tidak ditemukan"
      description="Slug proyek yang diminta tidak ada dalam daftar."
      ctaLabel="Lihat semua proyek"
      ctaTo="/projects"
    />
  ),
})
