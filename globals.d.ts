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

// Contact
type Placeholders = {
  name: string
  email: string
  message: string
}

type ContactErrors = {
  emailRequired: string
  emailInvalid: string
  messageRequired: string
  messageTooShort: string
  messageTooLong: string
  privacyPolicyRequired: string
}

type SuccessToast = {
  title: string
  description: string
}

type ErrorToast = {
  title: string
  description: { part1: string; part2: string }
}

type Contact = {
  CTA: string
  title: string
  metaTitle: string
  description: string
  metaDescription: string
  placeholders: Placeholders
  privacyPolicy: {
    label: string
    anchor: string
  }
  errors: ContactErrors
  submit: string
  toast: {
    pending: string
    success: SuccessToast
    error: ErrorToast
  }
}

type Benefits = {
  id: 'SEO' | 'design' | 'performance'
  title: string
  description: string
}[]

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
  title: string
  items: { [key in 'habitsflow' | 'liftlog']: Project }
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

// PrivacyPolicy
type UserRightsDetails = {
  title: string
  description: { part1: string; part2: string }
}

type PrivacyPolicy = {
  title: string
  metaDescription: string
  identification: SectionDetails & {
    bulletPoints: {
      [key in 'name' | 'address']: { key: string; value: string }
    }
  }
  dataCollection: SectionDetails & { list: string[] }
  useOfData: SectionDetails & { list: string[] }
  dataStorage: SectionDetails
  security: SectionDetails
  userRights: UserRightsDetails
  durationOfDataRetention: SectionDetails
  changesToThePrivacyPolicy: SectionDetails
}

// Shared section details for various parts of the object
type SectionDetails = {
  title: string
  description?: string
}

// Props (to represent the full object structure)
type Messages = {
  home: Home
  hero: Hero
  contact: Contact
  benefits: Benefits
  experience: Experience
  projects: Projects
  story: Part[]
  agents: Agents
  footer: Footer
  privacyPolicy: PrivacyPolicy
}

declare interface IntlMessages extends Messages {}

type Locale = (typeof locales)[number]
