import Parts from '@/components/Parts/Parts'
import Project from '@/components/Project/Project'
import { getMessages } from 'i18n'
import { getLocale } from 'next-intl/server'

const Story = async () => {
  const { story } = await getMessages(await getLocale())

  return (
    <div className="flex flex-col gap-section">
      <Project id="habitsflow" variant="feature" />
      <Parts parts={story} />
    </div>
  )
}

export default Story
