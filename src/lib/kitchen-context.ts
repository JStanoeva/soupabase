import { createContext, useContext } from 'react'

export type Plan = 'Smol Bowl' | 'Fondue Pro' | 'Galactic Cauldron'

export interface Kitchen {
  /** Opens the "create your first soup" demo modal. */
  openCreate: (plan?: Plan) => void
  /** Shows a short, polite announcement at the bottom of the screen. */
  toast: (message: string) => void
  /** Rains cheese for a moment (or just toasts, under reduced motion). */
  celebrate: (message?: string) => void
}

export const KitchenContext = createContext<Kitchen | null>(null)

export function useKitchen(): Kitchen {
  const kitchen = useContext(KitchenContext)
  if (!kitchen) throw new Error('useKitchen must be used inside <KitchenProvider>')
  return kitchen
}
