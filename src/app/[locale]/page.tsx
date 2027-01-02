import Agents from '@/components/Agents/Agents'
import Experience from '@/components/Experience/Experience'
import Hero from '@/components/Hero/Hero'
import Project from '@/components/Project/Project'
import Story from '@/components/Story/Story'
import { setRequestLocale } from 'next-intl/server'

import { Locale } from '../../../globals'

type Props = {
  params: Promise<{ locale: Locale }>
}

const Home = async ({ params }: Props) => {
  const { locale } = await params
  setRequestLocale(locale)

  return (
    <div className="flex flex-col gap-page">
      <Hero />
      <Story />
      <Agents />
      <Project id="liftlog" variant="feature" />
      <Project id="beatnash" variant="feature" />
      <Experience />
    </div>
  )
}

export default Home
