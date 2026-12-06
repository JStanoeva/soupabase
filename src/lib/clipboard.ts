const CHEESY_CONFIRMATIONS = [
  'Freshly copied!',
  'Copied to the cheeseboard!',
  'Melted into your clipboard.',
  'Grated and copied.',
  'Ladled into your clipboard!',
  'Aged to perfection. Copied.',
]

export function cheesyConfirmation(): string {
  return CHEESY_CONFIRMATIONS[Math.floor(Math.random() * CHEESY_CONFIRMATIONS.length)]
}

/** Copies text, falling back to a hidden textarea where the Clipboard API is refused. */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      area.remove()
      return ok
    } catch {
      return false
    }
  }
}
