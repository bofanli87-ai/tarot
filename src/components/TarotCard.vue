<template>
  <div
    class="card-wrapper"
    :class="{ 'is-flipped': flipped, 'love-mode': loveMode, 'is-reversed': card.isReversed && flipped }"
    @click="handleClick"
  >
    <div class="card-inner">
      <!-- Card Back -->
      <div class="card-face card-back" :class="{ 'love-back': loveMode }">
        <div class="back-pattern">
          <svg viewBox="0 0 140 220" xmlns="http://www.w3.org/2000/svg" class="back-svg">
            <defs>
              <radialGradient id="backGrad" cx="50%" cy="50%" r="55%">
                <stop offset="0%" :stop-color="loveMode ? '#4a1530' : '#2a1050'" />
                <stop offset="100%" :stop-color="loveMode ? '#1a0818' : '#0d0820'" />
              </radialGradient>
            </defs>
            <rect width="140" height="220" rx="10" fill="url(#backGrad)" />
            <!-- Mandala / heart pattern -->
            <g :opacity="loveMode ? 0 : 1">
              <circle cx="70" cy="110" r="55" fill="none" stroke="#c9a96e" stroke-width="0.6" opacity="0.5" />
              <circle cx="70" cy="110" r="45" fill="none" stroke="#c9a96e" stroke-width="0.4" opacity="0.4" />
              <circle cx="70" cy="110" r="35" fill="none" stroke="#c9a96e" stroke-width="0.4" opacity="0.3" />
              <line v-for="i in 12" :key="i"
                :x1="70 + 20 * Math.cos((i * 30) * Math.PI / 180)"
                :y1="110 + 20 * Math.sin((i * 30) * Math.PI / 180)"
                :x2="70 + 55 * Math.cos((i * 30) * Math.PI / 180)"
                :y2="110 + 55 * Math.sin((i * 30) * Math.PI / 180)"
                stroke="#c9a96e" stroke-width="0.4" opacity="0.4"
              />
              <polygon points="70,62 79,90 109,90 85,108 94,136 70,118 46,136 55,108 31,90 61,90"
                fill="none" stroke="#c9a96e" stroke-width="0.7" opacity="0.4" />
            </g>
            <!-- Love heart pattern -->
            <g :opacity="loveMode ? 1 : 0">
              <circle cx="70" cy="110" r="55" fill="none" stroke="#c4788a" stroke-width="0.6" opacity="0.4" />
              <g transform="translate(70,105)">
                <path d="M0,-14 C8,-22 22,-20 22,-8 C22,4 8,16 0,24 C-8,16 -22,4 -22,-8 C-22,-20 -8,-22 0,-14Z"
                  fill="none" stroke="#c4788a" stroke-width="1" opacity="0.6" />
              </g>
              <circle v-for="i in 6" :key="i"
                :cx="70 + 44 * Math.cos((i * 60) * Math.PI / 180)"
                :cy="110 + 44 * Math.sin((i * 60) * Math.PI / 180)"
                r="4" fill="none" stroke="#e8a0b0" stroke-width="0.5" opacity="0.4"
              />
            </g>
            <!-- Frame -->
            <rect x="6" y="6" width="128" height="208" rx="8" fill="none"
              :stroke="loveMode ? '#c4788a' : '#c9a96e'" stroke-width="1" opacity="0.5" />
            <rect x="10" y="10" width="120" height="200" rx="7" fill="none"
              :stroke="loveMode ? '#e8a0b0' : '#f0d080'" stroke-width="0.4" opacity="0.3" />
          </svg>
        </div>
        <div class="back-label">{{ loveMode ? '♥ 玫瑰塔罗' : '✦ 神秘塔罗' }}</div>
      </div>

      <!-- Card Front -->
      <div class="card-face card-front" :style="{ '--suit-color': suitColor }">
        <div class="card-front-inner">
          <!-- Top label row -->
          <div class="card-top-row">
            <span class="card-numeral">{{ card.romanNumeral || card.number }}</span>
            <span class="suit-symbol">{{ suitSymbol }}</span>
          </div>

          <!-- Card Art: switch between image and SVG fallback -->
          <div class="card-art">
            <img
              v-if="cardImageExists"
              :src="`/cards/${card.id}.jpg`"
              :alt="card.nameZh"
              class="card-image"
              @error="cardImageExists = false"
            />
            <component v-else :is="cardSvg" class="card-symbol-svg" />
          </div>

          <!-- Card name -->
          <div class="card-name-block">
            <div class="card-name-en">{{ card.nameEn }}</div>
            <div class="card-name-zh">{{ card.nameZh }}</div>
            <div v-if="card.isReversed" class="reversed-badge">逆位</div>
          </div>

          <!-- Keywords -->
          <div class="card-keywords">
            <span v-for="kw in card.keywords.slice(0,2)" :key="kw" class="keyword-chip">{{ kw }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, h, defineComponent } from 'vue'
