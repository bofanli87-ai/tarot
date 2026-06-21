import { ref } from 'vue'
import { getRandomCards, type TarotCard } from '../data/tarot'

export type DrawnCard = TarotCard & { isReversed: boolean }

export function useCardDraw() {
  const drawnCards = ref<DrawnCard[]>([])
  const flippedStates = ref<boolean[]>([])
  const allFlipped = ref(false)

  function drawCards(count: number) {
    drawnCards.value = getRandomCards(count)
    flippedStates.value = new Array(count).fill(false)
    allFlipped.value = false
  }

  function flipCard(index: number) {
    if (index >= 0 && index < flippedStates.value.length) {
      flippedStates.value[index] = true
      allFlipped.value = flippedStates.value.every(Boolean)
    }
  }

  function flipAll() {
    flippedStates.value = flippedStates.value.map(() => true)
    allFlipped.value = true
  }

  function reset() {
    drawnCards.value = []
    flippedStates.value = []
    allFlipped.value = false
  }

  return { drawnCards, flippedStates, allFlipped, drawCards, flipCard, flipAll, reset }
}
