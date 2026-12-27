export const PROJECT_CATEGORIES = ['web', 'backend', 'ml', 'hardware'] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  web: 'Web',
  backend: 'Backend',
  ml: 'ML',
  hardware: 'Hardware',
}

export interface Project {
  slug: string
  title: string
  shortTitle: string
  tagline: string
  summary: string
  overview: string
  problem: string
  solution: string
  result: string
  category: ProjectCategory
  categoryLabel: string
  tag: string
  year: string
  image: string
  techStack: string[]
  contributions: string[]
  keyFeatures: string[]
  featured?: boolean
  order: number
  repoUrl?: string
  liveUrl?: string
}
