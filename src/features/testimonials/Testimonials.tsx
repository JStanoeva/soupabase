import { SectionHeading } from '../../components/SectionHeading'
import { Reveal } from '../../components/Reveal'

interface Quote {
  name: string
  role: string
  quote: string
  initials: string
  tone: string
  large?: boolean
}

const QUOTES: Quote[] = [
  {
    name: 'Professor Chweese',
    role: 'Chief Chweese Scientist',
    quote: 'WE HAVE ELIMINATED THE COMPUTATIONAL BOTTLENECK OF CHWEESE!',
    initials: 'PC',
    tone: 'bg-fondue text-forest',
    large: true,
  },
  {
    name: 'Claude',
    role: 'Chief Technology Officer',
    quote: "Technically, it's just soup. Architecturally, it's surprisingly scalable.",
    initials: 'CL',
    tone: 'bg-soup text-forest',
  },
  {
    name: 'Cheeseling 2 Smol',
    role: 'Developer Advocate',
    quote: 'I ate node_modules. They were snackages.',
    initials: 'C2',
    tone: 'bg-mint text-forest',
  },
  {
    name: 'Boopinka',
    role: 'Head of Quality Boopurance',
    quote: 'Meow.',
    initials: '=^.^=',
    tone: 'bg-surface-2 text-fondue border border-line',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="section border-t border-line/60 bg-surface/30">
      <div className="container-soup">
        <SectionHeading id="testimonials-title" label="Testimonials" title="Loved by cheesemakers across the Meltiverse.">
          Fictional endorsements from residents of the Cheese Republic. No real people were asked, though Boopinka was
          consulted.
        </SectionHeading>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {QUOTES.map((q, i) => (
            <Reveal key={q.name} delay={(i % 3) * 0.05} className={`min-w-0 ${q.large ? 'md:col-span-3' : ''}`}>
              <figure className={`panel flex h-full flex-col justify-between gap-8 p-7 ${q.large ? 'sm:p-10' : ''}`}>
                <blockquote
                  className={
                    q.large
                      ? 'text-2xl font-semibold leading-snug tracking-tight text-fondue sm:text-4xl'
                      : 'text-lg leading-relaxed text-cream'
                  }
                >
                  “{q.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3">
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono text-xs font-semibold ${q.tone}`} aria-hidden="true">
                    {q.initials}
                  </span>
                  <span>
                    <span className="block font-medium">{q.name}</span>
                    <span className="block text-sm text-muted">{q.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