import type { TarotCard } from '../data/tarot'
import { SUIT_COLORS } from '../data/tarot'

const props = defineProps<{
  card: TarotCard & { isReversed: boolean }
  flipped: boolean
  loveMode?: boolean
  clickable?: boolean
}>()

const emit = defineEmits<{ (e: 'flip'): void }>()

// Auto-detect if a real card image exists; falls back to SVG if not
const cardImageExists = ref(true)

function handleClick() {
  if (props.clickable) emit('flip')
}

const suitColor = computed(() => SUIT_COLORS[props.card.suit])

const suitSymbol = computed(() => {
  const map: Record<string, string> = {
    major: '★', cups: '♥', wands: '♦', swords: '♠', pentacles: '⬡'
  }
  return map[props.card.suit]
})

// SVG symbol components for each card
const SYMBOLS: Record<string, string> = {
  fool: `<circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M50 30 L50 70 M30 50 L70 50" stroke="currentColor" stroke-width="2"/>
    <circle cx="50" cy="50" r="5" fill="currentColor"/>
    <path d="M35 35 Q50 20 65 35" fill="none" stroke="currentColor" stroke-width="1.5"/>`,

  magician: `<path d="M50 15 L50 85" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="50" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M25 40 L75 40" stroke="currentColor" stroke-width="2"/>
    <path d="M35 55 L45 70 M55 70 L65 55" stroke="currentColor" stroke-width="1.5"/>
    <text x="50" y="92" text-anchor="middle" font-size="10" fill="currentColor">∞</text>`,

  priestess: `<path d="M50 15 L50 85" stroke="currentColor" stroke-width="1.5"/>
    <path d="M30 25 Q50 10 70 25 L70 75 Q50 90 30 75 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="12" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M44 50 L56 50 M50 44 L50 56" stroke="currentColor" stroke-width="1.5"/>`,

  empress: `<path d="M25 70 Q50 85 75 70 L70 30 Q50 15 30 30 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="50" cy="40" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M40 60 Q50 65 60 60" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <path d="M35 50 Q50 55 65 50" stroke="currentColor" stroke-width="1"/>`,

  emperor: `<rect x="30" y="20" width="40" height="60" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M35 25 L65 25 L65 35 L35 35 Z" fill="currentColor" opacity="0.3"/>
    <path d="M50 40 L50 70" stroke="currentColor" stroke-width="2"/>
    <path d="M35 55 L65 55" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="50" cy="20" r="6" fill="currentColor" opacity="0.6"/>`,

  hierophant: `<path d="M50 10 L50 90" stroke="currentColor" stroke-width="2"/>
    <path d="M30 30 L70 30 M35 50 L65 50" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="50" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M40 70 L60 70 L60 90 L40 90 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>`,

  lovers: `<path d="M50 55 C50 55 30 40 30 28 C30 20 38 15 44 20 C47 22 50 26 50 26 C50 26 53 22 56 20 C62 15 70 20 70 28 C70 40 50 55 50 55Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="35" cy="75" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="65" cy="75" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M45 75 L55 75" stroke="currentColor" stroke-width="1.5"/>`,

  chariot: `<rect x="20" y="40" width="60" height="40" rx="4" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M25 40 L25 20 M75 40 L75 20" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="30" cy="88" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="70" cy="88" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M35 58 L65 58" stroke="currentColor" stroke-width="2"/>`,

  strength: `<circle cx="50" cy="45" r="22" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M35 35 C40 28 60 28 65 35 M35 55 C40 62 60 62 65 55" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <text x="50" y="52" text-anchor="middle" font-size="18" fill="currentColor" opacity="0.8">∞</text>`,

  hermit: `<path d="M50 10 L50 80" stroke="currentColor" stroke-width="2"/>
    <circle cx="50" cy="10" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M35 80 L65 80" stroke="currentColor" stroke-width="1.5"/>
    <path d="M40 40 L50 25 L60 40 Z" fill="currentColor" opacity="0.5"/>
    <circle cx="50" cy="50" r="6" fill="currentColor" opacity="0.4"/>`,

  wheel: `<circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M50 15 L50 35 M50 65 L50 85 M15 50 L35 50 M65 50 L85 50 M27 27 L40 40 M60 60 L73 73 M73 27 L60 40 M40 60 L27 73" stroke="currentColor" stroke-width="1.5"/>`,

  justice: `<path d="M50 10 L50 90" stroke="currentColor" stroke-width="2"/>
    <path d="M25 45 L75 45" stroke="currentColor" stroke-width="2"/>
    <path d="M25 45 L25 60 M75 45 L75 60" stroke="currentColor" stroke-width="1.5"/>
    <path d="M20 60 L30 60 M70 60 L80 60" stroke="currentColor" stroke-width="2"/>
    <path d="M45 10 L55 10" stroke="currentColor" stroke-width="2"/>`,

  hangedman: `<path d="M30 20 L70 20 L70 80 M30 20 L30 80" stroke="currentColor" stroke-width="2"/>
    <circle cx="50" cy="45" r="12" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M50 57 L45 75 M50 57 L55 75" stroke="currentColor" stroke-width="1.5"/>
    <path d="M50 20 L50 33" stroke="currentColor" stroke-width="2"/>`,

  death: `<path d="M50 20 L50 80" stroke="currentColor" stroke-width="2.5"/>
    <path d="M30 30 L70 30 L70 35 L30 35 Z" fill="currentColor" opacity="0.5"/>
    <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M42 44 L58 56 M58 44 L42 56" stroke="currentColor" stroke-width="2"/>
    <path d="M35 75 C40 68 60 68 65 75" fill="none" stroke="currentColor" stroke-width="1.5"/>`,

  temperance: `<path d="M35 25 L35 75 M65 25 L65 75" stroke="currentColor" stroke-width="2"/>
    <path d="M35 40 Q50 50 65 40" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <path d="M35 60 Q50 70 65 60" stroke="currentColor" stroke-width="1.5" fill="none"/>
    <circle cx="50" cy="20" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M45 50 L55 50" stroke="currentColor" stroke-width="2"/>`,

  devil: `<path d="M50 20 L30 65 L70 65 Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M38 20 L42 30 M62 20 L58 30" stroke="currentColor" stroke-width="2"/>
    <circle cx="40" cy="70" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="60" cy="70" r="8" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M40 78 L40 88 M60 78 L60 88" stroke="currentColor" stroke-width="1.5"/>`,

  tower: `<rect x="35" y="15" width="30" height="65" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M35 15 Q50 5 65 15" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M40 80 L35 95 M60 80 L65 95" stroke="currentColor" stroke-width="1.5"/>
    <path d="M42 40 L58 40 M45 55 L55 55" stroke="currentColor" stroke-width="1.5"/>
    <path d="M25 35 L38 35 M75 35 L62 35" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3"/>`,

  star: `<circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.6"/>
    <path d="M50 20 L50 35 M50 65 L50 80 M20 50 L35 50 M65 50 L80 50" stroke="currentColor" stroke-width="2"/>
    <path d="M29 29 L39 39 M61 61 L71 71 M71 29 L61 39 M39 61 L29 71" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.4"/>`,

  moon: `<path d="M35 25 Q20 50 35 75 Q55 85 70 70 Q45 65 40 50 Q35 35 50 20 Q42 18 35 25Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="65" cy="30" r="4" fill="currentColor" opacity="0.4"/>
    <circle cx="70" cy="45" r="3" fill="currentColor" opacity="0.3"/>
    <circle cx="65" cy="58" r="2" fill="currentColor" opacity="0.3"/>
    <path d="M30 85 Q50 92 70 85" stroke="currentColor" stroke-width="1.5" fill="none"/>`,

  sun: `<circle cx="50" cy="50" r="20" fill="currentColor" opacity="0.3"/>
    <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M50 15 L50 25 M50 75 L50 85 M15 50 L25 50 M75 50 L85 50" stroke="currentColor" stroke-width="2"/>
    <path d="M28 28 L35 35 M65 65 L72 72 M72 28 L65 35 M35 65 L28 72" stroke="currentColor" stroke-width="2"/>`,

  judgement: `<path d="M50 10 L50 45" stroke="currentColor" stroke-width="2"/>
    <path d="M30 25 Q50 15 70 25 L70 45 Q50 55 30 45 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="38" cy="72" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="62" cy="72" r="10" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M38 62 L62 62" stroke="currentColor" stroke-width="1"/>`,

  world: `<ellipse cx="50" cy="50" rx="35" ry="45" fill="none" stroke="currentColor" stroke-width="2"/>
    <circle cx="50" cy="50" r="14" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M50 5 L50 95 M15 50 L85 50" stroke="currentColor" stroke-width="0.8" opacity="0.4"/>`,

  // Minor Arcana - generic symbols by suit
  'cups-ace': `<path d="M30 70 Q30 40 50 25 Q70 40 70 70 Q60 78 50 78 Q40 78 30 70Z" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M40 78 L40 90 L60 90 L60 78" stroke="currentColor" stroke-width="1.5"/>
    <path d="M35 55 Q50 48 65 55" stroke="currentColor" stroke-width="1" opacity="0.6"/>`,

  'wands-ace': `<path d="M50 10 L50 90" stroke="currentColor" stroke-width="3"/>
    <path d="M35 30 L50 10 L65 30" stroke="currentColor" stroke-width="2"/>
    <path d="M38 50 L50 35 L62 50" stroke="currentColor" stroke-width="1.5"/>
    <path d="M42 70 L50 58 L58 70" stroke="currentColor" stroke-width="1.5"/>`,

  'swords-ace': `<path d="M50 10 L50 75" stroke="currentColor" stroke-width="2.5"/>
    <path d="M35 75 L65 75" stroke="currentColor" stroke-width="2.5"/>
    <path d="M42 55 L58 55" stroke="currentColor" stroke-width="1.5"/>
    <path d="M46 40 L54 40" stroke="currentColor" stroke-width="1"/>
    <path d="M50 75 L45 88 L55 88 Z" fill="currentColor" opacity="0.5"/>`,

  'pentacles-ace': `<circle cx="50" cy="45" r="28" fill="none" stroke="currentColor" stroke-width="2"/>
    <path d="M50 17 L56 38 L78 38 L61 52 L67 73 L50 59 L33 73 L39 52 L22 38 L44 38 Z" fill="none" stroke="currentColor" stroke-width="1.5"/>`
}

