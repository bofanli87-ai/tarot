import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { DrawnCard } from '../composables/useCardDraw'
import type { ReadingMode } from '../composables/useDeepSeek'

export interface ReadingState {
  mode: ReadingMode
  spreadType: string
  cards: DrawnCard[]
  question: string
  personA?: string
  personB?: string
  reading: string
  timestamp: number
}

export const useReadingStore = defineStore('reading', () => {
  const current = ref<ReadingState | null>(null)

  function setReading(state: ReadingState) {
    current.value = state
  }

  function clear() {
    current.value = null
  }

  return { current, setReading, clear }
})
