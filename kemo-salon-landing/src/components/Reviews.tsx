import type { Lang } from '../lib/data'
import { PLACE, REVIEWS } from '../lib/data'
import { STRINGS } from '../lib/strings'

type Props = { lang: Lang }

export function Reviews({ lang }: Props) {
  const t = STRINGS[lang]
  return (
    <section aria-labelledby="reviews-title" className="mx-auto max-w-5xl px-5 py-14">
      <div className="text-center">
        <h2 id="reviews-title" className="font-display text-3xl font-extrabold">
          {t.reviewsTitle}
        </h2>
        <p className="mt-2 text-sm text-ink-soft">
          <span className="font-bold text-ink">{PLACE.rating}</span> ·{' '}
          {t.reviewsCountLabel(PLACE.reviewCount)} · {t.footerReviews}
        </p>
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {REVIEWS.map((r) => (
          <li
            key={r.contribUrl}
            className="flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 font-display text-lg font-bold text-gold-dark"
                aria-hidden="true"
              >
                {r.author.charAt(0)}
              </span>
              <div className="min-w-0">
                <a
                  href={r.contribUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block truncate font-semibold text-ink underline-offset-2 hover:underline"
                >
                  {r.author}
                </a>
                <p className="text-xs text-ink-faint">
                  <time dateTime={r.date}>{r.date}</time> · {t.viaGoogleMaps}
                </p>
              </div>
            </div>
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-soft">
              <p className="break-words">{r.text}</p>
            </blockquote>
          </li>
        ))}
      </ul>
    </section>
  )
}
