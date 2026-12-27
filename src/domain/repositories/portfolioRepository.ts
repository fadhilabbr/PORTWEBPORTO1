import type { ExperienceItem, ProfileInfo } from '../entities/profile'
import type { Project, ProjectCategory } from '../entities/project'

export interface PortfolioRepository {
  getProfile(): ProfileInfo
  getExperiences(): ExperienceItem[]
  getProjects(category?: ProjectCategory): Project[]
  getFeaturedProjects(limit?: number): Project[]
  getProjectBySlug(slug: string): Project | undefined
}
