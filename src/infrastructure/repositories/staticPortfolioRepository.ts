import type { ExperienceItem, ProfileInfo } from '../../domain/entities/profile'
import type { Project, ProjectCategory } from '../../domain/entities/project'
import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'
import { experiencesData, profileData } from '../data/profile.data'
import { projectsData } from '../data/projects.data'

export class StaticPortfolioRepository implements PortfolioRepository {
  getProfile(): ProfileInfo {
    return profileData
  }

  getExperiences(): ExperienceItem[] {
    return [...experiencesData]
  }

  getProjects(category?: ProjectCategory): Project[] {
    const sorted = [...projectsData].sort((a, b) => a.order - b.order)
    if (!category) return sorted
    return sorted.filter((project) => project.category === category)
  }

  getFeaturedProjects(limit = 3): Project[] {
    return [...projectsData]
      .filter((project) => project.featured)
      .sort((a, b) => a.order - b.order)
      .slice(0, limit)
  }

  getProjectBySlug(slug: string): Project | undefined {
    return projectsData.find((project) => project.slug === slug)
  }
}
