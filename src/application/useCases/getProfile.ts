import { DEFAULT_LOCALE, type Locale } from '../../domain/entities/locale'
import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'

export function createGetProfileUseCase(repository: PortfolioRepository) {
  return (locale: Locale = DEFAULT_LOCALE) => repository.getProfile(locale)
}
