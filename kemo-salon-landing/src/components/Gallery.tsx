import type { Lang } from '../lib/data'
import { STRINGS } from '../lib/strings'
import photo0 from '../assets/photo0.jpg'
import photo1 from '../assets/photo1.jpg'
import photo2 from '../assets/photo2.jpg'
import photo3 from '../assets/photo3.jpg'

type Props = { lang: Lang }

const PHOTOS = [photo0, photo1, photo2, photo3]

export function Gallery({ lang }: Props) {
  const t = STRINGS[lang]
  return (
    <section aria-labelledby="gallery-title" className="mx-auto max-w-5xl px-5 py-14">
      <h2 id="gallery-title" className="text-center font-display text-3xl font-extrabold">
        {t.galleryTitle}
      </h2>
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PHOTOS.map((src, i) => (
          <figure
            key={src}
            className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5"
          >
            <img
              src={src}
              alt={
                lang === 'ar'
                  ? `صورة ${i + 1} من داخل صالون كيمو`
                  : `Kemo Salon photo ${i + 1}`
              }
              loading={i === 0 ? 'eager' : 'lazy'}
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-ink-faint">{t.galleryCaption}</p>
    </section>
  )
}
