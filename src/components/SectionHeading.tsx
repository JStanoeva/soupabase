import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface Props {
  label: string
  title: ReactNode
  children?: ReactNode
  align?: 'left' | 'center'
  id?: string
}

export function SectionHeading({ label, title, children, align = 'left', id }: Props) {
  const centered = align === 'center'
  return (
    <Reveal className={`mb-12 max-w-2xl sm:mb-16 ${centered ? 'mx-auto text-center' : ''}`}>
      <p className="mb-4 font-mono text-sm text-soup">{label}</p>
      <h2 id={id} className="text-[2rem] font-semibold leading-[1.08] text-cream sm:text-[2.75rem]">
        {title}
      </h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-muted">{children}</p>}
    </Reveal>
  )
}