// Generate generic minor arcana SVG
function getMinorSvg(suit: string, num: number | string): string {
  const symbols: Record<string, string> = {
    cups: '♥', wands: '|', swords: '✦', pentacles: '⬡'
  }
  const s = symbols[suit] || '•'
  const n = typeof num === 'number' ? num : 1
  const positions = getPositions(Math.min(n, 10))
  return positions.map(([x, y]) =>
    `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="16" fill="currentColor" opacity="0.85">${s}</text>`
  ).join('\n')
}

function getPositions(n: number): [number, number][] {
  const layouts: Record<number, [number, number][]> = {
    1: [[50, 50]],
    2: [[50, 30], [50, 70]],
    3: [[50, 22], [50, 50], [50, 78]],
    4: [[30, 32], [70, 32], [30, 68], [70, 68]],
    5: [[30, 25], [70, 25], [50, 50], [30, 75], [70, 75]],
    6: [[30, 22], [70, 22], [30, 50], [70, 50], [30, 78], [70, 78]],
    7: [[30, 18], [70, 18], [50, 35], [30, 52], [70, 52], [30, 72], [70, 72]],
    8: [[30, 15], [70, 15], [30, 38], [70, 38], [30, 62], [70, 62], [30, 85], [70, 85]],
    9: [[30, 14], [70, 14], [50, 30], [30, 46], [70, 46], [50, 62], [30, 76], [70, 76], [50, 88]],
    10: [[30, 12], [70, 12], [30, 32], [70, 32], [50, 50], [30, 68], [70, 68], [30, 82], [70, 82], [50, 92]]
  }
  return layouts[n] || layouts[1]
}

