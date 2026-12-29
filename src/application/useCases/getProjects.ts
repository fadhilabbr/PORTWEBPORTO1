import { DEFAULT_LOCALE, type Locale } from '../../domain/entities/locale'
import type { ProjectCategory } from '../../domain/entities/project'
import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'

export function createGetProjectsUseCase(repository: PortfolioRepository) {
  return (locale: Locale = DEFAULT_LOCALE, category?: ProjectCategory) =>
    [...repository.getProjects(locale, category)].sort((a, b) => a.order - b.order)
}
