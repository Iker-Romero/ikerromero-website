import Project from '@/components/Project/Project'
import { getTranslations } from 'next-intl/server'

const Projects = async () => {
  const t = await getTranslations('projects')

  return (
    <section className="flex flex-col gap-6">
      <h2>{t('title')}</h2>
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-12">
        <Project id="habitsflow" />
        <Project id="liftlog" />
      </div>
    </section>
  )
}

export default Projects
