// Typed static data for the portfolio site. Populated in later phases;
// Phase 1 defines the shapes only (empty/partial constants).

export interface ExperienceEntry {
  role: string
  company: string
  dates: string
  bullets: string[]
}

export interface ProjectEntry {
  title: string
  blurb: string
  tech: string[]
}

export interface ExperimentEntry {
  title: string
  note: string
}

export interface SkillGroupData {
  category: string
  skills: string[]
}

export interface InterestEntry {
  title: string
  blurb: string
}

export const experience: ExperienceEntry[] = []

export const projects: ProjectEntry[] = []

export const experiments: ExperimentEntry[] = []

export const skillGroups: SkillGroupData[] = [
  {
    category: 'Languages & Frameworks',
    skills: ['TypeScript', 'Vue/Nuxt', 'React', 'Node.js/Express', 'Python', 'C#', 'Laravel'],
  },
  {
    category: 'API & Build',
    skills: ['GraphQL', 'Vite', 'SCSS'],
  },
  {
    category: 'Infra & Tools',
    skills: ['Docker', 'GitHub Actions', 'PostgreSQL', 'SQL Server'],
  },
]

export const interests: InterestEntry[] = []