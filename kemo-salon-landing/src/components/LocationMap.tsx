import type { Lang } from '../lib/data'
import { PLACE } from '../lib/data'
import { STRINGS } from '../lib/strings'

type Props = { lang: Lang }

export function LocationMap({ lang }: Props) {
  const t = STRINGS[lang]
  return (
    <section aria-labelledby="map-title" className="bg-white py-14">
      <div className="mx-auto max-w-5xl px-5">
        <h2 id="map-title" className="text-center font-display text-3xl font-extrabold">
          {t.mapTitle}
        </h2>
        <p className="mt-2 text-center text-sm text-ink-soft">{PLACE.address}</p>
        <div className="mt-6 overflow-hidden rounded-2xl shadow-sm ring-1 ring-black/10">
          <iframe
            title={lang === 'ar' ? 'خريطة موقع صالون كيمو' : 'Kemo Salon location map'}
            src={PLACE.embedUrl}
            className="h-[380px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
