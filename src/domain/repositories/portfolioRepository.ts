import type { Locale } from '../entities/locale'
import type { ExperienceItem, ProfileInfo } from '../entities/profile'
import type { Project, ProjectCategory } from '../entities/project'

export interface PortfolioRepository {
  getProfile(locale?: Locale): ProfileInfo
  getExperiences(locale?: Locale): ExperienceItem[]
  getProjects(locale?: Locale, category?: ProjectCategory): Project[]
  getFeaturedProjects(locale?: Locale, limit?: number): Project[]
  getProjectBySlug(slug: string, locale?: Locale): Project | undefined
}
