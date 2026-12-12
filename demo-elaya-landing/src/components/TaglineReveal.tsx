import { useEffect, useRef, useState } from 'react'

type TaglineRevealProps = {
  lines: string[]
}

/** Mandatory tagline moment: words shift from muted to full color in reading order. */
export default function TaglineReveal({ lines }: TaglineRevealProps) {
  const ref = useRef<HTMLParagraphElement | null>(null)
  const [inview, setInview] = useState(false)
  const words = lines.join(' ').split(' ')

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setInview(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInview(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <p
      ref={ref}
      className={`tagline heading-2 mx-auto max-w-[680px]${inview ? ' is-inview' : ''}`}
      aria-label={lines.join(' ')}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true">
          <span
            className="tagline-word"
            style={{ ['--d' as string]: `${Math.min(i * 60, 1200)}ms` }}
          >
            {word}
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  )
}
