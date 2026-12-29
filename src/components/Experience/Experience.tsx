import { getMessages } from 'i18n'
import { getLocale } from 'next-intl/server'

const rowClass = 'grid md:grid-cols-[13rem_1fr] gap-x-8 gap-y-1'

const Experience = async () => {
  const { experience } = await getMessages(await getLocale())
  const { title, jobs, languages } = experience

  return (
    <section className="flex flex-col gap-6">
      <h2>{title}</h2>
      <ol className="flex flex-col gap-6">
        {jobs.map(({ dates, role, company, description }) => (
          <li key={role} className={rowClass}>
            <p className="text-text-medium">{dates}</p>
            <div>
              <h3 className="text-lg font-semibold text-text-light">
                {role}
                <span className="font-normal text-text-medium">
                  , {company}
                </span>
              </h3>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={rowClass}>
        <span className="text-text-medium">{languages.label}</span>
        <span>{languages.value}</span>
      </p>
    </section>
  )
}

export default Experience
