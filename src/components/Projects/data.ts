import { TechnologiesType } from '@/lib/types'

import { Locale } from '../../../globals'

export type ProjectId = 'habitsflow' | 'liftlog'

type ProjectType = {
  /** One picture for each language, because it has text in it */
  image: Record<Locale, string>
  technologies: TechnologiesType
  link: string
}

export const projects: Record<ProjectId, ProjectType> = {
  habitsflow: {
    image: {
      en: '/images/projects/habitsflow-en.webp',
      es: '/images/projects/habitsflow-es.webp'
    },
    link: 'https://www.habitsflow.com',
    technologies: [
      'TypeScript',
      'React',
      'Next.js',
      'Tailwind CSS',
      'MongoDB',
      'Stripe'
    ]
  },
  liftlog: {
    image: {
      en: '/images/projects/lift-log-en.webp',
      es: '/images/projects/lift-log-es.webp'
    },
    link: 'https://demo.lift-log-66w.pages.dev',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'SQLite']
  }
}
