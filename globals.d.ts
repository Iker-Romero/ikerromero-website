import type { ProjectId } from '@/components/Projects/data'

import { locales } from './consts'

// Internaitionalization

// Home
type Home = {
  metaDescription: string
}

// Hero
type Hero = {
  role: string
  description: string
  facts: { label: string; value: string }[]
  email: string
  cv: string
}

// Experience

type Job = {
  dates: string
  role: string
  company: string
  description: string
}

type Experience = {
  title: string
  jobs: Job[]
  languages: { label: string; value: string }
}

// Projects
type Project = {
  name: string
  badge: string
  description: string
  linkText: string
}

type Projects = {
  items: Record<ProjectId, Project>
}

// Story and agents (sections with a title on the left and text on the right)
type Clocks = {
  moment: string
  places: { madrid: string; mexico: string }
  days: { fifth: string; sixth: string }
  shown: { madrid: string; mexico: string }
  caption: string
}

type Part = {
  title: string
  paragraphs: string[]
  clocks?: Clocks
}

type Agents = {
  title: string
  paragraphs: string[]
  steps: Part[]
}

// Footer
type Footer = {
  title: string
  text: string
  copyright: string
}

// Props (to represent the full object structure)
type Messages = {
  home: Home
  hero: Hero
  experience: Experience
  projects: Projects
  story: Part[]
  agents: Agents
  footer: Footer
}

declare interface IntlMessages extends Messages {}

type Locale = (typeof locales)[number]
