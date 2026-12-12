import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  Bot,
  Box,
  ChevronDown,
  Code2,
  MessageCircle,
  MonitorSmartphone,
  Moon,
  Music,
  Palette,
  Pause,
  Play,
  Search,
  SkipBack,
  SkipForward,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import { CONTACT_LINK, STRINGS, WHATSAPP_LINK, type Lang } from './lib/i18n';

const ICONS: Record<string, typeof Palette> = {
  Palette,
  Zap,
  Code2,
  Box,
  MonitorSmartphone,
  Search,
};

function getLang(): Lang {
  try {
    const v = localStorage.getItem('portfolio-lang');
    return v === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}

function getTheme(): 'dark' | 'light' {
  try {
    return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

const WINDOWS = Array.from({ length: 48 }, (_, i) => i);
const STARS = Array.from({ length: 40 }, (_, i) => i);
const BARS = Array.from({ length: 14 }, (_, i) => i);

function Scene() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* flipped decorative layer in RTL */}
      <div className="absolute inset-0 rtl:scale-x-[-1]">
        {/* twilight sky */}
        <div className="absolute inset-0 bg-[radial-gradient(1200px_500px_at_70%_20%,rgba(56,189,248,0.25),transparent),linear-gradient(180deg,#0b1026_0%,#131c33_40%,#1a2340_60%,#0b0e14_100%)]" />
        {/* stars */}
        {STARS.map((i) => (
          <span
            key={i}
            className="city-window absolute rounded-full bg-white"
            style={{
              width: 2,
              height: 2,
              top: `${(i * 37) % 45}%`,
              left: `${(i * 53) % 100}%`,
              animationDelay: `${(i % 7) * 0.6}s`,
            }}
          />
        ))}
        {/* moon glow */}
        <div className="absolute top-[10%] end-[18%] h-24 w-24 rounded-full bg-cyan-200/30 blur-2xl" />
        {/* cyan holographic monument */}
        <div className="absolute bottom-[22%] start-[58%] flex flex-col items-center">
          <div className="h-36 w-10 bg-gradient-to-t from-cyan-400/10 via-cyan-300/60 to-cyan-100/90 blur-[1px] [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
          <div className="h-6 w-40 rounded-full bg-cyan-400/40 blur-xl" />
        </div>
        {/* city buildings */}
        <div className="absolute bottom-0 inset-x-0 flex items-end justify-center gap-2 px-6 opacity-90">
          {[38, 52, 44, 62, 50, 70, 46, 58, 40, 54].map((h, bi) => (
            <div
              key={bi}
              className="relative w-16 sm:w-24 rounded-t-md bg-gradient-to-t from-[#0a0d15] to-[#1b2742] border border-white/10"
              style={{ height: `${h * 3}px` }}
            >
              <div className="grid grid-cols-3 gap-1 p-2">
                {WINDOWS.slice(0, 12).map((w) => (
                  <span
                    key={w}
                    className="city-window h-1.5 rounded-[2px] bg-amber-400/80"
                    style={{
                      opacity: (bi + w) % 3 === 0 ? 0.9 : 0.25,
                      animationDelay: `${((bi * 3 + w) % 9) * 0.5}s`,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* rooftop greenery silhouette */}
        <div className="absolute bottom-0 start-0 end-0 h-16 bg-gradient-to-t from-emerald-950/60 to-transparent" />
        {/* fog */}
        <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#0B0E14] via-transparent to-transparent" />
      </div>
      {/* scrim: dark on start side for text legibility, mirrored in RTL */}
      <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[#0B0E14] via-[#0B0E14]/85 to-transparent" />
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getLang);
  const [theme, setTheme] = useState<'dark' | 'light'>(getTheme);
  const [active, setActive] = useState('home');
  const [playing, setPlaying] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const t = STRINGS[lang];
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const dark = theme === 'dark';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem('portfolio-lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang, dir]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme, dark]);

  useEffect(() => {
    const onScroll = () => {
      const ids = ['home', 'about', 'skills', 'projects', 'journey', 'contact'];
      let current = 'home';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onMouse = useCallback((e: React.MouseEvent) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    setTilt({ x: (e.clientX - cx) / cx, y: (e.clientY - cy) / cy });
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div
      className={
        dark
          ? 'min-h-screen bg-[#0B0E14] text-gray-100'
          : 'min-h-screen bg-slate-100 text-slate-900'
      }
      onMouseMove={onMouse}
    >
      {/* Header */}
      <header className="fixed top-0 inset-x-0 z-50 max-w-[100vw]">
        <nav className="mx-auto mt-3 max-w-[calc(100vw-2rem)] lg:max-w-7xl flex items-center justify-between gap-2 rounded-2xl glass px-4 py-2.5 shadow-2xl">
          <a href="#home" className="flex items-center gap-2 min-w-0">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 font-extrabold text-[#0B0E14]">
              {lang === 'ar' ? 'آ' : 'A'}
            </span>
            <span className="font-bold truncate">{t.name}</span>
          </a>

          <div className="hidden md:flex items-center gap-5">
            {t.nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`relative text-sm transition-colors hover:text-amber-400 ${
                  active === n.id ? 'text-amber-400' : dark ? 'text-gray-300' : 'text-slate-600'
                }`}
              >
                {n.label}
                {active === n.id && (
                  <span className="absolute -bottom-1.5 start-0 end-0 h-0.5 rounded-full bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.9)]" />
                )}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* lang pill */}
            <div className="flex items-center rounded-full border border-white/15 p-1 text-xs font-bold">
              <button
                onClick={() => setLang('ar')}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  lang === 'ar' ? 'bg-amber-500 text-[#0B0E14]' : 'text-gray-300 hover:text-white'
                }`}
              >
                AR
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  lang === 'en' ? 'bg-amber-500 text-[#0B0E14]' : 'text-gray-300 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
            <button
              onClick={() => setTheme(dark ? 'light' : 'dark')}
              aria-label="theme"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 hover:border-amber-400/60 transition-colors"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href={CONTACT_LINK}
              className="hidden sm:inline-flex items-center rounded-full border border-amber-500/60 px-4 py-2 text-sm font-semibold text-amber-400 hover:bg-amber-500 hover:text-[#0B0E14] transition-colors"
            >
              {t.headerCta}
            </a>
          </div>
        </nav>
      </header>

      {/* Scroll-spy rail */}
      <aside className="fixed z-40 start-4 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3">
        {t.nav.map((n, i) => (
          <a key={n.id} href={`#${n.id}`} className="group flex items-center gap-2">
            <span
              className={`text-[10px] font-mono ${active === n.id ? 'text-amber-400' : 'text-gray-500'}`}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <span
              className={`h-2 w-2 rounded-full transition-all ${
                active === n.id
                  ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,1)] scale-125'
                  : 'bg-white/20 group-hover:bg-white/50'
              }`}
            />
          </a>
        ))}
        <div className="mt-6 flex flex-col items-center gap-2 text-[10px] text-gray-400">
          <span className="[writing-mode:vertical-rl]">{t.scrollHint}</span>
          <ChevronDown size={14} className="animate-bounce text-amber-400" />
        </div>
      </aside>

      {/* FABs */}
      <div className="fixed z-40 end-4 bottom-6 flex flex-col gap-3">
        <a
          href={CONTACT_LINK}
          aria-label={t.aiChat}
          className="grid h-11 w-11 place-items-center rounded-full glass hover:border-amber-400/70 hover:-translate-y-0.5 transition-all"
        >
          <Bot size={18} className="text-cyan-300" />
        </a>
        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          aria-label={t.whatsapp}
          className="grid h-11 w-11 place-items-center rounded-full glass hover:-translate-y-0.5 transition-all ring-2 ring-emerald-400/50 shadow-[0_0_18px_rgba(52,211,153,0.45)]"
        >
          <MessageCircle size={18} className="text-emerald-300" />
        </a>
        <button
          onClick={scrollTop}
          aria-label={t.scrollTop}
          className="grid h-11 w-11 place-items-center rounded-full bg-amber-500 text-[#0B0E14] hover:-translate-y-0.5 transition-all shadow-[0_0_20px_rgba(245,158,11,0.5)]"
        >
          <ArrowUp size={18} />
        </button>
      </div>

      <main>
        {/* HERO */}
        <section id="home" className="relative min-h-screen overflow-hidden pt-28 pb-10">
          <Scene />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 grid lg:grid-cols-[40%_1fr] gap-10 items-start">
            {/* Hero column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-start"
            >
              <p className="text-amber-400 font-semibold tracking-wide flex items-center gap-2">
                <Sparkles size={16} />
                {t.eyebrow} <span className="text-white font-bold">{t.name}</span>
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl xl:text-6xl font-extrabold leading-tight rtl:leading-snug">
                {t.headlineA}{' '}
                <span className="text-amber-500 text-glow-amber">{t.headlineAccent}</span>{' '}
                {t.headlineB}
              </h1>
              <p className="mt-4 text-[#9CA3AF] leading-relaxed max-w-md">{t.bio}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 font-bold text-[#0B0E14] shadow-[0_0_28px_rgba(245,158,11,0.45)] hover:bg-amber-400 transition-colors"
                >
                  {t.primaryCta}
                  <ChevronDown size={16} className="rtl:rotate-180 -rotate-90" />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-semibold backdrop-blur-md hover:border-white/40 transition-colors"
                >
                  {t.secondaryCta}
                </a>
              </div>

              <div className="mt-8">
                <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">{t.techLabel}</p>
                <div className="flex flex-wrap gap-2.5">
                  {t.tech.map((s) => (
                    <span
                      key={s}
                      title={s}
                      className="grid h-10 w-10 place-items-center rounded-full glass text-[11px] font-bold hover:border-amber-400/60 hover:shadow-[0_0_14px_rgba(245,158,11,0.4)] transition-all"
                    >
                      {s.slice(0, 2).toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Spatial cards */}
            <div
              className="grid grid-cols-2 gap-3 sm:gap-4 [perspective:1200px]"
              id="about"
            >
              {t.cards.map((c, i) => {
                const Icon = ICONS[c.icon] ?? Sparkles;
                const rtl = dir === 'rtl';
                const ry = rtl ? (i % 2 === 0 ? -10 : 10) : i % 2 === 0 ? 10 : -10;
                return (
                  <motion.div
                    key={c.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="animate-floaty"
                    style={{ animationDelay: `${i * 0.7}s` }}
                  >
                    <div
                      className="glass rounded-2xl p-4 shadow-2xl hover:-translate-y-1.5 hover:border-amber-400/50 hover:shadow-[0_0_28px_rgba(245,158,11,0.3)] transition-all"
                      style={{
                        transform: `rotateY(${ry}deg) translate3d(${tilt.x * 8}px, ${tilt.y * 8}px, 0)`,
                      }}
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-500/15 border border-amber-400/30 shadow-[0_0_16px_rgba(245,158,11,0.35)]">
                        <Icon size={18} className="text-amber-400" />
                      </span>
                      <h3 className="mt-3 font-bold text-sm sm:text-base">{c.title}</h3>
                      <p className="mt-1 text-xs text-gray-400 line-clamp-2">{c.subtitle}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Bottom widgets */}
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 mt-10 grid lg:grid-cols-[1fr_300px] gap-4 items-stretch">
            {/* Journey */}
            <div id="journey" className="glass rounded-2xl p-4 sm:p-5 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-sm sm:text-base">{t.journeyTitle}</h2>
                <span className="text-[11px] text-gray-400">2021 → Future</span>
              </div>
              <div className="relative overflow-x-auto pb-2">
                <div className="absolute top-5 start-4 end-4 h-0.5 bg-gradient-to-r rtl:bg-gradient-to-l from-amber-500 via-cyan-400/60 to-white/10 rounded-full" />
                <div className="relative flex gap-6 min-w-[560px]">
                  {t.milestones.map((m, i) => {
                    const last = i === t.milestones.length - 1;
                    return (
                      <div key={i} className="flex-1 min-w-[110px] text-start">
                        <span
                          className={`relative z-10 grid h-10 w-10 place-items-center rounded-full border text-xs font-bold ${
                            last
                              ? 'bg-amber-500 text-[#0B0E14] border-amber-300 animate-pulse-dot'
                              : 'bg-[#0F141E] border-white/15 text-amber-300'
                          }`}
                        >
                          {last ? '✦' : m.year.slice(2)}
                        </span>
                        <p className="mt-2 text-xs font-bold leading-snug">{m.title}</p>
                        <p className="text-[11px] text-gray-400">{m.year}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Music */}
            <div className="glass rounded-2xl p-4 shadow-2xl flex items-center gap-3">
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan-500/40 via-[#1a2340] to-amber-500/40 border border-white/15">
                <Music size={20} className="text-cyan-200" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] uppercase tracking-widest text-gray-400">{t.musicTitle}</p>
                <p className="text-sm font-bold truncate">{t.musicTrack}</p>
                <div className="mt-2 flex items-end gap-1 h-5" aria-hidden="true">
                  {BARS.map((b) => (
                    <span
                      key={b}
                      className="w-1 rounded-full bg-gradient-to-t from-amber-500 to-cyan-300 origin-bottom"
                      style={{
                        height: '100%',
                        animation: `wave-bar 1.1s ease-in-out ${b * 0.09}s infinite`,
                        animationPlayState: playing ? 'running' : 'paused',
                        transform: playing ? undefined : 'scaleY(0.3)',
                      }}
                    />
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => setPlaying((p) => !p)}
                  aria-label="play"
                  className="grid h-9 w-9 place-items-center rounded-full bg-amber-500 text-[#0B0E14]"
                >
                  {playing ? <Pause size={15} /> : <Play size={15} className="ms-0.5" />}
                </button>
                <div className="flex gap-1.5">
                  <button aria-label="prev" className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-gray-300">
                    <SkipBack size={12} className="rtl:rotate-180" />
                  </button>
                  <button aria-label="next" className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-gray-300">
                    <SkipForward size={12} className="rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 py-16">
          <h2 className="text-2xl font-extrabold">{t.techLabel}</h2>
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {t.tech.map((s) => (
              <div key={s} className="glass rounded-2xl p-5 text-center hover:border-amber-400/50 transition-colors">
                <p className="font-bold">{s}</p>
                <p className="mt-1 text-[11px] text-gray-400">★★★★★</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 pb-16">
          <h2 className="text-2xl font-extrabold">{t.secondaryCta}</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.cards.slice(0, 3).map((c) => {
              const Icon = ICONS[c.icon] ?? Sparkles;
              return (
                <div key={c.title} className="glass rounded-2xl overflow-hidden group">
                  <div className="h-32 bg-[linear-gradient(135deg,#1b2742,#0b0e14_60%),radial-gradient(300px_120px_at_70%_20%,rgba(245,158,11,0.35),transparent)] flex items-center justify-center">
                    <Icon className="text-amber-400 group-hover:scale-110 transition-transform" size={30} />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold">{c.title}</h3>
                    <p className="text-sm text-gray-400 mt-1">{c.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 pb-24">
          <div className="glass rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(600px_200px_at_50%_0%,rgba(245,158,11,0.2),transparent)]" />
            <h2 className="relative text-2xl sm:text-3xl font-extrabold">{t.contactTitle}</h2>
            <p className="relative mt-2 text-gray-400">{t.contactText}</p>
            <div className="relative mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-bold text-[#0B0E14]"
              >
                <MessageCircle size={16} />
                {t.whatsapp}
              </a>
              <a
                href="#home"
                className="inline-flex items-center gap-2 rounded-full border border-amber-500/60 px-6 py-3 font-bold text-amber-400"
              >
                <Bot size={16} />
                {t.aiChat}
              </a>
            </div>
          </div>
          <p className="mt-8 text-center text-xs text-gray-500">© 2024 {t.name} — Spatial UI demo with test data</p>
        </section>
      </main>
    </div>
  );
}
