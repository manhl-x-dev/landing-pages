import type { Lang } from '../lib/data'
import { PLACE } from '../lib/data'
import { WA_LINKS } from '../lib/data'
import { STRINGS } from '../lib/strings'

type Props = { lang: Lang; onToggle: () => void }

export function Header({ lang, onToggle }: Props) {
  const t = STRINGS[lang]
  return (
    <div className="absolute inset-x-0 top-0 z-10">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <span className="font-display text-lg font-extrabold text-white">
          {lang === 'ar' ? 'صالون كيمو' : 'Kemo Salon'}
        </span>
        <button
          type="button"
          onClick={onToggle}
          aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          className="min-h-[40px] rounded-full border border-white/40 px-4 py-1.5 text-sm font-bold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {t.toggleLabel}
        </button>
      </div>
    </div>
  )
}

export function StickyBook({ lang }: Props) {
  const t = STRINGS[lang]
  return (
    <a
      href={WA_LINKS[lang]}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 z-20 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-base font-bold text-white shadow-xl transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25d366] start-5 sm:start-auto sm:end-5"
      aria-label={t.stickyWhatsapp}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4zm-3.2 3.9c-.2 0-.5 0-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 3 4.7 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-2-.9c-.3-.1-.5-.2-.7.1l-.9 1.1c-.2.2-.3.2-.6.1a7.6 7.6 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5L7.6 7c-.2-.4-.4-.5-.8-.5z" />
      </svg>
      {t.stickyWhatsapp}
    </a>
  )
}

export function Footer({ lang }: Props) {
  const t = STRINGS[lang]
  return (
    <footer className="bg-ink pb-24 pt-10 text-center text-white/70 sm:pb-10">
      <p className="font-display text-xl font-bold text-white">
        {lang === 'ar' ? 'صالون كيمو' : 'Kemo Salon'}
      </p>
      <p className="mt-1 text-sm" dir="ltr">
        {PLACE.phoneDisplay}
      </p>
      <p className="mx-auto mt-1 max-w-xl px-5 text-sm">{PLACE.address}</p>
      <p className="mx-auto mt-4 max-w-xl px-5 text-xs text-white/50">{t.footerCredit}</p>
      <p className="mt-1 text-xs text-white/50">{t.footerReviews}</p>
    </footer>
  )
}
