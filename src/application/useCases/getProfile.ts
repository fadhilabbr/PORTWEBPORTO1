import type { PortfolioRepository } from '../../domain/repositories/portfolioRepository'

export function createGetProfileUseCase(repository: PortfolioRepository) {
  return () => repository.getProfile()
}
