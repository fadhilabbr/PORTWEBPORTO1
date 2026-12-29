import { DEFAULT_LOCALE, type Locale } from '../../domain/entities/locale'
import type { ExperienceItem, ProfileInfo } from '../../domain/entities/profile'
import type { Project, ProjectCategory } from '../../domain/entities/project'
import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'
import { experiencesDataByLocale, profileDataByLocale } from '../data/profile.data'
import { getProjectsData } from '../data/projects.data'

export class StaticPortfolioRepository implements PortfolioRepository {
  getProfile(locale: Locale = DEFAULT_LOCALE): ProfileInfo {
    return profileDataByLocale[locale]
  }

  getExperiences(locale: Locale = DEFAULT_LOCALE): ExperienceItem[] {
    return [...experiencesDataByLocale[locale]]
  }

  getProjects(
    locale: Locale = DEFAULT_LOCALE,
    category?: ProjectCategory,
  ): Project[] {
    const sorted = getProjectsData(locale).sort((a, b) => a.order - b.order)
    if (!category) return sorted
    return sorted.filter((project) => project.category === category)
  }

  getFeaturedProjects(
    locale: Locale = DEFAULT_LOCALE,
    limit = 3,
  ): Project[] {
    return getProjectsData(locale)
      .filter((project) => project.featured)
      .sort((a, b) => a.order - b.order)
      .slice(0, limit)
  }

  getProjectBySlug(
    slug: string,
    locale: Locale = DEFAULT_LOCALE,
  ): Project | undefined {
    return getProjectsData(locale).find((project) => project.slug === slug)
  }
}
