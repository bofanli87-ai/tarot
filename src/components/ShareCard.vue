<template>
  <!-- Off-screen element used only for html2canvas capture -->
  <div ref="cardEl" class="share-card" :class="{ 'love-card': loveMode }">
    <!-- Header -->
    <div class="sc-header">
      <span class="sc-logo">{{ loveMode ? '♥ MysticTarot' : '✦ MysticTarot' }}</span>
      <span class="sc-spread">{{ spreadType }}</span>
    </div>

    <!-- Cards row -->
    <div class="sc-cards">
      <div
        v-for="(card, i) in cards"
        :key="i"
        class="sc-card"
        :style="{ '--c': getSuitColor(card.suit) }"
      >
        <div class="sc-card-num">{{ card.romanNumeral || card.number }}</div>
        <div class="sc-card-symbol">{{ getSuitSymbol(card.suit) }}</div>
        <div class="sc-card-zh">{{ card.nameZh }}</div>
        <div v-if="positions[i]" class="sc-pos">{{ positions[i] }}</div>
        <div class="sc-ori" :class="{ reversed: card.isReversed }">
          {{ card.isReversed ? '逆位' : '正位' }}
        </div>
      </div>
    </div>

    <!-- Question -->
    <div v-if="question" class="sc-question">"{{ question }}"</div>

    <!-- Names (compatibility) -->
    <div v-if="personA && personB" class="sc-names">
      {{ personA }} ♥ {{ personB }}
    </div>

    <!-- Reading -->
    <div v-if="reading" class="sc-reading">{{ reading }}</div>

    <!-- Footer -->
    <div class="sc-footer">tarot-mauve-ten.vercel.app</div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { DrawnCard } from '../composables/useCardDraw'
import { SUIT_COLORS } from '../data/tarot'
import type { Suit } from '../data/tarot'

defineProps<{
  cards: DrawnCard[]
  positions: string[]
  spreadType: string
  question?: string
  reading?: string
  loveMode?: boolean
  personA?: string
  personB?: string
}>()

const cardEl = ref<HTMLElement | null>(null)
defineExpose({ cardEl })

function getSuitColor(suit: Suit) {
  return SUIT_COLORS[suit]
}

function getSuitSymbol(suit: Suit) {
  const map: Record<Suit, string> = {
    major: '★', cups: '♥', wands: '♦', swords: '♠', pentacles: '⬡'
  }
  return map[suit]
}
</script>

<style scoped>
/* Positioned off-screen — only used for screenshot capture */
.share-card {
  position: fixed;
  left: -9999px;
  top: 0;
  width: 680px;
  padding: 32px 28px 24px;
  background: #0d0820;
  border: 1px solid rgba(201, 169, 110, 0.3);
  border-radius: 16px;
  font-family: 'Noto Serif SC', serif;
  color: #d4c5f0;
  z-index: -1;
}
.share-card.love-card {
  background: #1a0818;
  border-color: rgba(196, 120, 138, 0.3);
}

.sc-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 14px;
  border-bottom: 1px solid rgba(201, 169, 110, 0.2);
}
.love-card .sc-header { border-color: rgba(196, 120, 138, 0.2); }

.sc-logo {
  font-family: 'Cinzel', serif;
  font-size: 1rem;
  color: #c9a96e;
  letter-spacing: 0.1em;
}
.love-card .sc-logo { color: #c4788a; }

.sc-spread {
  font-family: 'Cinzel', serif;
  font-size: 0.8rem;
  color: #8a7aaa;
}

.sc-cards {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.sc-card {
  width: 120px;
  padding: 14px 10px;
  background: rgba(255,255,255,0.04);
  border: 1px solid color-mix(in srgb, var(--c) 35%, transparent);
  border-radius: 10px;
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.sc-card-num {
  font-family: 'Cinzel', serif;
  font-size: 0.72rem;
  color: var(--c);
  opacity: 0.8;
}
.sc-card-symbol {
  font-size: 1.4rem;
  color: var(--c);
}
.sc-card-zh {
  font-size: 0.95rem;
  font-weight: 600;
  color: #e8e0ff;
}
.sc-pos {
  font-family: 'Cinzel', serif;
  font-size: 0.62rem;
  color: #8a7aaa;
  letter-spacing: 0.05em;
}
.sc-ori {
  font-size: 0.65rem;
  color: #4caf82;
  padding: 2px 6px;
  border-radius: 8px;
  background: rgba(76,175,130,0.12);
  display: inline-block;
  align-self: center;
}
.sc-ori.reversed {
  color: #e07b2a;
  background: rgba(224,123,42,0.12);
}

.sc-question {
  font-size: 0.85rem;
  color: #8a7aaa;
  font-style: italic;
  text-align: center;
  margin-bottom: 14px;
}

.sc-names {
  font-family: 'Cinzel', serif;
  font-size: 0.9rem;
  color: #c4788a;
  text-align: center;
  margin-bottom: 12px;
}

.sc-reading {
  font-size: 0.88rem;
  line-height: 1.85;
  color: #c8b8e8;
  padding: 16px;
  background: rgba(255,255,255,0.03);
  border-radius: 10px;
  border-left: 3px solid rgba(201,169,110,0.3);
  white-space: pre-wrap;
  margin-bottom: 18px;
}
.love-card .sc-reading { border-color: rgba(196,120,138,0.3); }

.sc-footer {
  text-align: center;
  font-size: 0.7rem;
  color: #4a3a6a;
  font-family: 'Cinzel', serif;
  letter-spacing: 0.08em;
}
</style>
