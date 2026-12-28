import { locales } from './consts'

// Internaitionalization

// Home
type Home = {
  metaDescription: string
}

// Hero
type Hero = {
  description: string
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
  id: number
  datesRange: string
  role: string
  company: string
  description: string
}

type Experience = {
  title: string
  jobs: Job[]
}

// Projects
type Project = {
  id: string
  name: string
  description: string
  badge?: string
}

type Projects = {
  title: string
  items: Project[]
}

// Footer
type Footer = {
  aboutMe: { title: string }
  legal: {
    title: string
    links: {
      id: number
      name: string
    }[]
  }
  copyright: string
}

// Terms
type IntellectualPropertyDetails = {
  title: string
  paragraphs: string[]
}

type Terms = {
  title: string
  metaDescription: string
  ownership: SectionDetails & {
    bulletPoints: {
      [key in 'owner' | 'nationalID' | 'address']: {
        key: string
        value: string
      }
    }
  }
  purposeOfTheWebsite: SectionDetails
  termsOfUser: SectionDetails
  intellectualProperty: IntellectualPropertyDetails
  limitationOfLiability: SectionDetails
  lawAndJurisdiction: SectionDetails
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
  footer: Footer
  terms: Terms
  privacyPolicy: PrivacyPolicy
}

declare interface IntlMessages extends Messages {}

type Locale = (typeof locales)[number]
