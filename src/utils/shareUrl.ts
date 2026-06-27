import { TAROT_CARDS } from '../data/tarot'
import type { DrawnCard } from '../composables/useCardDraw'

export interface SharePayload {
  mode: 'general' | 'love'
  spread: string
  cards: Array<{ id: number; rev: boolean }>
  q?: string
  pA?: string
  pB?: string
  reading?: string
}

/** Encode the current reading into a URL-safe base64 string */
export function encodeShareUrl(payload: SharePayload, baseUrl?: string): string {
  const json = JSON.stringify(payload)
  const encoded = btoa(encodeURIComponent(json))
  const base = baseUrl ?? window.location.origin + window.location.pathname
  // Use hash so no server-side routing needed
  return `${base}#share=${encoded}`
}

/** Decode a share hash from the current URL (or a given hash string) */
export function decodeShareHash(hash?: string): SharePayload | null {
  try {
    const raw = hash ?? window.location.hash
    const match = raw.match(/[#&]share=([^&]+)/)
    if (!match) return null
    const json = decodeURIComponent(atob(match[1]))
    return JSON.parse(json) as SharePayload
  } catch {
    return null
  }
}

/** Rebuild DrawnCard[] from a SharePayload */
export function rebuildCards(payload: SharePayload): DrawnCard[] {
  return payload.cards.map(({ id, rev }) => {
    const card = TAROT_CARDS.find(c => c.id === id)
    if (!card) throw new Error(`Card id ${id} not found`)
    return { ...card, isReversed: rev }
  })
}
