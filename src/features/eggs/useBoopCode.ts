import { useEffect } from 'react'

const SEQUENCE = ['b', 'o', 'o', 'p']

/** Fires the callback when the visitor types B-O-O-P outside of a text field. */
export function useBoopCode(onBoop: () => void) {
  useEffect(() => {
    let progress = 0
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const key = event.key.toLowerCase()
      if (key === SEQUENCE[progress]) {
        progress += 1
        if (progress === SEQUENCE.length) {
          progress = 0
          onBoop()
        }
      } else {
        progress = key === SEQUENCE[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBoop])
}
