<template>
  <div class="card-spread" :class="`spread-${cards.length}`">
    <div
      v-for="(card, i) in cards"
      :key="card.id + '-' + i"
      class="spread-slot anim-card-reveal"
      :class="`anim-delay-${i + 1}`"
      :style="{ animationDelay: `${i * 0.15}s` }"
    >
      <div v-if="positions && positions[i]" class="position-label" :class="{ 'love-label': loveMode }">
        {{ positions[i] }}
      </div>
      <TarotCard
        :card="card"
        :flipped="flippedStates[i]"
        :love-mode="loveMode"
        :clickable="!flippedStates[i]"
        @flip="$emit('flip', i)"
      />
      <div v-if="flippedStates[i]" class="card-meaning-hint" :class="{ 'love-hint': loveMode }">
        <span>{{ card.isReversed ? '逆位' : '正位' }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import TarotCard from './TarotCard.vue'
import type { DrawnCard } from '../composables/useCardDraw'

defineProps<{
  cards: DrawnCard[]
  flippedStates: boolean[]
  positions?: string[]
  loveMode?: boolean
}>()

defineEmits<{ (e: 'flip', index: number): void }>()
</script>

<style scoped>
.card-spread {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
  padding: 12px 0;
}

.spread-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  opacity: 0;
  animation: cardReveal 0.7s cubic-bezier(0.34, 1.3, 0.64, 1) forwards;
}

.position-label {
  font-family: var(--font-heading);
  font-size: 0.72rem;
  color: var(--color-gold-dim);
  letter-spacing: 0.08em;
  text-align: center;
}
.position-label.love-label { color: var(--love-rose-dim); }

.card-meaning-hint {
  font-size: 0.7rem;
  color: var(--color-text-dim);
  font-family: var(--font-body);
}
.card-meaning-hint.love-hint { color: var(--love-text-dim); }

/* Responsive */
@media (max-width: 540px) {
  .card-spread { gap: 12px; }
}
</style>
