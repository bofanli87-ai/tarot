<template>
  <div class="love-view">
    <StarCanvas :love-mode="true" />
    <div class="love-content">
      <!-- Header -->
      <div class="love-header anim-fade-up">
        <button class="btn btn-ghost back-btn" @click="router.push('/')">‹ 返回</button>
        <h2 class="page-title rose-shine">♥ 爱情专区</h2>
        <button class="btn btn-ghost share-btn" :disabled="!readingStore.current" @click="openShare">
          分享
        </button>
      </div>

      <!-- Step 1: Choose Love Spread -->
      <Transition name="fade-up">
        <div v-if="step === 1" class="step-panel panel panel-love anim-fade-up">
          <h3 class="step-title love-title">♥ 选择爱情牌阵</h3>
          <div class="spread-options">
            <div
              v-for="opt in LOVE_SPREADS"
              :key="opt.id"
              class="spread-opt love-opt"
              :class="{ selected: selectedSpread === opt.id }"
              @click="selectedSpread = opt.id"
            >
              <div class="spread-opt-icon">{{ opt.icon }}</div>
              <div class="spread-opt-body">
                <div class="spread-opt-name">{{ opt.name }}</div>
                <div class="spread-opt-desc">{{ opt.positions.join(' · ') }}</div>
              </div>
            </div>
          </div>

          <div class="divider divider-love"></div>

          <!-- Compatibility: two name inputs -->
          <Transition name="fade-up">
            <div v-if="selectedSpread === 'compatibility'" class="names-input anim-fade-up">
              <p class="input-label">✦ 缘分合盘 · 输入双方姓名</p>
              <div class="names-row">
                <div class="name-field">
                  <label>你的姓名</label>
                  <input v-model="personA" class="mystic-input love-input" placeholder="你的名字" />
                </div>
                <div class="name-heart">♥</div>
                <div class="name-field">
                  <label>TA 的姓名</label>
                  <input v-model="personB" class="mystic-input love-input" placeholder="对方名字" />
                </div>
              </div>
            </div>
          </Transition>

          <label class="input-label">你的问题（可留空）</label>
          <textarea
            v-model="question"
            class="mystic-input love-input"
            rows="2"
            :placeholder="questionPlaceholder"
          ></textarea>

          <button class="btn btn-love start-btn" @click="startReading">
            ♥ 开启爱情占卜
          </button>
        </div>
      </Transition>

      <!-- Step 2: Draw & Read -->
      <Transition name="fade-up">
        <div v-if="step === 2" class="step-panel">
          <div class="spread-info anim-fade-up">
            <h3 class="step-title">
              <span class="rose-shine">{{ currentSpread?.name }}</span>
            </h3>
            <div v-if="selectedSpread === 'compatibility' && personA && personB" class="names-display">
              <span class="name-tag">{{ personA }}</span>
              <span class="name-heart-sm">♥</span>
              <span class="name-tag">{{ personB }}</span>
            </div>
            <p class="spread-hint">{{ allFlipped ? '' : '触碰牌背，感受爱的能量…' }}</p>
          </div>

          <CardSpread
            :cards="drawnCards"
            :flipped-states="flippedStates"
            :positions="currentSpread?.positions"
            :love-mode="true"
            @flip="handleFlip"
          />

          <!-- AI Reading -->
          <div class="reading-section anim-fade-up anim-delay-2">
            <AIReading :reading="aiReading" :is-streaming="isStreaming" :error="aiError" :love-mode="true" />
          </div>

          <!-- Actions -->
          <div v-if="allFlipped && !isStreaming" class="reading-actions anim-fade-up">
            <button v-if="aiReading" class="btn btn-ghost" @click="openShare">
              分享解读
            </button>
            <button class="btn btn-love" @click="resetReading">
              ♥ 再次占卜
            </button>
          </div>
        </div>
      </Transition>
    </div>

    <!-- Floating hearts -->
    <div class="floating-hearts" aria-hidden="true">
      <span v-for="i in 8" :key="i" class="heart" :style="heartStyle(i)">♥</span>
    </div>

    <!-- Off-screen share card -->
    <ShareCard
      ref="shareCardRef"
      :cards="drawnCards"
      :positions="currentSpread?.positions ?? []"
      :spread-type="currentSpread?.name ?? ''"
      :question="question"
      :reading="aiReading"
      :love-mode="true"
      :person-a="personA"
      :person-b="personB"
    />

    <ShareModal
      :visible="showShare"
      :image-url="capturedImage"
      :is-capturing="isCapturing"
      :copy-success="copySuccess"
      :capture-error="captureError"
      :love-mode="true"
      @close="showShare = false"
      @download="handleDownload"
      @copy-link="handleCopyLink"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import StarCanvas from '../components/StarCanvas.vue'