const cardSvg = computed(() => {
  const key = props.card.symbol
  const svgContent = SYMBOLS[key] || getMinorSvg(props.card.suit, props.card.number)
  return defineComponent({
    render() {
      return h('svg', {
        viewBox: '0 0 100 100',
        xmlns: 'http://www.w3.org/2000/svg',
        style: { width: '100%', height: '100%', color: suitColor.value }
      }, [h('g', { innerHTML: svgContent })])
    }
  })
})
</script>

<style scoped>
.card-wrapper {
  perspective: 800px;
  width: 140px;
  height: 220px;
  cursor: pointer;
  flex-shrink: 0;
}

.card-inner {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.8s cubic-bezier(0.34, 1.2, 0.64, 1);
}

.card-wrapper.is-flipped .card-inner {
  transform: rotateY(180deg);
}

.card-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: var(--shadow-card);
}

/* Back face */
.card-back {
  background: var(--bg-secondary);
  border: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
}
.card-back.love-back {
  border-color: var(--love-border);
}

.back-svg { width: 100%; height: 100%; position: absolute; inset: 0; }
.back-label {
  position: relative;
  z-index: 1;
  font-family: var(--font-heading);
  font-size: 0.62rem;
  color: var(--color-gold-dim);
  letter-spacing: 0.1em;
  padding-bottom: 8px;
  opacity: 0.7;
}
.card-back.love-back .back-label { color: var(--love-rose-dim); }

