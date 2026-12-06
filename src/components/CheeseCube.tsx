/** A small isometric cheese cube, used across illustrations and celebrations. */
export function CheeseCube({ className, holes = true }: { className?: string; holes?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <path d="M20 4 36 12.5 20 21 4 12.5Z" fill="#FFD978" />
      <path d="M4 12.5 20 21v15L4 27.5Z" fill="#F5C451" />
      <path d="M36 12.5 20 21v15l16-8.5Z" fill="#D19B2C" />
      {holes && (
        <g fill="#B9821F" opacity="0.8">
          <ellipse cx="11" cy="21" rx="2.2" ry="2.6" />
          <ellipse cx="14.5" cy="28.5" rx="1.4" ry="1.7" />
          <ellipse cx="28" cy="24" rx="2" ry="2.4" fill="#A8741A" />
          <ellipse cx="21" cy="11.5" rx="2.6" ry="1.4" fill="#E9B64A" />
        </g>
      )}
    </svg>
  )
}