import CardSpread from '../components/CardSpread.vue'
import AIReading from '../components/AIReading.vue'
import ShareModal from '../components/ShareModal.vue'
import ShareCard from '../components/ShareCard.vue'
import { useCardDraw } from '../composables/useCardDraw'
import { useDeepSeek } from '../composables/useDeepSeek'
import { useShare } from '../composables/useShare'
import { useReadingStore } from '../stores/reading'
import { useHistoryStore } from '../stores/history'
import { decodeShareHash, rebuildCards } from '../utils/shareUrl'

const router = useRouter()
const readingStore = useReadingStore()
const historyStore = useHistoryStore()

const LOVE_SPREADS = [
  {
    id: 'love-single', name: '今日爱情指引', icon: '🌹', count: 1,
    positions: ['今日爱情能量']
  },
  {
    id: 'love-three', name: '爱情三张牌', icon: '♥', count: 3,
    positions: ['现状', '障碍', '建议']
  },
  {
    id: 'compatibility', name: '缘分合盘', icon: '💞', count: 4,
    positions: ['你的心', '对方的心', '关系现状', '走向']
  },
  {
    id: 'ex', name: '前任/复合专题', icon: '🕯', count: 3,
    positions: ['过去原因', '现在牵绊', '是否复合']
  }
]

const step = ref(1)
const selectedSpread = ref('love-single')
const question = ref('')
const personA = ref('')
const personB = ref('')

const { drawnCards, flippedStates, allFlipped, drawCards, flipCard, reset: resetDraw } = useCardDraw()
const { reading: aiReading, isStreaming, error: aiError, generateReading, reset: resetAI, restoreReading } = useDeepSeek()
const { isCapturing, capturedImage, copySuccess, captureError, captureElement, downloadImage, copyLink } = useShare()

const currentSpread = computed(() => LOVE_SPREADS.find(s => s.id === selectedSpread.value))

const questionPlaceholder = computed(() => {
  const map: Record<string, string> = {
    'love-single': '今天感情运势如何？有什么需要注意的吗？',
    'love-three': '我们的感情目前处于什么状态？',
    'compatibility': '我们之间有缘分吗？关系走向如何？',
    'ex': '我是否应该尝试复合？还是彻底放下？'
  }
  return map[selectedSpread.value] || '关于感情，你想了解什么？'
})

const showShare = ref(false)
const shareCardRef = ref<InstanceType<typeof ShareCard> | null>(null)

function startReading() {
  const spread = currentSpread.value!
  drawCards(spread.count)
  step.value = 2
}

function handleFlip(index: number) {
  flipCard(index)
  if (flippedStates.value.every(Boolean)) {
    triggerAIReading()
  }
}

async function triggerAIReading() {
  const spread = currentSpread.value!
  const positions = drawnCards.value.map((card, i) => ({
    label: spread.positions[i] || `第${i + 1}张`,
    card
  }))

  const extra = selectedSpread.value === 'compatibility'
    ? { personA: personA.value, personB: personB.value }
    : undefined

  await generateReading(positions, question.value, 'love', extra)

  const state = {
    mode: 'love' as const,
    spreadType: spread.name,
    cards: drawnCards.value,
    question: question.value,
    personA: personA.value || undefined,
    personB: personB.value || undefined,
    reading: aiReading.value,
    timestamp: Date.now()
  }
  readingStore.setReading(state)
  historyStore.addEntry(state)
}

function buildSharePayload() {
  return {
    mode: 'love' as const,
    spread: selectedSpread.value,
    cards: drawnCards.value.map(c => ({ id: c.id, rev: c.isReversed })),
    q: question.value || undefined,
    pA: personA.value || undefined,
    pB: personB.value || undefined,
    reading: aiReading.value || undefined
  }
}

async function openShare() {
  showShare.value = true
  await captureElement(shareCardRef.value?.cardEl as HTMLElement)
}

function handleDownload() {
  if (capturedImage.value) {
    downloadImage(capturedImage.value, `love-tarot-${Date.now()}.png`)
  }
}

async function handleCopyLink() {
  await copyLink(buildSharePayload())
}

