import { useEffect, useState } from 'react'
import type { Lang } from './lib/data'
import { STRINGS } from './lib/strings'
import { Footer, Header, StickyBook } from './components/Chrome'
import { Gallery } from './components/Gallery'
import { Hero } from './components/Hero'
import { LocationMap } from './components/LocationMap'
import { Reviews } from './components/Reviews'

export default function App() {
  const [lang, setLang] = useState<Lang>('ar')

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = STRINGS[lang].dir
  }, [lang])

  return (
    <div className="min-h-screen">
      <Header lang={lang} onToggle={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))} />
      <main>
        <Hero lang={lang} />
        <Gallery lang={lang} />
        <LocationMap lang={lang} />
        <Reviews lang={lang} />
      </main>
      <Footer lang={lang} onToggle={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))} />
      <StickyBook lang={lang} onToggle={() => setLang((l) => (l === 'ar' ? 'en' : 'ar'))} />
    </div>
  )
}
