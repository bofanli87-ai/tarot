<template>
  <div class="reading-view">
    <StarCanvas />
    <div class="reading-content">
      <!-- Header -->
      <div class="reading-header anim-fade-up">
        <button class="btn btn-ghost back-btn" @click="router.push('/')">‹ 返回</button>
        <h2 class="page-title gold-shine">通用占卜</h2>
        <button class="btn btn-ghost share-btn" :disabled="!readingStore.current" @click="openShare">
          分享
        </button>
      </div>

      <!-- Step 1: Spread Selection -->
      <Transition name="fade-up">
        <div v-if="step === 1" class="step-panel panel anim-fade-up">
          <h3 class="step-title">✦ 选择牌阵</h3>
          <div class="spread-options">
            <div
              v-for="opt in SPREAD_OPTIONS"
              :key="opt.id"
              class="spread-opt"
              :class="{ selected: selectedSpread === opt.id }"
              @click="selectedSpread = opt.id"
            >
              <div class="spread-opt-icon">{{ opt.icon }}</div>
              <div class="spread-opt-body">
                <div class="spread-opt-name">{{ opt.name }}</div>
                <div class="spread-opt-desc">{{ opt.desc }}</div>
              </div>
            </div>
          </div>

          <div class="divider"></div>

          <label class="input-label">你的问题（可留空）</label>
          <textarea
            v-model="question"
            class="mystic-input"
            rows="2"
            placeholder="此刻你心中有什么困惑？让塔罗为你指引方向…"
          ></textarea>

          <button class="btn btn-gold start-btn" @click="startReading">
            ✦ 开始占卜
          </button>
        </div>
      </Transition>

      <!-- Step 2: Draw Cards -->
      <Transition name="fade-up">
        <div v-if="step === 2" class="step-panel">
          <div class="spread-info anim-fade-up">
            <h3 class="step-title text-gold">{{ currentSpread?.name }}</h3>
            <p class="spread-hint">{{ allFlipped ? '' : '点击牌背，揭示命运…' }}</p>
          </div>

          <CardSpread
            :cards="drawnCards"
            :flipped-states="flippedStates"
            :positions="currentSpread?.positions"
            @flip="handleFlip"
          />

          <!-- AI Reading -->
          <div class="reading-section anim-fade-up anim-delay-2">
            <AIReading :reading="aiReading" :is-streaming="isStreaming" :error="aiError" />
          </div>

          <!-- Actions -->
          <div v-if="allFlipped && !isStreaming" class="reading-actions anim-fade-up">
            <button v-if="aiReading" class="btn btn-ghost" @click="openShare">
              分享解读
            </button>
            <button class="btn btn-gold" @click="resetReading">
              ↺ 再次占卜
            </button>
          </div>
        </div>
      </Transition>
    </div>

    <!-- Off-screen share card for screenshot capture -->
    <ShareCard
      ref="shareCardRef"
      :cards="drawnCards"
      :positions="currentSpread?.positions ?? []"
      :spread-type="currentSpread?.name ?? ''"
      :question="question"
      :reading="aiReading"
    />

    <ShareModal
      :visible="showShare"
      :image-url="capturedImage"
      :is-capturing="isCapturing"
      :copy-success="copySuccess"
      :capture-error="captureError"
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

const SPREAD_OPTIONS = [
  { id: 'single', name: '单张指引', icon: '🌙', count: 1, desc: '最直接的今日指引或一个问题的答案', positions: ['指引'] },
  { id: 'three', name: '三张牌阵', icon: '✦', count: 3, desc: '过去 · 现在 · 未来的全面解析', positions: ['过去', '现在', '未来'] }
]

const step = ref(1)
const selectedSpread = ref('single')
const question = ref('')

const { drawnCards, flippedStates, allFlipped, drawCards, flipCard, reset: resetDraw } = useCardDraw()
const { reading: aiReading, isStreaming, error: aiError, generateReading, reset: resetAI, restoreReading } = useDeepSeek()
const { isCapturing, capturedImage, copySuccess, captureError, captureElement, downloadImage, copyLink } = useShare()

