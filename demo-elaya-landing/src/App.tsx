import { useEffect, useRef, useState } from 'react'
import Reveal from './components/Reveal'
import TaglineReveal from './components/TaglineReveal'
import {
  ArrowRightIcon,
  BellIcon,
  CalendarIcon,
  CardIcon,
  ChartIcon,
  CheckIcon,
  ChevronIcon,
  CloseIcon,
  DocIcon,
  MenuIcon,
  PauseIcon,
  QuoteIcon,
  ReceiptIcon,
  ShieldIcon,
  StarIcon,
  TimerIcon,
} from './components/icons'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const CTA_LABEL = 'Start free trial'

const NAV_LINKS = [
  { href: '#benefits', label: 'Benefits' },
  { href: '#how', label: 'How it works' },
  { href: '#proof', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
]

function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
    >
      Skip to content
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2">
      <nav
        aria-label="Primary"
        className="motion-base flex items-center justify-between rounded-full border border-slate2 bg-coal/90 px-4 py-2 shadow-2xl shadow-black/60 backdrop-blur-md transition-opacity duration-300"
      >
        <a
          href="#top"
          aria-current="page"
          className="motion-base flex items-center gap-2 rounded-full px-2 py-1 transition-transform duration-500 hover:scale-[1.03] active:scale-[0.98]"
        >
          <TimerIcon className="h-6 w-6 text-white" />
          <span className="title-3 text-white">Flowtick</span>
        </a>
        <ul className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="motion-base body-5 text-mist transition-colors duration-300 hover:text-white active:text-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="#start"
            className="motion-base button-sm hidden rounded-full bg-white px-3 py-2 text-black transition-transform duration-500 hover:scale-[1.04] active:scale-[0.98] md:inline-block"
          >
            {CTA_LABEL}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="motion-base relative grid h-10 w-10 place-items-center rounded-full text-white transition-transform duration-500 hover:scale-[1.06] active:scale-[0.98] md:hidden"
          >
            <span
              className={`motion-base absolute transition-all duration-500 ${
                open ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'
              }`}
            >
              <MenuIcon className="h-6 w-6" />
            </span>
            <span
              className={`motion-base absolute transition-all duration-500 ${
                open ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'
              }`}
            >
              <CloseIcon className="h-6 w-6" />
            </span>
          </button>
        </div>
      </nav>
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-0 -z-10 flex min-h-screen flex-col bg-ink/95 px-8 pt-24 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                className="motion-base translate-y-6 opacity-0 transition-all duration-500"
                style={{
                  transform: 'translateY(0)',
                  opacity: 1,
                  transitionDelay: `${Math.min(i * 60, 360)}ms`,
                }}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="title-1 motion-base block rounded-2xl px-2 py-1 text-white transition-transform duration-500 active:scale-[0.98]"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li
              className="motion-base mt-4 opacity-0 transition-all duration-500"
              style={{ opacity: 1, transitionDelay: '240ms' }}
            >
              <a
                href="#start"
                onClick={() => setOpen(false)}
                className="button-md motion-base block rounded-2xl bg-white px-4 py-2 text-center text-black transition-transform duration-500 active:scale-[0.98]"
              >
                {CTA_LABEL}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

function ProofStars() {
  return (
    <span className="flex items-center gap-1" role="img" aria-label="Rated 4.7 out of 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} className="h-4 w-4 text-white" />
      ))}
    </span>
  )
}

