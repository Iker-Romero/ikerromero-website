import { TechnologiesType } from '@/lib/types'

import { Locale } from '../../../globals'

export type ProjectId = 'habitsflow' | 'liftlog' | 'beatnash'

type ProjectType = {
  /** One for each language, for the pictures that have text in them */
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
  },
  beatnash: {
    image: {
      en: '/images/projects/beat-nash.webp',
      es: '/images/projects/beat-nash.webp'
    },
    link: 'https://beatnash.ikerromero.com',
    technologies: ['TypeScript', 'React', 'Rust', 'PyTorch']
  }
}
