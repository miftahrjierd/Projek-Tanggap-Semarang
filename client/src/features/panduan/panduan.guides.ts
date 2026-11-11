import type { IconName } from '@/components/icons/Icon'
import { GUIDES, GUIDES_SOURCE } from '@shared/firstaid/guides.js'

export type Guide = (typeof GUIDES)[number]
export { GUIDES, GUIDES_SOURCE }

export const GUIDE_ICONS: Record<string, IconName> = {
  perdarahan: 'darah',
  'tidak-sadar': 'panduan',
  'patah-tulang': 'tulang',
  'luka-bakar': 'kebakaran',
  tenggelam: 'pelampung',
  listrik: 'listrik',
  hipotermia: 'dingin',
  gempa: 'gempa',
  banjir: 'banjir',
  asap: 'asap',
}

export const guideById = (id: string): Guide | undefined => GUIDES.find((g) => g.id === id)
