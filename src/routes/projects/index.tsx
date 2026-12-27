import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { PROJECT_CATEGORIES } from '../../domain/entities/project'
import { ProjectsPage } from '../../presentation/pages/ProjectsPage'

const projectsSearchSchema = z.object({
  category: z.enum(PROJECT_CATEGORIES).optional().catch(undefined),
})

function ProjectsRoute() {
  const { category } = Route.useSearch()
  return <ProjectsPage category={category} />
}

export const Route = createFileRoute('/projects/')({
  validateSearch: projectsSearchSchema,
  component: ProjectsRoute,
})
