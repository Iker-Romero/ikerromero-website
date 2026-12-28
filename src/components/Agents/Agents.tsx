import Parts from '@/components/Parts/Parts'
import { getMessages } from 'i18n'
import { getLocale } from 'next-intl/server'

const Agents = async () => {
  const { agents } = await getMessages(await getLocale())
  const { title, paragraphs, steps } = agents

  return (
    <section className="flex flex-col gap-10">
      <div className="flex flex-col gap-4 max-w-prose">
        <h2>{title}</h2>
        {paragraphs.map(text => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <Parts parts={steps} />
    </section>
  )
}

export default Agents
