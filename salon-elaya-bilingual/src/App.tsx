import { useEffect, useMemo, useState } from "react";
import { MAPS_DIRECTIONS, MAPS_EMBED, STR, TEL_LINK, WA_LINK, type Lang } from "./i18n";
import { I, useRevealRoot, useTagline } from "./lib";
import { HeroScene } from "./hero-scene";
import photo1 from "./assets/photo1.jpg";
import photo2 from "./assets/photo2.jpg";
import photo3 from "./assets/photo3.jpg";

type Theme = "dark" | "light";

function getInitialLang(): Lang {
  try {
    const v = localStorage.getItem("kemo-lang");
    if (v === "en" || v === "ar") return v;
  } catch {
    /* ignore */
  }
  return "ar";
}

function getInitialTheme(): Theme {
  try {
    const v = localStorage.getItem("kemo-theme");
    if (v === "dark" || v === "light") return v;
  } catch {
    /* ignore */
  }
  if (typeof window !== "undefined" && window.matchMedia) {
    try {
      if (window.matchMedia("(prefers-color-scheme: light)").matches) return "light";
    } catch {
      /* ignore */
    }
  }
  return "dark";
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const t = STR[lang];
  const isAR = lang === "ar";

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = isAR ? "rtl" : "ltr";
    html.classList.toggle("dark", theme === "dark");
  }, [lang, isAR, theme]);

  useEffect(() => {
    try {
      localStorage.setItem("kemo-lang", lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem("kemo-theme", theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  const rootRef = useRevealRoot<HTMLDivElement>();
  const tagWords = useMemo(() => {
    const full = `${t.tagline1} ${t.tagline2}`;
    return full.split(" ").filter(Boolean);
  }, [t]);
  const tagRef = useTagline(tagWords.length);

  const navLinks = [
    { href: "#benefits", label: t.navBenefits },
    { href: "#steps", label: t.navSteps },
    { href: "#reviews", label: t.navReviews },
    { href: "#faq", label: t.navFaq },
    { href: "#visit", label: t.navVisit },
  ];

  const benefits = [
    { icon: I.sparkle("sparkle"), title: t.b1t, desc: t.b1d },
    { icon: I.chat("whatsapp"), title: t.b2t, desc: t.b2d },
    { icon: I.home("shop"), title: t.b3t, desc: t.b3d },
    { icon: I.star("star"), title: t.b4t, desc: t.b4d },
  ];

  const steps = [
    { icon: I.chat("whatsapp"), title: t.s1t, desc: t.s1d },
    { icon: I.pin("location"), title: t.s2t, desc: t.s2d },
    { icon: I.scissors("scissors"), title: t.s3t, desc: t.s3d },
  ];

  const gallery = [
    { src: photo1, alt: t.galleryAlt1 },
    { src: photo2, alt: t.galleryAlt2 },
    { src: photo3, alt: t.galleryAlt3 },
  ];

  return (
    <div
      ref={rootRef}
      className={
        theme === "dark"
          ? "min-h-screen bg-[#000000] text-white"
          : "min-h-screen bg-[#FFFFFF] text-[#181818]"
      }
    >
      <a
        href="#content"
        className={
          theme === "dark"
            ? "sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-2 focus:z-[60] focus:rounded-lg focus:bg-white focus:text-black focus:px-3 focus:py-2 button-sm"
            : "sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-2 focus:z-[60] focus:rounded-lg focus:bg-[#181818] focus:text-white focus:px-3 focus:py-2 button-sm"
        }
      >
        {t.skip}
      </a>

      {/* Floating nav */}
      <header className="fixed top-2 sm:top-4 inset-x-0 z-50 flex justify-center px-4">
        <nav
          aria-label="primary"
          className={
            theme === "dark"
              ? "flex items-center gap-2 rounded-2xl border border-[#272727] bg-[#181818]/90 px-2 py-2 backdrop-blur-md shadow-lg max-w-full"
              : "flex items-center gap-2 rounded-2xl border border-[#EDEDED] bg-[#FFFFFF]/90 px-2 py-2 backdrop-blur-md shadow-lg max-w-full"
          }
        >
          <a
            href="#top"
            className="pressable flex items-center gap-2 rounded-lg px-3 py-2"
            aria-current="page"
          >
            <span aria-hidden="true">{I.scissors("scissors")}</span>
            <span className="title-3 whitespace-nowrap">{t.brand}</span>
          </a>
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={
                  theme === "dark"
                    ? "pressable rounded-lg px-3 py-2 title-4 text-white/80 hover:bg-[#272727] hover:text-white"
                    : "pressable rounded-lg px-3 py-2 title-4 text-[#181818]/70 hover:bg-[#F5F5F5] hover:text-[#181818]"
                }
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(isAR ? "en" : "ar")}
              className={
                theme === "dark"
                  ? "pressable flex items-center gap-2 rounded-lg border border-[#272727] px-3 py-2 button-sm"
                  : "pressable flex items-center gap-2 rounded-lg border border-[#EDEDED] px-3 py-2 button-sm"
              }
              aria-label={t.langLabel}
            >
              <span aria-hidden="true">{I.globe("language")}</span>
              {t.langToggle}
            </button>
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={
                theme === "dark"
                  ? "pressable flex items-center rounded-lg border border-[#272727] px-3 py-2"
                  : "pressable flex items-center rounded-lg border border-[#EDEDED] px-3 py-2"
              }
              aria-label={theme === "dark" ? t.themeLightLabel : t.themeDarkLabel}
            >
              <span aria-hidden="true">
                {theme === "dark" ? I.sun("light mode") : I.moon("dark mode")}
              </span>
            </button>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener"
              className="pressable hidden sm:inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 button-sm text-black dark:bg-white dark:text-black"
              style={
                theme === "dark"
                  ? undefined
                  : { backgroundColor: "#181818", color: "#FFFFFF" }
              }
            >
              <span aria-hidden="true">{I.chat("whatsapp")}</span>
              {t.navBook}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className={
                theme === "dark"
                  ? "pressable lg:hidden rounded-lg border border-[#272727] px-3 py-2 button-sm"
                  : "pressable lg:hidden rounded-lg border border-[#EDEDED] px-3 py-2 button-sm"
              }
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "close" : "menu"}
            >
              {menuOpen ? (
                <svg viewBox="0 0 256 256" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="20" strokeLinecap="round" aria-hidden="true"><path d="M48 48l160 160M208 48L48 208" /></svg>
              ) : (
                <svg viewBox="0 0 256 256" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="20" strokeLinecap="round" aria-hidden="true"><path d="M40 80h176M40 128h176M40 176h176" /></svg>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu full height panel */}
      {menuOpen && (
        <div
          className={
            theme === "dark"
              ? "fixed inset-0 z-40 bg-[#000000]/95 backdrop-blur-md lg:hidden pt-24 px-4 pb-16"
              : "fixed inset-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md lg:hidden pt-24 px-4 pb-16"
          }
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className={
                  theme === "dark"
                    ? "pressable reveal is-visible rounded-2xl border border-[#272727] bg-[#181818] px-4 py-4 title-2"
                    : "pressable reveal is-visible rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] px-4 py-4 title-2"
                }
                style={{
                  transitionDelay: `${Math.min(i * 60, 400)}ms`,
                }}
              >
                {l.label}
              </a>
            ))}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener"
              className="pressable mt-4 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-4 button-md"
              style={{
                backgroundColor: theme === "dark" ? "#FFFFFF" : "#181818",
                color: theme === "dark" ? "#000000" : "#FFFFFF",
              }}
            >
              <span aria-hidden="true">{I.chat("whatsapp")}</span>
              {t.navBook}
            </a>
          </div>
        </div>
      )}

      <main id="content" className="px-4 sm:px-6">
        {/* HERO */}
        <section id="top" className="mx-auto max-w-6xl pt-24 pb-16">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="reveal max-w-[680px]">
              <p
                className={
                  theme === "dark"
                    ? "caption-4 inline-flex items-center gap-2 rounded-full border border-[#272727] bg-[#181818] px-3 py-2 text-white/80"
                    : "caption-4 inline-flex items-center gap-2 rounded-full border border-[#EDEDED] bg-[#F5F5F5] px-3 py-2 text-[#181818]/70"
                }
              >
                <span aria-hidden="true">{I.pin("location")}</span>
                {t.heroBadge}
              </p>
              <h1 className="hero-title heading-1 mt-4">
                {t.heroTitleA}
                <br />
                {t.heroTitleB}
              </h1>
              <p
                className={
                  theme === "dark"
                    ? "body-2 mt-4 max-w-[680px] text-white/80"
                    : "body-2 mt-4 max-w-[680px] text-[#181818]/70"
                }
              >
                {t.heroSub}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-2">
                <a
                  href={WA_LINK}
                  target="_blank"
                  rel="noopener"
                  className="pressable inline-flex items-center gap-2 rounded-2xl px-3 py-2 button-md"
                  style={{
                    backgroundColor: theme === "dark" ? "#FFFFFF" : "#181818",
                    color: theme === "dark" ? "#000000" : "#FFFFFF",
                  }}
                >
                  <span aria-hidden="true">{I.chat("whatsapp")}</span>
                  {t.heroCta}
                </a>
                <a
                  href={TEL_LINK}
                  className={
                    theme === "dark"
                      ? "pressable inline-flex items-center gap-2 rounded-2xl border border-[#272727] bg-[#1F1F1F] px-3 py-2 button-md"
                      : "pressable inline-flex items-center gap-2 rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] px-3 py-2 button-md"
                  }
                >
                  <span aria-hidden="true">{I.phone("phone")}</span>
                  {t.heroCall}
                </a>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span
                  className={
                    theme === "dark"
                      ? "caption-4 inline-flex items-center gap-2 rounded-full bg-[#1F1F1F] px-3 py-2 text-white/90"
                      : "caption-4 inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-3 py-2 text-[#181818]"
                  }
                >
                  <span aria-hidden="true" className="text-amber-400">
                    {I.star("star")}
                  </span>
                  {t.heroProof}
                </span>
                <span
                  className={
                    theme === "dark" ? "caption-2 text-white/60" : "caption-2 text-[#181818]/60"
                  }
                >
                  {t.heroNote}
                </span>
              </div>
            </div>
            <div className="reveal">
              <figure
                className={
                  theme === "dark"
                    ? "overflow-hidden rounded-2xl border border-[#272727] bg-[#181818] p-2"
                    : "overflow-hidden rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] p-2"
                }
              >
                <HeroScene theme={theme} />
              </figure>
            </div>
          </div>
        </section>

        {/* PROBLEM to SOLUTION */}
        <section className="mx-auto max-w-6xl pb-16">
          <div
            className={
              theme === "dark"
                ? "reveal rounded-2xl border border-[#272727] bg-[#181818] p-8 sm:p-12"
                : "reveal rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] p-8 sm:p-12"
            }
          >
            <p className="caption-4 opacity-70">{t.problemKicker}</p>
            <h2 className="heading-3 mt-2 max-w-[680px]">{t.problemTitle}</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <p className={theme === "dark" ? "body-3 text-white/80" : "body-3 text-[#181818]/70"}>
                {t.problemP1}
              </p>
              <p className={theme === "dark" ? "body-3 text-white/80" : "body-3 text-[#181818]/70"}>
                {t.problemP2}
              </p>
            </div>
            <ul className="mt-8 grid gap-2 sm:grid-cols-2">
              {[t.problemPoint1, t.problemPoint2].map((pt) => (
                <li
                  key={pt}
                  className={
                    theme === "dark"
                      ? "flex items-center gap-2 rounded-xl bg-[#1F1F1F] px-4 py-4 body-2"
                      : "flex items-center gap-2 rounded-xl bg-[#FFFFFF] px-4 py-4 body-2"
                  }
                >
                  <span aria-hidden="true">{I.check("check")}</span>
                  {pt}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* BENEFITS */}
        <section id="benefits" className="mx-auto max-w-6xl scroll-mt-24 pb-16">
          <div className="reveal">
            <p className="caption-4 opacity-70">{t.benefitsKicker}</p>
            <h2 className="heading-3 mt-2">{t.benefitsTitle}</h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {benefits.map((b) => (
              <article
                key={b.title}
                className={
                  theme === "dark"
                    ? "reveal rounded-2xl border border-[#272727] bg-[#181818] p-8"
                    : "reveal rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] p-8"
                }
              >
                <div
                  className={
                    theme === "dark"
                      ? "inline-flex rounded-xl bg-[#272727] p-2"
                      : "inline-flex rounded-xl bg-[#EDEDED] p-2"
                  }
                  aria-hidden="true"
                >
                  {b.icon}
                </div>
                <h3 className="title-1 mt-4">{b.title}</h3>
                <p
                  className={
                    theme === "dark" ? "body-3 mt-2 text-white/75" : "body-3 mt-2 text-[#181818]/70"
                  }
                >
                  {b.desc}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* GALLERY */}
        <section className="mx-auto max-w-6xl pb-16">
          <div className="reveal">
            <p className="caption-4 opacity-70">{t.galleryKicker}</p>
            <h2 className="heading-3 mt-2">{t.galleryTitle}</h2>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {gallery.map((g) => (
              <figure
                key={g.src}
                className={
                  theme === "dark"
                    ? "reveal overflow-hidden rounded-2xl border border-[#272727] bg-[#181818] p-2"
                    : "reveal overflow-hidden rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] p-2"
                }
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className="h-64 w-full rounded-lg object-cover"
                />
              </figure>
            ))}
          </div>
        </section>

        {/* TAGLINE reveal */}
        <section
          ref={tagRef as React.RefObject<HTMLElement>}
          className="mx-auto max-w-6xl px-4 pb-16 pt-16 text-center"
          aria-label="tagline"
        >
          <p className="heading-2 mx-auto max-w-[680px]">
            {tagWords.map((w, i) => (
              <span key={`${w}-${i}`} data-idx={i} className="tag-word">
                {w}
                {i < tagWords.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </section>

        {/* HOW IT WORKS */}
        <section id="steps" className="mx-auto max-w-6xl scroll-mt-24 pb-16">
          <div className="reveal">
            <p className="caption-4 opacity-70">{t.stepsKicker}</p>
            <h2 className="heading-3 mt-2">{t.stepsTitle}</h2>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={
                  theme === "dark"
                    ? "reveal rounded-2xl border border-[#272727] bg-[#181818] p-8"
                    : "reveal rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] p-8"
                }
              >
                <div className="flex items-center justify-between">
                  <span aria-hidden="true">{s.icon}</span>
                  <span
                    className={
                      theme === "dark"
                        ? "heading-5 text-white/30"
                        : "heading-5 text-[#181818]/30"
                    }
                  >
                    {i + 1}
                  </span>
                </div>
                <h3 className="title-1 mt-4">{s.title}</h3>
                <p
                  className={
                    theme === "dark" ? "body-3 mt-2 text-white/75" : "body-3 mt-2 text-[#181818]/70"
                  }
                >
                  {s.desc}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* SOCIAL PROOF */}
        <section id="reviews" className="mx-auto max-w-6xl scroll-mt-24 pb-16">
          <div
            className={
              theme === "dark"
                ? "reveal rounded-2xl border border-[#272727] bg-[#1F1F1F] p-8 sm:p-12 text-center"
                : "reveal rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] p-8 sm:p-12 text-center"
            }
          >
            <p className="caption-4 opacity-70">{t.proofKicker}</p>
            <h2 className="heading-3 mx-auto mt-2 max-w-[680px]">{t.proofTitle}</h2>
            <p className="heading-1 mt-4" aria-label={t.heroProof}>
              {t.proofRating}
            </p>
            <p className={theme === "dark" ? "body-2 mt-2 text-white/75" : "body-2 mt-2 text-[#181818]/70"}>
              {t.proofReviews}
            </p>
            <p className={theme === "dark" ? "body-3 mx-auto mt-4 max-w-[680px] text-white/70" : "body-3 mx-auto mt-4 max-w-[680px] text-[#181818]/60"}>
              {t.proofNote}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <a
                href={MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener"
                className={
                  theme === "dark"
                    ? "pressable inline-flex items-center gap-2 rounded-2xl border border-[#272727] bg-[#181818] px-3 py-2 button-md"
                    : "pressable inline-flex items-center gap-2 rounded-2xl border border-[#EDEDED] bg-[#FFFFFF] px-3 py-2 button-md"
                }
              >
                <span aria-hidden="true">{I.pin("location")}</span>
                {t.proofMaps}
              </a>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener"
                className="pressable inline-flex items-center gap-2 rounded-2xl px-3 py-2 button-md"
                style={{
                  backgroundColor: theme === "dark" ? "#FFFFFF" : "#181818",
                  color: theme === "dark" ? "#000000" : "#FFFFFF",
                }}
              >
                <span aria-hidden="true">{I.chat("whatsapp")}</span>
                {t.proofBook}
              </a>
            </div>
          </div>
        </section>

        {/* VISIT + MAP */}
        <section id="visit" className="mx-auto max-w-6xl scroll-mt-24 pb-16">
          <div className="grid gap-4 lg:grid-cols-2">
            <div
              className={
                theme === "dark"
                  ? "reveal rounded-2xl border border-[#272727] bg-[#181818] p-8"
                  : "reveal rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] p-8"
              }
            >
              <p className="caption-4 opacity-70">{t.visitKicker}</p>
              <h2 className="heading-4 mt-2">{t.visitTitle}</h2>
              <p className={theme === "dark" ? "body-3 mt-4 text-white/80" : "body-3 mt-4 text-[#181818]/70"}>
                {t.visitAddress}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                <a
                  href={MAPS_DIRECTIONS}
                  target="_blank"
                  rel="noopener"
                  className="pressable inline-flex items-center gap-2 rounded-2xl px-3 py-2 button-md"
                  style={{
                    backgroundColor: theme === "dark" ? "#FFFFFF" : "#181818",
                    color: theme === "dark" ? "#000000" : "#FFFFFF",
                  }}
                >
                  <span aria-hidden="true">{I.arrow("arrow")}</span>
                  {t.visitDirections}
                </a>
                <a
                  href={TEL_LINK}
                  className={
                    theme === "dark"
                      ? "pressable inline-flex items-center gap-2 rounded-2xl border border-[#272727] px-3 py-2 button-md"
                      : "pressable inline-flex items-center gap-2 rounded-2xl border border-[#EDEDED] bg-[#FFFFFF] px-3 py-2 button-md"
                  }
                >
                  <span aria-hidden="true">{I.phone("phone")}</span>
                  {t.phoneDisplay}
                </a>
              </div>
            </div>
            <div
              className={
                theme === "dark"
                  ? "reveal overflow-hidden rounded-2xl border border-[#272727] bg-[#181818] p-2"
                  : "reveal overflow-hidden rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] p-2"
              }
            >
              <iframe
                title={t.visitMapTitle}
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-80 w-full rounded-lg border-0 lg:h-full lg:min-h-[320px]"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-6xl scroll-mt-24 pb-16">
          <div className="reveal">
            <p className="caption-4 opacity-70">{t.faqKicker}</p>
            <h2 className="heading-3 mt-2">{t.faqTitle}</h2>
          </div>
          <div className="mt-8 grid gap-2">
            {t.faq.map((f) => (
              <details
                key={f.q}
                className={
                  theme === "dark"
                    ? "reveal group rounded-2xl border border-[#272727] bg-[#181818] px-4 py-4"
                    : "reveal group rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] px-4 py-4"
                }
              >
                <summary className="pressable title-3 cursor-pointer list-none">
                  {f.q}
                </summary>
                <p className={theme === "dark" ? "body-3 mt-2 text-white/75" : "body-3 mt-2 text-[#181818]/70"}>
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* RISK */}
        <section className="mx-auto max-w-6xl pb-16">
          <div
            className={
              theme === "dark"
                ? "reveal flex flex-col items-start gap-4 rounded-2xl border border-[#272727] bg-[#1F1F1F] p-8 sm:p-12 md:flex-row md:items-center"
                : "reveal flex flex-col items-start gap-4 rounded-2xl border border-[#EDEDED] bg-[#FFFFFF] p-8 sm:p-12 md:flex-row md:items-center"
            }
          >
            <div
              className={
                theme === "dark" ? "rounded-2xl bg-[#272727] p-4" : "rounded-2xl bg-[#F5F5F5] p-4"
              }
              aria-hidden="true"
            >
              {I.shield("shield")}
            </div>
            <div>
              <p className="caption-4 opacity-70">{t.riskKicker}</p>
              <h2 className="heading-5 mt-2">{t.riskTitle}</h2>
              <p className={theme === "dark" ? "body-3 mt-2 text-white/75" : "body-3 mt-2 text-[#181818]/70"}>
                {t.riskDesc}
              </p>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="mx-auto max-w-6xl pb-24">
          <div
            className={
              theme === "dark"
                ? "reveal rounded-2xl border border-[#272727] bg-[#181818] p-8 sm:p-12 text-center"
                : "reveal rounded-2xl border border-[#EDEDED] bg-[#F5F5F5] p-8 sm:p-12 text-center"
            }
          >
            <h2 className="hero-title heading-2 mx-auto max-w-[680px]">
              {t.finalTitleA}
              <br />
              {t.finalTitleB}
            </h2>
            <p className={theme === "dark" ? "body-2 mx-auto mt-4 max-w-[680px] text-white/75" : "body-2 mx-auto mt-4 max-w-[680px] text-[#181818]/70"}>
              {t.finalSub}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener"
                className="pressable inline-flex items-center gap-2 rounded-2xl px-3 py-2 button-md"
                style={{
                  backgroundColor: theme === "dark" ? "#FFFFFF" : "#181818",
                  color: theme === "dark" ? "#000000" : "#FFFFFF",
                }}
              >
                <span aria-hidden="true">{I.chat("whatsapp")}</span>
                {t.finalCta}
              </a>
              <a
                href={TEL_LINK}
                className={
                  theme === "dark"
                    ? "pressable inline-flex items-center gap-2 rounded-2xl border border-[#272727] bg-[#1F1F1F] px-3 py-2 button-md"
                    : "pressable inline-flex items-center gap-2 rounded-2xl border border-[#EDEDED] bg-[#FFFFFF] px-3 py-2 button-md"
                }
              >
                <span aria-hidden="true">{I.phone("phone")}</span>
                {t.finalCall}
              </a>
            </div>
            <p className={theme === "dark" ? "caption-2 mt-4 text-white/60" : "caption-2 mt-4 text-[#181818]/60"}>
              {t.finalProof}
            </p>
          </div>
        </section>
      </main>

      <footer
        className={
          theme === "dark"
            ? "border-t border-[#272727] bg-[#000000] px-4 pb-24 pt-12 sm:px-6 lg:pb-12"
            : "border-t border-[#EDEDED] bg-[#FFFFFF] px-4 pb-24 pt-12 sm:px-6 lg:pb-12"
        }
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center gap-2">
            <span aria-hidden="true">{I.scissors("scissors")}</span>
            <p className="title-3">{t.brand}</p>
          </div>
          <p className={theme === "dark" ? "body-3 mt-2 text-white/70" : "body-3 mt-2 text-[#181818]/60"}>
            {t.footerTag}
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="title-4">{t.footerPhone}</p>
              <a href={TEL_LINK} className="pressable body-3 mt-2 inline-block underline">
                {t.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="title-4">{t.footerAddress}</p>
              <p className={theme === "dark" ? "body-3 mt-2 text-white/70" : "body-3 mt-2 text-[#181818]/60"}>
                {t.visitAddress}
              </p>
            </div>
            <div>
              <p className="title-4">{t.footerPrivacy}</p>
              <p id="privacy" className={theme === "dark" ? "caption-2 mt-2 text-white/70" : "caption-2 mt-2 text-[#181818]/60"}>
                {t.footerPrivacyText}
              </p>
              <p className="title-4 mt-4">{t.footerTerms}</p>
              <p id="terms" className={theme === "dark" ? "caption-2 mt-2 text-white/70" : "caption-2 mt-2 text-[#181818]/60"}>
                {t.footerTermsText}
              </p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <a href="#privacy" className="pressable caption-4 underline">
              {t.footerPrivacy}
            </a>
            <span aria-hidden="true">·</span>
            <a href="#terms" className="pressable caption-4 underline">
              {t.footerTerms}
            </a>
            <span aria-hidden="true">·</span>
            <span className="caption-4 opacity-70">
              © {new Date().getFullYear()} {t.footerRights}
            </span>
          </div>
        </div>
      </footer>

      {/* Sticky mobile bottom bar */}
      <div
        className={
          theme === "dark"
            ? "fixed inset-x-0 bottom-0 z-50 border-t border-[#272727] bg-[#181818]/95 px-4 py-2 backdrop-blur-md sm:hidden"
            : "fixed inset-x-0 bottom-0 z-50 border-t border-[#EDEDED] bg-[#FFFFFF]/95 px-4 py-2 backdrop-blur-md sm:hidden"
        }
      >
        <div className="grid grid-cols-2 gap-2">
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener"
            className="pressable inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2 button-sm"
            style={{
              backgroundColor: theme === "dark" ? "#FFFFFF" : "#181818",
              color: theme === "dark" ? "#000000" : "#FFFFFF",
            }}
          >
            <span aria-hidden="true">{I.chat("whatsapp")}</span>
            {t.stickyBook}
          </a>
          <a
            href={TEL_LINK}
            className={
              theme === "dark"
                ? "pressable inline-flex items-center justify-center gap-2 rounded-xl border border-[#272727] px-3 py-2 button-sm"
                : "pressable inline-flex items-center justify-center gap-2 rounded-xl border border-[#EDEDED] px-3 py-2 button-sm"
            }
          >
            <span aria-hidden="true">{I.phone("phone")}</span>
            {t.stickyCall}
          </a>
        </div>
      </div>
    </div>
  );
}