function TimerMock() {
  const total = 24 * 60 + 13
  const [left, setLeft] = useState(total)
  const [running, setRunning] = useState(true)

  useEffect(() => {
    if (!running) return
    const id = window.setInterval(() => {
      setLeft((v) => (v > 0 ? v - 1 : total))
    }, 1000)
    return () => window.clearInterval(id)
  }, [running, total])

  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')

  return (
    <div
      role="img"
      aria-label="Flowtick timer showing a deep work session with 24 minutes remaining, plus a client invoice summary"
      className="rounded-2xl border border-slate2 bg-coal p-2 shadow-2xl shadow-black/60"
    >
      <div className="rounded-lg bg-soot p-4 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="caption-4 uppercase tracking-wide text-mist">Current session</p>
            <p className="title-2 mt-1 text-white">Logo concepts for Northwind</p>
          </div>
          <span className="caption-4 rounded-full border border-slate2 bg-ash px-3 py-2 text-white">
            Billable
          </span>
        </div>
        <p className="mt-4 text-6xl font-semibold tabular-nums text-white" aria-hidden="true">
          {mm}:{ss}
        </p>
        <p className="caption-2 mt-2 text-mist">52 minute planned session, break reminder at the end</p>
        <button
          type="button"
          onClick={() => setRunning((v) => !v)}
          aria-pressed={running}
          aria-label={running ? 'Pause session' : 'Resume session'}
          className="motion-base button-sm mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-black transition-transform duration-500 hover:scale-[1.04] active:scale-[0.98]"
        >
          {running ? (
            <PauseIcon className="h-4 w-4" />
          ) : (
            <TimerIcon className="h-4 w-4" />
          )}
          {running ? 'Pause' : 'Resume'}
        </button>
      </div>
      <div className="mt-2 rounded-lg bg-soot p-4">
        <div className="flex items-center justify-between gap-4">
          <p className="title-4 text-white">Today</p>
          <p className="caption-4 text-mist">6.4 focused hours</p>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {[
            { task: 'Homepage draft', client: 'Brightline', time: '2.1 hours' },
            { task: 'Revision round two', client: 'Paperplane', time: '1.8 hours' },
            { task: 'Invoice review', client: 'Foxglove', time: '0.6 hours' },
          ].map((row) => (
            <li
              key={row.task}
              className="flex items-center justify-between gap-4 rounded-lg border border-slate2 bg-ash px-3 py-2"
            >
              <div className="min-w-0">
                <p className="body-5 truncate text-white">{row.task}</p>
                <p className="caption-5 text-mist">{row.client}</p>
              </div>
              <p className="caption-4 shrink-0 tabular-nums text-white">{row.time}</p>
            </li>
          ))}
        </ul>
        <div className="mt-3 rounded-lg border border-dashed border-slate2 px-3 py-2">
          <p className="body-5 text-white">Up next: nothing planned</p>
          <p className="caption-2 text-mist">Name your first task to fill this list.</p>
        </div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="px-4 pb-16 pt-24 sm:pb-20 sm:pt-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="caption-4 inline-flex items-center gap-2 rounded-full border border-slate2 bg-coal px-3 py-2 text-mist">
            <span className="inline-block h-2 w-2 rounded-full bg-white" aria-hidden="true" />
            Built for independent freelancers
          </p>
          <h1
            id="hero-heading"
            className="hero-gradient heading-1 mx-auto mt-6 max-w-[680px]"
          >
            Freelancers finish client work
            <br />
            in fewer focused hours
          </h1>
          <p className="body-3 mx-auto mt-6 max-w-[680px] text-mist">
            Flowtick plans focused sessions, tracks billable time, and turns each session into
            invoice ready records for designers, writers, and developers who bill by the hour.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <a
              href="#start"
              className="button-md motion-base inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-black transition-transform duration-500 hover:scale-[1.04] active:scale-[0.98]"
            >
              {CTA_LABEL}
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <p className="caption-2 text-mist">Free 14 day trial. No card required.</p>
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
            <ProofStars />
            <p className="caption-2 text-mist">Rated 4.7 from 2,318 reviews by working freelancers</p>
          </div>
        </Reveal>
        <Reveal className="mx-auto mt-12 max-w-xl text-left">
          <TimerMock />
        </Reveal>
        <Reveal className="mx-auto mt-12 max-w-3xl">
          <p className="caption-4 text-mist">Trusted by studios and solo practices</p>
          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
            {['Northwind', 'Paperplane', 'Brightline', 'Foxglove', 'Hearthside'].map((brand) => (
              <li key={brand} className="title-4 text-mist">
                {brand}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

function ProblemSolution() {
  return (
    <section aria-labelledby="problem-heading" className="border-t border-slate2 bg-coal px-4 py-16 sm:py-20">
      <div className="mx-auto grid max-w-3xl gap-8 md:grid-cols-2">
        <Reveal>
          <p className="caption-4 text-mist">The problem</p>
          <h2 id="problem-heading" className="heading-3 mt-4 text-white">
            Client hours slip away between tabs and chats
          </h2>
          <p className="body-3 mt-4 text-mist">
            You start Monday with a clear list and end Friday unsure what to bill. Time spreads
            across messages, revisions, and vague to do lists, and the invoice becomes guesswork.
          </p>
        </Reveal>
        <Reveal>
          <p className="caption-4 text-mist">The solution</p>
          <h2 className="heading-3 mt-4 text-white">Give every task a timed session</h2>
          <p className="body-3 mt-4 text-mist">
            Flowtick attaches a focused timer to each task and client. When the session ends, the
            time is already logged, labeled, and ready to invoice. Nothing to reconstruct.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-slate2 bg-soot px-3 py-2">
            <CheckIcon className="h-4 w-4 shrink-0 text-white" />
            <span className="body-5 text-white">Friday invoices take about 40 seconds</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

const BENEFITS = [
  {
    icon: ReceiptIcon,
    title: 'Invoice in one pass',
    text: 'Turn 23 timed sessions into a client ready invoice with totals, dates, and notes already filled in. Export a PDF or CSV and send it.',
  },
  {
    icon: ChartIcon,
    title: 'See where the day went',
    text: 'A daily timeline shows 6.4 focused hours against scattered time, per client and project, so quotes reflect reality instead of memory.',
  },
  {
    icon: BellIcon,
    title: 'Protect deep work',
    text: 'Planned 52 minute sessions with a gentle break reminder keep long projects moving without burnout or open ended afternoons.',
  },
  {
    icon: CalendarIcon,
    title: 'Quote with confidence',
    text: 'Past project data shows a typical brand package took 11.5 hours, so the next quote lands close to the actual work involved.',
  },
]

function Benefits() {
  return (
    <section aria-labelledby="benefits-heading" id="benefits" className="scroll-mt-24 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <p className="caption-4 text-mist">Benefits</p>
          <h2 id="benefits-heading" className="heading-2 mt-4 text-white">
            Less admin, more billable work
          </h2>
          <p className="body-3 mt-4 text-mist">
            Everything Flowtick does points at one result: you bill more of the hours you already work.
          </p>
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {BENEFITS.map((b) => (
            <Reveal as="li" key={b.title}>
              <article className="motion-base h-full rounded-2xl border border-slate2 bg-coal p-6 transition-transform duration-500 hover:-translate-y-1 active:translate-y-px">
                <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-soot">
                  <b.icon className="h-6 w-6 text-white" />
                </span>
                <h3 className="title-1 mt-4 text-white">{b.title}</h3>
                <p className="body-6 mt-2 text-mist">{b.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

function TaglineSection() {
  return (
    <section aria-label="Core idea" className="bg-coal px-4 py-16 sm:py-24">
      <Reveal className="text-center">
        <TaglineReveal
          lines={['Your hours are the product.', 'Flowtick makes every one count.']}
        />
      </Reveal>
    </section>
  )
}

const STEPS = [
  {
    n: '1',
    title: 'Name the task and pick a client',
    text: 'Type what you are about to do, attach it to a client and project. This takes about 20 seconds and sets up clean records.',
  },
  {
    n: '2',
    title: 'Run a timed session',
    text: 'Press start and work. Flowtick counts focused minutes, notes pauses, and keeps the session attached to the right invoice line.',
  },
  {
    n: '3',
    title: 'Review and invoice',
    text: 'At week end, check the timeline, adjust one or two lines if needed, and export the invoice. Most reviews take under 5 minutes.',
  },
]

function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" id="how" className="scroll-mt-24 border-t border-slate2 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <p className="caption-4 text-mist">How it works</p>
          <h2 id="how-heading" className="heading-2 mt-4 text-white">
            Three steps from task to paid
          </h2>
        </Reveal>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map((s) => (
            <Reveal as="li" key={s.n}>
              <article className="h-full rounded-2xl border border-slate2 bg-coal p-6">
                <p className="heading-5 text-mist" aria-hidden="true">
                  {s.n}
                </p>
                <h3 className="title-2 mt-4 text-white">{s.title}</h3>
                <p className="body-6 mt-2 text-mist">{s.text}</p>
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

const TESTIMONIALS = [
  {
    quote:
      'I billed 9.3 extra hours in my first month because the timer caught work I used to forget. The invoice practically wrote itself.',
    name: 'Maya Lindqvist',
    role: 'Brand designer, Northwind Studio',
    initials: 'ML',
  },
  {
    quote:
      'Quotes stopped scaring me. I can point at the last three projects and show exactly where the 11.5 hours went.',
    name: 'Tomas Reyes',
    role: 'Copywriter, Paperplane Collective',
    initials: 'TR',
  },
  {
    quote:
      'Friday admin dropped from a full afternoon to about 40 seconds of export. That alone pays for the year.',
    name: 'Priya Nair',
    role: 'Web developer, Foxglove Studio',
    initials: 'PN',
  },
]

function SocialProof() {
  return (
    <section aria-labelledby="proof-heading" id="proof" className="scroll-mt-24 bg-coal px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <p className="caption-4 text-mist">Social proof</p>
          <h2 id="proof-heading" className="heading-2 mt-4 text-white">
            Freelancers who bill with confidence
          </h2>
          <div className="mt-4 flex items-center justify-center gap-3">
            <ProofStars />
            <p className="caption-2 text-mist">4.7 average across 2,318 verified reviews</p>
          </div>
        </Reveal>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <Reveal as="li" key={t.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-slate2 bg-soot p-6">
                <QuoteIcon className="h-6 w-6 text-mist" />
                <blockquote className="body-6 mt-4 flex-1 text-white">{t.quote}</blockquote>
                <figcaption className="mt-4 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="title-4 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ash text-white"
                  >
                    {t.initials}
                  </span>
                  <span>
                    <span className="body-5 block text-white">{t.name}</span>
                    <span className="caption-5 block text-mist">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

const FAQS = [
  {
    q: 'How long is the free trial?',
    a: '14 days with every feature unlocked. You can run sessions, invite no one, invoice real clients, and export data from day one.',
  },
  {
    q: 'Do I need a credit card to start?',
    a: 'No. The trial asks for an email address only. We ask for payment details only if you decide to stay after day 14.',
  },
  {
    q: 'What happens when the trial ends?',
    a: 'Sessions pause and invoicing locks, but your data stays readable for 60 days. Export everything free, or pick a plan to continue where you stopped.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes. Cancellation takes two clicks from settings and applies at the end of the billing period. Your records remain available to export.',
  },
  {
    q: 'Does Flowtick work offline?',
    a: 'Yes. The timer runs without a connection and syncs sessions when you are back online. Nothing is lost if the wifi drops mid session.',
  },
  {
    q: 'Which devices are supported?',
    a: 'Web, macOS, Windows, and Android share one account and stay in sync. Your timer keeps running even if you switch devices midday.',
  },
  {
    q: 'How does invoicing work?',
    a: 'Sessions group by client and project with dates, durations, and notes. Review the lines, adjust anything, then export a PDF or CSV to send.',
  },
  {
    q: 'Can I track more than one client?',
    a: 'Yes. Every plan includes unlimited clients and projects, so a roster of 3 or 30 clients fits the same simple setup.',
  },
]

function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  return (
    <section aria-labelledby="faq-heading" id="faq" className="scroll-mt-24 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <p className="caption-4 text-mist">FAQ</p>
          <h2 id="faq-heading" className="heading-2 mt-4 text-white">
            Questions freelancers ask
          </h2>
        </Reveal>
        <div className="mt-12 flex flex-col gap-2">
          {FAQS.map((item, i) => {
            const open = openIndex === i
            return (
              <Reveal key={item.q}>
                <div
                  className={`rounded-2xl border border-slate2 bg-coal px-4 py-2 transition-colors duration-300 ${
                    open ? 'bg-soot' : ''
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      className="motion-base flex w-full items-center justify-between gap-4 rounded-lg py-2 text-left transition-transform duration-500 active:scale-[0.99]"
                    >
                      <span className="title-3 text-white">{item.q}</span>
                      <span
                        className={`motion-base shrink-0 transition-transform duration-500 ${
                          open ? 'rotate-180' : 'rotate-0'
                        }`}
                      >
                        <ChevronIcon className="h-6 w-6 text-mist" />
                      </span>
                    </button>
                  </h3>
                  <div id={`faq-panel-${i}`} hidden={!open}>
                    <p className="body-6 px-0 pb-4 pt-2 text-mist">{item.a}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function RiskReversal() {
  return (
    <section aria-labelledby="risk-heading" className="border-t border-slate2 bg-coal px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mx-auto max-w-[680px] text-center">
          <p className="caption-4 text-mist">Risk reversal</p>
          <h2 id="risk-heading" className="heading-2 mt-4 text-white">
            Try it on real work, keep the records either way
          </h2>
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: TimerIcon,
              title: '14 day free trial',
              text: 'Full features from the first session. No card, no sales call.',
            },
            {
              icon: CloseIcon,
              title: 'Cancel anytime',
              text: 'Two clicks in settings. Exports stay free for 60 days after.',
            },
            {
              icon: ShieldIcon,
              title: 'Hours back promise',
              text: 'If Flowtick does not save you 3.5 hours in month one, we refund that payment.',
            },
          ].map((c) => (
            <Reveal as="li" key={c.title}>
              <article className="h-full rounded-2xl border border-slate2 bg-soot p-6 text-center">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-ash">
                  <c.icon className="h-6 w-6 text-white" />
                </span>
                <h3 className="title-2 mt-4 text-white">{c.title}</h3>
                <p className="body-6 mt-2 text-mist">{c.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

type TrialState = 'idle' | 'error' | 'loading' | 'done'

function TrialForm({ id }: { id: string }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<TrialState>('idle')
  const timer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setState('error')
      return
    }
    setState('loading')
    timer.current = window.setTimeout(() => setState('done'), 900)
  }

  if (state === 'loading') {
    return (
      <div aria-live="polite" aria-label="Creating your trial">
        <div className="skeleton h-12 w-full rounded-full bg-ash" />
        <div className="skeleton mx-auto mt-4 h-4 w-2/3 rounded-full bg-ash" />
      </div>
    )
  }

  if (state === 'done') {
    return (
      <div
        aria-live="polite"
        className="rounded-2xl border border-slate2 bg-soot p-6 text-center"
      >
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-ash">
          <CheckIcon className="h-6 w-6 text-white" />
        </span>
        <p className="title-2 mt-4 text-white">Trial reserved</p>
        <p className="body-6 mt-2 text-mist">
          Your invite is on its way to {email.trim()}. Open it to start session one.
        </p>
      </div>
    )
  }

  const inputId = `${id}-email`
  const errorId = `${id}-error`
  return (
    <form onSubmit={onSubmit} noValidate aria-label="Start free trial form">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          Email address
        </label>
        <input
          id={inputId}
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state === 'error') setState('idle')
          }}
          placeholder="you@studio.com"
          aria-invalid={state === 'error'}
          aria-describedby={state === 'error' ? errorId : undefined}
          className={`body-3 motion-base w-full min-w-0 rounded-full border bg-soot px-4 py-2 text-white placeholder:text-mist transition-colors duration-300 ${
            state === 'error' ? 'border-white' : 'border-slate2'
          }`}
        />
        <button
          type="submit"
          className="button-md motion-base inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-black transition-transform duration-500 hover:scale-[1.04] active:scale-[0.98]"
        >
          {CTA_LABEL}
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
      {state === 'error' ? (
        <p id={errorId} role="alert" className="body-5 mt-2 text-white">
          Enter a valid email address to continue.
        </p>
      ) : (
        <p className="caption-2 mt-2 text-mist">Free 14 day trial. No card required.</p>
      )}
    </form>
  )
}

function FinalCta() {
  return (
    <section aria-labelledby="start-heading" id="start" className="scroll-mt-24 px-4 py-16 sm:py-24">
      <div className="mx-auto max-w-xl text-center">
        <Reveal>
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-slate2 bg-coal">
            <TimerIcon className="h-8 w-8 text-white" />
          </span>
          <h2 id="start-heading" className="heading-2 mt-8 text-white">
            Start timing work that pays
          </h2>
          <p className="body-3 mx-auto mt-4 max-w-[680px] text-mist">
            Join 2,318 freelancers who turned scattered hours into clean invoices. Your first
            session takes about 20 seconds to set up.
          </p>
          <div className="mx-auto mt-8 max-w-xl">
            <TrialForm id="final" />
          </div>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {[
              { icon: CardIcon, label: 'No card required' },
              { icon: CloseIcon, label: 'Cancel anytime' },
              { icon: DocIcon, label: 'Free data export' },
            ].map((r) => (
              <li key={r.label} className="flex items-center gap-2">
                <r.icon className="h-4 w-4 text-mist" />
                <span className="caption-2 text-mist">{r.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

function MissingPageNote() {
  return (
    <section aria-labelledby="missing-heading" className="border-t border-slate2 px-4 py-16">
      <div className="mx-auto max-w-xl text-center">
        <Reveal>
          <p className="caption-4 text-mist">Missing pages</p>
          <h2 id="missing-heading" className="heading-5 mt-4 text-white">
            Lost track of time?
          </h2>
          <p className="body-6 mt-2 text-mist">
            This demo ships its missing page pattern inline. A wrong turn in the real product
            shows this card with a clear way home, never a dead end.
          </p>
          <a
            href="#top"
            className="button-sm motion-base mt-6 inline-block rounded-full border border-slate2 bg-coal px-3 py-2 text-white transition-transform duration-500 hover:scale-[1.04] active:scale-[0.98]"
          >
            Back to top
          </a>
        </Reveal>
      </div>
    </section>
  )
}

function PolicyModal({
  title,
  open,
  onClose,
  children,
}: {
  title: string
  open: boolean
  onClose: () => void
  children: React.ReactNode
}) {
  const closeRef = useRef<HTMLButtonElement | null>(null)
  useEffect(() => {
    if (open) closeRef.current?.focus()
  }, [open ])
  if (!open) return null
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[70] grid place-items-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[80vh] w-full max-w-xl overflow-auto rounded-2xl border border-slate2 bg-coal p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="heading-6 text-white">{title}</h2>
        <div className="body-6 mt-4 flex flex-col gap-4 text-mist">{children}</div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="button-sm motion-base mt-6 rounded-full bg-white px-3 py-2 text-black transition-transform duration-500 hover:scale-[1.04] active:scale-[0.98]"
        >
          Close
        </button>
      </div>
    </div>
  )
}

function Footer() {
  const [policy, setPolicy] = useState<'privacy' | 'terms' | null>(null)
  return (
    <footer className="border-t border-slate2 bg-coal px-4 py-12">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
        <span className="flex items-center gap-2">
          <TimerIcon className="h-6 w-6 text-white" />
          <span className="title-3 text-white">Flowtick</span>
        </span>
        <p className="caption-2 max-w-[680px] text-mist">
          A productivity timer for freelancers. Plan sessions, track billable time, and invoice
          in one pass.
        </p>
        <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="caption-2 motion-base text-mist transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => setPolicy('privacy')}
            className="caption-2 motion-base text-mist transition-colors duration-300 hover:text-white"
          >
            Privacy
          </button>
          <button
            type="button"
            onClick={() => setPolicy('terms')}
            className="caption-2 motion-base text-mist transition-colors duration-300 hover:text-white"
          >
            Terms
          </button>
          <a
            href="#top"
            className="caption-2 motion-base text-mist transition-colors duration-300 hover:text-white"
          >
            Back to top
          </a>
        </nav>
        <p className="caption-5 text-mist">
          Demo page for Flowtick, a fictional product. Trial and invoice flows are illustrative.
        </p>
      </div>
      <PolicyModal title="Privacy notice" open={policy === 'privacy'} onClose={() => setPolicy(null)}>
        <p>
          This demo collects only the email address you type into the trial form, and only in
          your own browser. Nothing leaves the page and nothing is stored on a server.
        </p>
        <p>
          The real product would store session data against your account, allow export and
          deletion at any time, and never sell personal data.
        </p>
      </PolicyModal>
      <PolicyModal title="Terms of the demo" open={policy === 'terms'} onClose={() => setPolicy(null)}>
        <p>
          Flowtick here is a fictional demonstration. Trials, invoices, and guarantees described
          on this page are illustrative and create no billing relationship.
        </p>
        <p>
          Content on this page is provided as shown for evaluation. Real terms would accompany a
          real launch.
        </p>
      </PolicyModal>
    </footer>
  )
}

export default function App() {
  return (
    <div id="top" className="min-h-screen overflow-x-clip bg-ink text-white">
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <ProblemSolution />
        <Benefits />
        <TaglineSection />
        <HowItWorks />
        <SocialProof />
        <Faq />
        <RiskReversal />
        <FinalCta />
        <MissingPageNote />
      </main>
      <Footer />
    </div>
  )
}
