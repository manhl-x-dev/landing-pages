import { useEffect, useRef } from "react";

export function useRevealRoot<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll<HTMLElement>(".reveal");
    if (els.length === 0) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

export function useTagline(wordsCount: number) {
  const secRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const sec = secRef.current;
    if (!sec) return;
    const words = sec.querySelectorAll<HTMLElement>(".tag-word");
    if (words.length === 0) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      words.forEach((w) => w.classList.add("is-on"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.idx ?? "0");
            words.forEach((w, i) => {
              if (i <= idx) w.classList.add("is-on");
            });
          }
        }
      },
      { threshold: 0.9, rootMargin: "-40% 0px -40% 0px" },
    );
    words.forEach((w) => io.observe(w));
    return () => io.disconnect();
  }, [wordsCount]);
  return secRef;
}

/* Inline phosphor style icons (stroke based, no emoji) */
function base(path: React.ReactNode, label: string) {
  return (
    <svg
      viewBox="0 0 256 256"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label}
    >
      {path}
    </svg>
  );
}

export const I = {
  chat: (l = "whatsapp") =>
    base(
      <>
        <path d="M46 224c-4 0-7-4-6-8l9-30A104 104 0 1 1 152 152a102 102 0 0 1-56 16l-44 6a6 6 0 0 1-6 6z" />
        <path d="M92 104c2 22 20 40 44 42l12-12 20 10c-2 12-10 20-22 20-26 0-48-24-46-52 0-8 8-16 8-16l-6-12z" />
      </>,
      l,
    ),
  phone: (l = "phone") =>
    base(
      <path d="M56 40h40l16 48-24 20a104 104 0 0 0 48 48l20-24 48 16v40a16 16 0 0 1-16 16A144 144 0 0 1 40 56a16 16 0 0 1 16-16z" />,
      l,
    ),
  star: (l = "star") =>
    base(
      <path d="M128 32l34 70 76 12-55 54 13 76-68-36-68 36 13-76-55-54 76-12z" />,
      l,
    ),
  pin: (l = "location") =>
    base(
      <>
        <path d="M128 24a72 72 0 0 1 72 72c0 52-72 136-72 136S56 148 56 96a72 72 0 0 1 72-72z" />
        <circle cx="128" cy="96" r="24" />
      </>,
      l,
    ),
  check: (l = "check") =>
    base(<path d="M48 136l48 48L208 72" />, l),
  scissors: (l = "scissors") =>
    base(
      <>
        <circle cx="64" cy="64" r="24" />
        <circle cx="64" cy="192" r="24" />
        <path d="M82 76l146 120M82 180L228 60" />
      </>,
      l,
    ),
  calendar: (l = "calendar") =>
    base(
      <>
        <rect x="40" y="56" width="176" height="160" rx="16" />
        <path d="M40 104h176M96 32v32M160 32v32" />
      </>,
      l,
    ),
  sparkle: (l = "sparkle") =>
    base(
      <path d="M128 32l20 76 76 20-76 20-20 76-20-76-76-20 76-20z" />,
      l,
    ),
  shield: (l = "shield") =>
    base(
      <>
        <path d="M128 32l88 32v64c0 56-40 96-88 112-48-16-88-56-88-112V64z" />
        <path d="M96 128l24 24 40-48" />
      </>,
      l,
    ),
  moon: (l = "dark mode") =>
    base(<path d="M200 148A84 84 0 0 1 108 56a84 84 0 1 0 92 92z" />, l),
  sun: (l = "light mode") =>
    base(
      <>
        <circle cx="128" cy="128" r="36" />
        <path d="M128 32v24M128 200v24M32 128h24M200 128h24M60 60l17 17M179 179l17 17M196 60l-17 17M77 179l-17 17" />
      </>,
      l,
    ),
  globe: (l = "language") =>
    base(
      <>
        <circle cx="128" cy="128" r="88" />
        <path d="M40 128h176M128 40c32 32 48 60 48 88s-16 56-48 88c-32-32-48-60-48-88s16-56 48-88z" />
      </>,
      l,
    ),
  arrow: (l = "arrow") =>
    base(<path d="M48 128h160M144 64l64 64-64 64" />, l),
  home: (l = "shop") =>
    base(
      <path d="M40 128l88-80 88 80M72 120v96h112v-96" />,
      l,
    ),
};
