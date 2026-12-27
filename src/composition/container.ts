import { createGetExperiencesUseCase } from '../application/useCases/getExperiences'
import { createGetFeaturedProjectsUseCase } from '../application/useCases/getFeaturedProjects'
import { createGetProfileUseCase } from '../application/useCases/getProfile'
import { createGetProjectBySlugUseCase } from '../application/useCases/getProjectBySlug'
import { createGetProjectsUseCase } from '../application/useCases/getProjects'
import { StaticPortfolioRepository } from '../infrastructure/repositories/staticPortfolioRepository'

const portfolioRepository = new StaticPortfolioRepository()

export const portfolioUseCases = {
  getProfile: createGetProfileUseCase(portfolioRepository),
  getExperiences: createGetExperiencesUseCase(portfolioRepository),
  getProjects: createGetProjectsUseCase(portfolioRepository),
  getFeaturedProjects: createGetFeaturedProjectsUseCase(portfolioRepository),
  getProjectBySlug: createGetProjectBySlugUseCase(portfolioRepository),
}
