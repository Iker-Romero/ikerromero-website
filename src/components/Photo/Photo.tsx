import { FULL_NAME } from 'consts'
import { getImageProps } from 'next/image'

const photo = { alt: FULL_NAME, priority: true }

/** The close-up beside the name on a phone, and the taller crop from md up */
const Photo = ({ className }: { className?: string }) => {
  const { props: closeUp } = getImageProps({
    ...photo,
    src: '/images/iker/ratio1-closeupShot-v2.webp',
    width: 800,
    height: 800,
    sizes: '88px'
  })
  const { props: tall } = getImageProps({
    ...photo,
    src: '/images/iker/ratio0.75-mediumShot-v2.webp',
    width: 1311,
    height: 1748,
    sizes: '280px'
  })

  return (
    <picture className={className}>
      <source
        media="(min-width: 768px)"
        srcSet={tall.srcSet}
        sizes={tall.sizes}
        width={tall.width}
        height={tall.height}
      />
      <img
        {...closeUp}
        alt={photo.alt}
        className="w-full h-auto rounded-2xl md:rounded-3xl"
      />
    </picture>
  )
}

export default Photo
