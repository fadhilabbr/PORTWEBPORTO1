import { DEFAULT_LOCALE, type Locale } from '../../domain/entities/locale'
import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'

const DEFAULT_FEATURED_LIMIT = 3

export function createGetFeaturedProjectsUseCase(repository: PortfolioRepository) {
  return (locale: Locale = DEFAULT_LOCALE, limit = DEFAULT_FEATURED_LIMIT) =>
    repository.getFeaturedProjects(locale, limit)
}
