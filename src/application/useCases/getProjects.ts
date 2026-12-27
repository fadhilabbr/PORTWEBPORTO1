import type { ProjectCategory } from '../../domain/entities/project'
import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'

export function createGetProjectsUseCase(repository: PortfolioRepository) {
  return (category?: ProjectCategory) =>
    [...repository.getProjects(category)].sort((a, b) => a.order - b.order)
}
