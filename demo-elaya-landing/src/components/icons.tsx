type IconProps = {
  className?: string
}

function Base({
  className,
  label,
  children,
}: IconProps & { label?: string; children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 256 256"
      fill="none"
      stroke="currentColor"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className ?? 'h-6 w-6'}
      aria-hidden={label ? undefined : true}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      {children}
    </svg>
  )
}

export function TimerIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <circle cx="128" cy="140" r="84" />
      <path d="M128 100v40l28 20" />
      <path d="M96 40h64" />
      <path d="M128 40v20" />
    </Base>
  )
}

export function ChartIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M48 208V136" />
      <path d="M104 208V88" />
      <path d="M160 208v-72" />
      <path d="M216 208V64" />
      <path d="M32 208h192" />
    </Base>
  )
}

export function ReceiptIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M72 32h112v192l-16-10-16 10-16-10-16 10-16-10-16 10z" />
      <path d="M96 88h64" />
      <path d="M96 120h64" />
      <path d="M96 152h40" />
    </Base>
  )
}

export function CheckIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <circle cx="128" cy="128" r="96" />
      <path d="M88 132l28 28 52-60" />
    </Base>
  )
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M128 32l80 32v64c0 52-34 84-80 96-46-12-80-44-80-96V64z" />
      <path d="M104 128l18 18 30-36" />
    </Base>
  )
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M40 128h176" />
      <path d="M144 64l64 64-64 64" />
    </Base>
  )
}

export function MenuIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M48 80h160" />
      <path d="M48 128h160" />
      <path d="M48 176h160" />
    </Base>
  )
}

export function CloseIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M72 72l112 112" />
      <path d="M184 72L72 184" />
    </Base>
  )
}

export function StarIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M128 40l36 74 82 12-59 58 14 82-73-39-73 39 14-82-59-58 82-12z" />
    </Base>
  )
}

export function PauseIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M104 64v128" />
      <path d="M152 64v128" />
    </Base>
  )
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <rect x="48" y="64" width="160" height="144" rx="16" />
      <path d="M48 112h160" />
      <path d="M96 40v32" />
      <path d="M160 40v32" />
    </Base>
  )
}

export function CardIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <rect x="32" y="72" width="192" height="120" rx="16" />
      <path d="M32 112h192" />
      <path d="M72 152h48" />
    </Base>
  )
}

export function QuoteIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M96 160c-20 0-32-14-32-32V88h56v48H92c0 14 8 24 20 24z" />
      <path d="M192 160c-20 0-32-14-32-32V88h56v48h-28c0 14 8 24 20 24z" />
    </Base>
  )
}

export function DocIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M80 32h72l40 40v144H80z" />
      <path d="M152 32v40h40" />
      <path d="M104 136h48" />
      <path d="M104 168h48" />
    </Base>
  )
}

export function BellIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M128 32c36 0 60 28 60 64v32l16 32H52l16-32V96c0-36 24-64 60-64z" />
      <path d="M104 192a24 24 0 0048 0" />
    </Base>
  )
}

export function ChevronIcon({ className }: IconProps) {
  return (
    <Base className={className}>
      <path d="M80 112l48 48 48-48" />
    </Base>
  )
}
