import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'

const DEFAULT_FEATURED_LIMIT = 3

export function createGetFeaturedProjectsUseCase(repository: PortfolioRepository) {
  return (limit = DEFAULT_FEATURED_LIMIT) => repository.getFeaturedProjects(limit)
}
