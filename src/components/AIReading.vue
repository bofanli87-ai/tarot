<template>
  <div class="ai-reading" :class="{ 'love-mode': loveMode }" ref="readingEl">
    <div v-if="!reading && !isStreaming && !error" class="reading-placeholder">
      <div class="placeholder-icon">{{ loveMode ? '♥' : '✦' }}</div>
      <p>翻开所有牌后，命运之语将在此显现…</p>
    </div>

    <div v-if="isStreaming && !reading" class="reading-loading">
      <div class="loading-dots">
        <span></span><span></span><span></span>
      </div>
      <p>{{ loveMode ? '玫瑰塔罗师正在感知能量…' : '命运之轮正在转动…' }}</p>
    </div>

    <div v-if="reading || isStreaming" class="reading-content">
      <div class="reading-header">
        <span class="reading-label">{{ loveMode ? '♥ 玫瑰塔罗解读' : '✦ 神秘塔罗解读' }}</span>
        <div v-if="isStreaming" class="streaming-indicator">
          <span class="dot"></span>
          <span class="stream-text">解读中</span>
        </div>
      </div>
      <div class="divider" :class="{ 'divider-love': loveMode }"></div>
      <p class="reading-text">{{ reading }}<span v-if="isStreaming" class="cursor-blink">|</span></p>
    </div>

    <div v-if="error" class="reading-error">
      <span>⚠ {{ error }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  reading: string
  isStreaming: boolean
  error: string
  loveMode?: boolean
}>()

const readingEl = ref<HTMLElement | null>(null)
defineExpose({ readingEl })
</script>

<style scoped>
.ai-reading {
  padding: 24px;
  border-radius: var(--radius-lg);
  background: rgba(22, 12, 42, 0.7);
  border: 1px solid var(--color-border);
  backdrop-filter: blur(10px);
  min-height: 120px;
  transition: border-color var(--transition-mid);
}
.ai-reading.love-mode {
  background: rgba(34, 12, 26, 0.7);
  border-color: var(--love-border);
}

.reading-placeholder, .reading-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: var(--color-text-dim);
  font-size: 0.9rem;
  text-align: center;
  padding: 16px;
}
.ai-reading.love-mode .reading-placeholder,
.ai-reading.love-mode .reading-loading {
  color: var(--love-text-dim);
}

.placeholder-icon {
  font-size: 2rem;
  animation: pulseGlow 2s ease infinite;
}

.loading-dots {
  display: flex;
  gap: 6px;
}
.loading-dots span {
  width: 8px; height: 8px;
  background: var(--color-gold);
  border-radius: 50%;
  animation: floatUp 1.2s ease infinite;
}
.ai-reading.love-mode .loading-dots span {
  background: var(--love-rose);
}
.loading-dots span:nth-child(2) { animation-delay: 0.2s; }
.loading-dots span:nth-child(3) { animation-delay: 0.4s; }

.reading-content { animation: fadeInUp 0.5s ease; }

.reading-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.reading-label {
  font-family: var(--font-heading);
  font-size: 0.85rem;
  color: var(--color-gold);
  letter-spacing: 0.1em;
}
.ai-reading.love-mode .reading-label { color: var(--love-rose); }

.streaming-indicator {
  display: flex;
  align-items: center;
  gap: 6px;
}
.dot {
  width: 7px; height: 7px;
  background: var(--color-purple);
  border-radius: 50%;
  animation: pulseGlow 1s ease infinite;
}
.ai-reading.love-mode .dot { background: var(--love-rose); }
.stream-text {
  font-size: 0.75rem;
  color: var(--color-text-dim);
  font-family: var(--font-body);
}

.divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--color-gold-dim), transparent);
  margin-bottom: 16px;
}
.divider-love {
  background: linear-gradient(90deg, transparent, var(--love-rose-dim), transparent);
}

.reading-text {
  font-family: var(--font-body);
  font-size: 0.95rem;
  color: var(--color-text);
  line-height: 1.9;
  white-space: pre-wrap;
}
.ai-reading.love-mode .reading-text { color: var(--love-text); }

.cursor-blink {
  animation: pulseGlow 0.8s ease infinite;
  color: var(--color-gold);
  margin-left: 1px;
}

.reading-error {
  color: #e07b2a;
  font-size: 0.9rem;
  text-align: center;
  padding: 12px;
}
</style>