onMounted(() => {
  const payload = decodeShareHash()
  if (!payload || payload.mode !== 'love') return
  try {
    const spreadOpt = LOVE_SPREADS.find(s => s.id === payload.spread)
    if (!spreadOpt) return
    selectedSpread.value = payload.spread
    question.value = payload.q ?? ''
    personA.value = payload.pA ?? ''
    personB.value = payload.pB ?? ''
    const cards = rebuildCards(payload)
    drawnCards.value = cards
    flippedStates.value = cards.map(() => true)
    allFlipped.value = true
    step.value = 2
    const positions = cards.map((card, i) => ({
      label: spreadOpt.positions[i] || `第${i + 1}张`,
      card
    }))
    if (payload.reading) {
      restoreReading(payload.reading)
    } else {
      const extra = payload.spread === 'compatibility'
        ? { personA: payload.pA, personB: payload.pB }
        : undefined
      generateReading(positions, question.value, 'love', extra)
    }
    history.replaceState(null, '', window.location.pathname)
  } catch {
    // invalid share link — ignore
  }
})

function resetReading() {
  step.value = 1
  question.value = ''
  personA.value = ''
  personB.value = ''
  resetDraw()
  resetAI()
  readingStore.clear()
}

function heartStyle(i: number) {
  return {
    left: `${(i * 13 + 5) % 95}%`,
    animationDelay: `${(i * 1.3) % 8}s`,
    animationDuration: `${6 + (i % 4)}s`,
    fontSize: `${0.7 + (i % 3) * 0.4}rem`,
    opacity: 0
  }
}
</script>

<style scoped>
.love-view {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.love-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px 20px 60px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.love-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 8px;
}
.page-title {
  font-size: 1.3rem;
  letter-spacing: 0.1em;
}
.back-btn, .share-btn {
  font-size: 0.85rem;
  padding: 8px 16px;
}

.step-panel {
  padding: 28px;
}

.step-title, .love-title {
  font-size: 1.1rem;
  margin-bottom: 20px;
  color: var(--love-rose-light);
}

/* Spread Options */
.spread-options {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
}
.spread-opt.love-opt {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  border-radius: var(--radius-md);
  border: 1px solid var(--love-border);
  background: rgba(255,255,255,0.02);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.spread-opt.love-opt:hover, .spread-opt.love-opt.selected {
  border-color: var(--love-rose-dim);
  background: rgba(196, 120, 138, 0.07);
}
.spread-opt.love-opt.selected {
  box-shadow: 0 0 12px rgba(196, 120, 138, 0.2);
}
.spread-opt-icon { font-size: 1.5rem; }
.spread-opt-name {
  font-family: var(--font-heading);
  font-size: 0.95rem;
  color: var(--love-rose-light);
}
.spread-opt-desc {
  font-size: 0.78rem;
  color: var(--love-text-dim);
  margin-top: 2px;
}

.divider-love {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--love-rose-dim), transparent);
  margin: 18px 0;
}

/* Names Input */
.names-input {
  margin-bottom: 16px;
  padding: 16px;
  background: rgba(196, 120, 138, 0.06);
  border-radius: var(--radius-md);
  border: 1px solid var(--love-border);
}
.names-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
}
.name-field {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.name-field label {
  font-size: 0.75rem;
  color: var(--love-text-dim);
  font-family: var(--font-heading);
}
.name-heart {
  font-size: 1.4rem;
  color: var(--love-rose);
  animation: pulseGlow 1.8s ease infinite;
  flex-shrink: 0;
}

.input-label {
  display: block;
  font-family: var(--font-heading);
  font-size: 0.8rem;
  color: var(--love-text-dim);
  margin-bottom: 8px;
  letter-spacing: 0.05em;
}

.start-btn {
  width: 100%;
  margin-top: 20px;
  padding: 14px;
  font-size: 1rem;
}

/* Spread Info */
.spread-info {
  text-align: center;
}
.names-display {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 8px 0;
}
.name-tag {
  font-family: var(--font-heading);
  font-size: 0.9rem;
  color: var(--love-rose-light);
  padding: 3px 12px;
  border: 1px solid var(--love-border);
  border-radius: 20px;
}
.name-heart-sm {
  color: var(--love-rose);
  font-size: 0.9rem;
}
.spread-hint {
  font-size: 0.88rem;
  color: var(--love-text-dim);
  min-height: 1.4em;
  margin-top: 6px;
}

.reading-section { margin-top: 8px; }

.reading-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 8px;
}

/* Floating Hearts */
.floating-hearts {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}
.heart {
  position: absolute;
  bottom: -30px;
  color: var(--love-rose);
  animation: heartFloat linear infinite;
  opacity: 0;
}

/* Transitions */
.fade-up-enter-active, .fade-up-leave-active { transition: all 0.4s ease; }
.fade-up-enter-from { opacity: 0; transform: translateY(16px); }
.fade-up-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
