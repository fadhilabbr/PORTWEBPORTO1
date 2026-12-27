import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'

export function createGetProjectBySlugUseCase(repository: PortfolioRepository) {
  return (slug: string) => repository.getProjectBySlug(slug)
}
