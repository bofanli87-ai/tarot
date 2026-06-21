import { defineStore } from 'pinia'
import { ref, watch } from 'vue'
import type { ReadingState } from './reading'

export interface HistoryEntry extends ReadingState {
  id: string
}

const STORAGE_KEY = 'mystic-tarot-history'
const MAX_ENTRIES = 30

function loadFromStorage(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export const useHistoryStore = defineStore('history', () => {
  const entries = ref<HistoryEntry[]>(loadFromStorage())

  watch(entries, (val) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
  }, { deep: true })

  function addEntry(state: ReadingState) {
    const entry: HistoryEntry = {
      ...state,
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`
    }
    entries.value.unshift(entry)
    if (entries.value.length > MAX_ENTRIES) {
      entries.value = entries.value.slice(0, MAX_ENTRIES)
    }
  }

  function removeEntry(id: string) {
    entries.value = entries.value.filter(e => e.id !== id)
  }

  function clearAll() {
    entries.value = []
  }

  return { entries, addEntry, removeEntry, clearAll }
})
