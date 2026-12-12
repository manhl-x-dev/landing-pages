import { useEffect, useRef, useState } from 'react'

type RevealProps = {
  children: React.ReactNode
  className?: string
  as?: 'div' | 'section' | 'article' | 'li'
}

/** Scroll reveal via IntersectionObserver: rise 32px and fade in once. */
export default function Reveal({ children, className, as }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const Tag = (as ?? 'div') as 'div'
  return (
    <Tag ref={ref} className={`${className ?? ''} reveal${visible ? ' is-visible' : ''}`.trim()}>
      {children}
    </Tag>
  )
}
