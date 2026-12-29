import Clocks from '@/components/Clocks/Clocks'

import { Part } from '../../../globals'

/** Parts of a text, each with its title on the left from md up */
const Parts = ({ parts }: { parts: Part[] }) => {
  return (
    <div className="flex flex-col gap-10">
      {parts.map(({ title, paragraphs, clocks }) => (
        <section
          key={title}
          className="grid md:grid-cols-[13rem_1fr] gap-x-8 gap-y-2"
        >
          <h3 className="text-xl text-balance">{title}</h3>
          <div className="flex flex-col gap-4">
            <p>{paragraphs[0]}</p>
            {clocks && <Clocks {...clocks} />}
            {paragraphs.slice(1).map(text => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

export default Parts
