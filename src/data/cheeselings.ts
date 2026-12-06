export type CheeseType = 'Mozzarella' | 'Gouda' | 'Brie' | 'Cheddar' | 'Swiss' | 'Parmesan' | 'Camembert'

export interface Cheeseling {
  id: number
  name: string
  cheese_type: CheeseType
  smooches: number
  meltitude: number
  created_at: string
}

export const CHEESE_TYPES: CheeseType[] = ['Mozzarella', 'Gouda', 'Brie', 'Cheddar', 'Swiss', 'Parmesan', 'Camembert']

export const INITIAL_CHEESELINGS: Cheeseling[] = [
  { id: 1, name: 'Boopity', cheese_type: 'Mozzarella', smooches: 128, meltitude: 100, created_at: '2025-11-15 09:12' },
  { id: 2, name: 'Gouda Bean', cheese_type: 'Gouda', smooches: 41, meltitude: 72, created_at: '2025-12-12 00:00' },
  { id: 3, name: 'Brie-lliant', cheese_type: 'Brie', smooches: 17, meltitude: 58, created_at: '2026-02-13 21:30' },
  { id: 4, name: 'Sir Cheddarley', cheese_type: 'Cheddar', smooches: 999, meltitude: 100, created_at: '2024-09-29 18:45' },
  { id: 5, name: 'Holey Moley', cheese_type: 'Swiss', smooches: 3, meltitude: 24, created_at: '2026-07-04 14:02' },
  { id: 6, name: 'Parmesan Pip', cheese_type: 'Parmesan', smooches: 8, meltitude: 41, created_at: '2026-11-30 07:55' },
]
