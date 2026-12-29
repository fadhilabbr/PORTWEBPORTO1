import { DEFAULT_LOCALE, type Locale } from '../../domain/entities/locale'
import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'

export function createGetProjectBySlugUseCase(repository: PortfolioRepository) {
  return (slug: string, locale: Locale = DEFAULT_LOCALE) =>
    repository.getProjectBySlug(slug, locale)
}
