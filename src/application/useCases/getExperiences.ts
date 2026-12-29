import { DEFAULT_LOCALE, type Locale } from '../../domain/entities/locale'
import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'

export function createGetExperiencesUseCase(repository: PortfolioRepository) {
  return (locale: Locale = DEFAULT_LOCALE) =>
    [...repository.getExperiences(locale)].sort((a, b) => a.order - b.order)
}
