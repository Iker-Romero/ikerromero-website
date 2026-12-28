import { TechnologiesType } from '@/lib/types'

type ProjectType = {
  id: string
  image: string
  technologies: TechnologiesType
  link?: string
}

export const projects: ProjectType[] = [
  {
    id: 'habitsflow',
    image: '/images/projects/habitsflow.webp',
    link: 'https://www.habitsflow.com',
    technologies: ['TypeScript', 'React', 'NextJS', 'Tailwind CSS', 'MongoDB']
  },
  {
    id: 'weeklyplanner',
    image: '/images/projects/WeeklyPlanner-square.webp',
    technologies: ['TypeScript', 'React', 'NextJS', 'Tailwind CSS']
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
