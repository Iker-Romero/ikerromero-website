import Agents from '@/components/Agents/Agents'
import Experience from '@/components/Experience/Experience'
import Hero from '@/components/Hero/Hero'
import Project from '@/components/Project/Project'
import Story from '@/components/Story/Story'
import { unstable_setRequestLocale } from 'next-intl/server'

import { Locale } from '../../../globals'

type Props = {
  params: { locale: Locale }
}

const Home = ({ params: { locale } }: Props) => {
  unstable_setRequestLocale(locale)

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
