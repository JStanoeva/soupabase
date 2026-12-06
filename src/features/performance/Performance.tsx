import { SectionHeading } from '../../components/SectionHeading'
import { Reveal } from '../../components/Reveal'
import { FictionNote } from '../../components/FictionNote'
import { CopyButton } from '../../components/CopyButton'

const METRICS = [
  { value: '0 ms*', label: 'Time to melt' },
  { value: '100%', label: 'Open soup' },
  { value: '0', label: 'Trainable parameters in Chwiii 1.0' },
  { value: '∞', label: 'Theoretical chweese capacity' },
]

const CONVENTIONAL = [
  { k: 'parameters', v: '1.8 trillion' },
  { k: 'training run', v: '94 days' },
  { k: 'GPUs', v: '25,000' },
  { k: 'cheese', v: 'none detected' },
]

const CHWIII = 'const chwiii = "🧀";'

export function Performance() {
  return (
    <section id="performance" aria-labelledby="performance-title" className="section border-t border-line/60">
      <div className="container-soup">
        <SectionHeading id="performance-title" label="Performance" title="Built for speed. Optimized for meltitude." />

        <Reveal>
          <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
            {METRICS.map((m, i) => (
              <div
                key={m.label}
                className={`flex flex-col px-2 py-8 sm:px-6 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
              >
                <dt className="order-2 mt-2 text-sm text-muted">{m.label}</dt>
                <dd className="text-[2.5rem] font-semibold leading-none tracking-tight text-cream sm:text-6xl">
                  {m.value.endsWith('*') ? (
                    <>
                      {m.value.slice(0, -1)}
                      <span className="text-fondue">*</span>
                    </>
                  ) : (
                    m.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <FictionNote className="mt-4">
            *All metrics are fictional and measured with a spoon. Soupabase is a parody; please benchmark real software with
            real tools.
          </FictionNote>
        </Reveal>

        <Reveal className="mt-20 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="panel p-6 sm:p-8">
            <p className="text-sm text-muted">Conventional AI architecture</p>
            <div className="mt-6 space-y-1.5" aria-hidden="true">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="flex h-6 items-center rounded border border-line bg-surface-2 px-2 font-mono text-[11px] text-muted">
                  transformer block {96 - i}
                </div>
              ))}
              <div className="py-1 text-center font-mono text-xs text-muted">⋮ 90 more layers</div>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-y-2 font-mono text-sm">
              {CONVENTIONAL.map((row) => (
                <div key={row.k} className="contents">
                  <dt className="text-muted">{row.k}</dt>
                  <dd className="text-right">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="grid place-items-center py-2 font-mono text-sm text-muted lg:px-2">vs</div>

          <div className="relative overflow-hidden rounded-xl border border-fondue/50 bg-surface p-6 sm:p-8">
            <p className="text-sm text-fondue">The revolutionary Literal Mozzarella Model</p>
            <div className="mt-6 flex items-center justify-between gap-2 rounded-lg border border-line bg-forest py-2 pl-5 pr-2">
              <code className="overflow-x-auto whitespace-nowrap py-3 font-mono text-lg sm:text-xl">
                <span className="tok-kw">const</span> chwiii <span className="tok-punc">=</span> <span className="tok-str">"🧀"</span>
                <span className="tok-punc">;</span>
              </code>
              <CopyButton text={CHWIII} label="Copy the Literal Mozzarella Model" showMessage={false} />
            </div>
            <p className="mt-8 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              One line.
              <br />
              Zero training.
              <br />
              <span className="text-fondue">Maximum chweese.</span>
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-y-2 font-mono text-sm">
              <dt className="text-muted">parameters</dt>
              <dd className="text-right">0</dd>
              <dt className="text-muted">training run</dt>
              <dd className="text-right">0 ms</dd>
              <dt className="text-muted">cheese</dt>
              <dd className="text-right text-fondue">yes</dd>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