const currentSpread = computed(() => SPREAD_OPTIONS.find(o => o.id === selectedSpread.value))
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
  await generateReading(positions, question.value, 'general')

  // Save to history
  const state = {
    mode: 'general' as const,
    spreadType: spread.name,
    cards: drawnCards.value,
    question: question.value,
    reading: aiReading.value,
    timestamp: Date.now()
  }
  readingStore.setReading(state)
  historyStore.addEntry(state)
}

function buildSharePayload() {
  return {
    mode: 'general' as const,
    spread: selectedSpread.value,
    cards: drawnCards.value.map(c => ({ id: c.id, rev: c.isReversed })),
    q: question.value || undefined,
    reading: aiReading.value || undefined
  }
}

async function openShare() {
  showShare.value = true
  await captureElement(shareCardRef.value?.cardEl as HTMLElement)
}

function handleDownload() {
  if (capturedImage.value) {
    downloadImage(capturedImage.value, `tarot-${Date.now()}.png`)
  }
}

async function handleCopyLink() {
  await copyLink(buildSharePayload())
}

onMounted(() => {
  const payload = decodeShareHash()
  if (!payload || payload.mode !== 'general') return
  try {
    const spreadOpt = SPREAD_OPTIONS.find(o => o.id === payload.spread)
    if (!spreadOpt) return
    selectedSpread.value = payload.spread
    question.value = payload.q ?? ''
    const cards = rebuildCards(payload)
    drawnCards.value = cards
    flippedStates.value = cards.map(() => true)
    allFlipped.value = true
    step.value = 2
    if (payload.reading) {
      // Restore saved reading directly — no re-generation
      restoreReading(payload.reading)
    } else {
      // Old share links without reading — fall back to generating
      const positions = cards.map((card, i) => ({
        label: spreadOpt.positions[i] || `第${i + 1}张`,
        card
      }))
      generateReading(positions, question.value, 'general')
    }
    history.replaceState(null, '', window.location.pathname)
  } catch {
    // invalid share link — ignore
  }
})

function resetReading() {
  step.value = 1
  question.value = ''
  resetDraw()
  resetAI()
  readingStore.clear()
}
</script>

<style scoped>
.reading-view {
  min-height: 100vh;
  position: relative;
}

.reading-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
  padding: 20px 20px 60px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.reading-header {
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

.step-title {
  font-size: 1.1rem;
  margin-bottom: 20px;
}

.spread-options {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}
.spread-opt {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 18px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: rgba(255,255,255,0.03);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.spread-opt:hover, .spread-opt.selected {
  border-color: var(--color-gold-dim);
  background: rgba(201, 169, 110, 0.07);
}
.spread-opt.selected {
  box-shadow: 0 0 12px rgba(201, 169, 110, 0.2);
}
.spread-opt-icon { font-size: 1.5rem; }
.spread-opt-name {
  font-family: var(--font-heading);
  font-size: 0.95rem;
  color: var(--color-gold);
}
.spread-opt-desc {
  font-size: 0.8rem;
  color: var(--color-text-dim);
  margin-top: 2px;
}

.divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--color-gold-dim), transparent);
  margin: 20px 0;
}

.input-label {
  display: block;
  font-family: var(--font-heading);
  font-size: 0.8rem;
  color: var(--color-text-dim);
  margin-bottom: 8px;
  letter-spacing: 0.05em;
}

.start-btn {
  width: 100%;
  margin-top: 20px;
  padding: 14px;
  font-size: 1rem;
}

.spread-info {
  text-align: center;
}
.spread-hint {
  font-size: 0.88rem;
  color: var(--color-text-dim);
  letter-spacing: 0.05em;
  min-height: 1.4em;
}

.reading-section {
  margin-top: 8px;
}

.reading-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 8px;
}

/* Transitions */
.fade-up-enter-active, .fade-up-leave-active { transition: all 0.4s ease; }
.fade-up-enter-from { opacity: 0; transform: translateY(16px); }
.fade-up-leave-to { opacity: 0; transform: translateY(-8px); }
</style>
