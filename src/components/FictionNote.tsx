import { Info } from 'lucide-react'
import type { ReactNode } from 'react'

/** A small, honest label marking fictional parody content. */
export function FictionNote({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`inline-flex items-start gap-2 text-sm text-muted ${className}`}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-fondue" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
