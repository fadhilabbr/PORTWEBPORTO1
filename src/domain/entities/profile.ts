export interface ProfileInfo {
  name: string
  role: string
  tagline: string
  bio: string
  focus: string
  stack: string[]
  based: string
  email: string
  githubUrl: string
  linkedinUrl: string
  instagramUrl: string
  avatarUrl: string
  cvUrl: string
}

export interface ExperienceItem {
  id: string
  period: string
  subtitle: string
  role: string
  description: string
  order: number
}
