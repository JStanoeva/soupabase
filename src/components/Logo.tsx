interface MarkProps {
  className?: string
  /** When set, the mark is announced with this label; otherwise it is decorative. */
  title?: string
  steam?: boolean
}

/**
 * The soupabase mark: a Soup Green bowl of golden fondue, struck by a
 * backend lightning bolt, with a couple of wisps of steam.
 */
export function LogoMark({ className, title, steam = true }: MarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      {steam && (
        <g stroke="#82E8B6" strokeWidth="1.5" strokeLinecap="round" opacity="0.75">
          <path d="M8.5 10.5c-1.3-1.5 1.3-2.7 0-4.4" />
          <path d="M23.5 10.5c-1.3-1.5 1.3-2.7 0-4.4" />
        </g>
      )}
      <path d="M3.5 14.5h25a12.5 11.5 0 0 1-25 0Z" fill="#3ECF8E" />
      <path d="M6.2 18.4a10 9 0 0 0 4.6 5.4" stroke="#82E8B6" strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
      <rect x="11" y="25.4" width="10" height="2.6" rx="1.3" fill="#24A36B" />
      <ellipse cx="16" cy="14.5" rx="12.5" ry="3.1" fill="#F5C451" />
      <path
        d="M18.6 2.6 10.9 14.9h5.2l-2 8.6 8.1-12.6h-5.3z"
        fill="#F5C451"
        stroke="#0D1512"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Horizontal wordmark: mark + lowercase name. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className="h-7 w-7 shrink-0" />
      <span className="text-[1.2rem] font-semibold tracking-tight text-cream">soupabase</span>
    </span>
  )
}
