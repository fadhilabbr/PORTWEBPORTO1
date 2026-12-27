import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'

export function createGetExperiencesUseCase(repository: PortfolioRepository) {
  return () => [...repository.getExperiences()].sort((a, b) => a.order - b.order)
}
