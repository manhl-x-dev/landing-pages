import type { Lang } from '../lib/data'
import { PLACE, WA_LINKS } from '../lib/data'
import { STRINGS } from '../lib/strings'
import heroImg from '../assets/photo0.jpg'

type Props = { lang: Lang }

function Stars() {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label="4.7 out of 5 stars" role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={`h-5 w-5 ${i < 4 ? 'fill-gold' : 'fill-gold/40'}`}
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L10 14.9l-5.3 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  )
}

export function Hero({ lang }: Props) {
  const t = STRINGS[lang]
  return (
    <header className="relative overflow-hidden bg-ink text-white">
      <img
        src={heroImg}
        alt={lang === 'ar' ? 'واجهة صالون كيمو' : 'Kemo Salon storefront'}
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 pb-14 pt-20 text-center sm:pt-24">
        <p className="rounded-full border border-gold/60 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
          {t.category}
        </p>
        <h1 className="mt-4 font-display text-5xl font-extrabold leading-tight sm:text-6xl">
          {lang === 'ar' ? 'صالون كيمو' : 'Kemo Salon'}
        </h1>
        <p className="mt-2 text-lg text-white/85">{t.heroTagline}</p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <Stars />
          <span className="text-lg font-bold text-gold-light">{PLACE.rating}</span>
          <span className="text-sm text-white/75">· {t.reviewsCountLabel(PLACE.reviewCount)}</span>
        </div>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">{PLACE.address}</p>
        <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href={WA_LINKS[lang]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25d366] px-7 py-3 text-base font-bold text-white shadow-lg transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4zm-3.2 3.9c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-2-.9c-.3-.1-.5-.2-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a7.6 7.6 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5L7.6 7c-.2-.4-.4-.5-.8-.5z" />
            </svg>
            {t.whatsapp}
          </a>
          <a
            href={PLACE.phoneHref}
            className="inline-flex min-h-[48px] items-center rounded-full border border-white/40 px-7 py-3 text-base font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.call} · <span dir="ltr">{PLACE.phoneDisplay}</span>
          </a>
          <a
            href={PLACE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center rounded-full border border-white/40 px-7 py-3 text-base font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.directions}
          </a>
        </div>
      </div>
    </header>
  )
}