/* Front face */
.card-front {
  background: linear-gradient(160deg, #160c2a 0%, #0d0820 100%);
  border: 1px solid color-mix(in srgb, var(--suit-color) 40%, transparent);
  transform: rotateY(180deg);
  display: flex;
  flex-direction: column;
}
.card-front-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 8px;
  gap: 4px;
}

/* Reversed — indicated by badge only, content stays readable */

.card-top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.card-numeral {
  font-family: var(--font-heading);
  font-size: 0.7rem;
  color: var(--suit-color);
  letter-spacing: 0.05em;
}
.suit-symbol {
  font-size: 0.85rem;
  color: var(--suit-color);
  opacity: 0.8;
}

.card-art {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  min-height: 0;
}
.card-symbol-svg {
  width: 88px;
  height: 88px;
  filter: drop-shadow(0 0 6px color-mix(in srgb, var(--suit-color) 50%, transparent));
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 4px;
  display: block;
}

.card-name-block {
  text-align: center;
  line-height: 1.2;
}
.card-name-en {
  font-family: var(--font-heading);
  font-size: 0.58rem;
  color: var(--suit-color);
  letter-spacing: 0.05em;
  opacity: 0.9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.card-name-zh {
  font-family: var(--font-body);
  font-size: 0.78rem;
  color: var(--color-star-white);
  font-weight: 600;
}
.reversed-badge {
  display: inline-block;
  font-size: 0.6rem;
  color: #e07b2a;
  border: 1px solid rgba(224,123,42,0.4);
  border-radius: 8px;
  padding: 1px 5px;
  margin-top: 2px;
}

.card-keywords {
  display: flex;
  gap: 4px;
  justify-content: center;
  flex-wrap: wrap;
}
.keyword-chip {
  font-size: 0.55rem;
  color: var(--color-text-dim);
  background: rgba(255,255,255,0.06);
  border-radius: 8px;
  padding: 1px 5px;
  font-family: var(--font-body);
}

/* Hover — never apply filter/opacity to preserve-3d children, it flattens 3D context */
.card-wrapper:not(.is-flipped):hover {
  filter: brightness(1.1);
}
.card-wrapper.is-flipped:hover {
  filter: brightness(1.06);
}
</style>
