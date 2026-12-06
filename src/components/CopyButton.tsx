import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cheesyConfirmation, copyText } from '../lib/clipboard'

interface Props {
  text: string
  label?: string
  className?: string
  /** Show the confirmation as visible text beside the icon. */
  showMessage?: boolean
}

export function CopyButton({ text, label = 'Copy to clipboard', className = '', showMessage = true }: Props) {
  const [message, setMessage] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function handleCopy() {
    const ok = await copyText(text)
    setMessage(ok ? cheesyConfirmation() : 'The clipboard is lactose intolerant. Select and copy by hand.')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMessage(null), 2200)
  }

  return (
    <span className="inline-flex items-center gap-2">
      {showMessage && (
        <span role="status" aria-live="polite" className="whitespace-nowrap font-mono text-xs text-fondue">
          {message}
        </span>
      )}
      {!showMessage && (
        <span role="status" aria-live="polite" className="sr-only">
          {message}
        </span>
      )}
      <button
        type="button"
        onClick={handleCopy}
        aria-label={label}
        title={label}
        className={`inline-grid h-9 w-9 shrink-0 place-items-center rounded-md text-muted transition-colors hover:bg-surface-2 hover:text-cream ${className}`}
      >
        {message ? <Check className="h-4 w-4 text-soup" /> : <Copy className="h-4 w-4" />}
      </button>
    </span>
  )
}
