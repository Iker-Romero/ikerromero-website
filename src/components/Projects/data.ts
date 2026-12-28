import { TechnologiesType } from '@/lib/types'

import { Locale } from '../../../globals'

type ProjectType = {
  id: string
  /** One picture, or one for each language when it has text in it */
  image: string | Record<Locale, string>
  technologies: TechnologiesType
  link?: string
}

export const projects: ProjectType[] = [
  {
    id: 'habitsflow',
    image: {
      en: '/images/projects/habitsflow-en.webp',
      es: '/images/projects/habitsflow-es.webp'
    },
    link: 'https://www.habitsflow.com',
    technologies: ['TypeScript', 'React', 'NextJS', 'Tailwind CSS', 'MongoDB']
  },
  {
    id: 'liftlog',
    image: {
      en: '/images/projects/lift-log-en.webp',
      es: '/images/projects/lift-log-es.webp'
    },
    link: 'https://demo.lift-log-66w.pages.dev',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'SQLite']
  },
  {
    id: 'madriddelta',
    image: '/images/projects/MadridDelta-Instagram-square.webp',
    technologies: [
      'JavaScript',
      'React',
      'NodeJS',
      'Express',
      'CSS3',
      'MongoDB'
    ]
  }
]
