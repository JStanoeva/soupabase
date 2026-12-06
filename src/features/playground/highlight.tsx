import type { ReactNode } from 'react'

const RULES: [RegExp, string][] = [
  [/^\/\/[^\n]*/, 'tok-com'],
  [/^(['"`])(?:\\.|(?!\1)[^\\])*\1/, 'tok-str'],
  [/^\b(?:import|from|const|let|await|async|return|new|export|default|function|true|false|null|if|else)\b/, 'tok-kw'],
  [/^\b[A-Z][A-Z0-9_]{2,}\b/, 'tok-const'],
  [/^\b\d+(?:\.\d+)?\b/, 'tok-num'],
  [/^[A-Za-z_$][\w$]*(?=\s*\()/, 'tok-fn'],
  [/^=>|^[{}()[\];,.:=]/, 'tok-punc'],
]

/** A tiny, dependency-free TypeScript highlighter, just enough for the recipes. */
export function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = []
  let rest = code
  let key = 0
  let plain = ''
  const flush = () => {
    if (plain) {
      out.push(plain)
      plain = ''
    }
  }
  while (rest.length) {
    let matched = false
    for (const [re, cls] of RULES) {
      const m = rest.match(re)
      if (m) {
        flush()
        out.push(
          <span key={key++} className={cls}>
            {m[0]}
          </span>,
        )
        rest = rest.slice(m[0].length)
        matched = true
        break
      }
    }
    if (!matched) {
      const word = rest.match(/^[A-Za-z_$][\w$]*/)
      const chunk = word ? word[0] : rest[0]
      plain += chunk
      rest = rest.slice(chunk.length)
    }
  }
  flush()
  return out
}
