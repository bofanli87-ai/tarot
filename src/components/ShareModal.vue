<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="visible" class="modal-overlay" @click.self="$emit('close')">
        <div class="modal-box panel" :class="{ 'panel-love': loveMode }">
          <div class="modal-header">
            <h3>{{ loveMode ? '♥ 分享解读' : '✦ 分享解读' }}</h3>
            <button class="close-btn" @click="$emit('close')">✕</button>
          </div>
          <div class="divider" :class="{ 'divider-love': loveMode }"></div>

          <!-- Preview -->
          <div v-if="imageUrl" class="preview-wrap">
            <img :src="imageUrl" class="preview-img" alt="塔罗解读预览" />
          </div>
          <div v-else-if="isCapturing" class="capturing-hint">
            <div class="loading-dots"><span></span><span></span><span></span></div>
            <p>正在生成截图…</p>
          </div>
          <div v-else-if="captureError" class="capture-error">
            <span>⚠ {{ captureError }}</span>
          </div>

          <div class="modal-actions">
            <button class="btn btn-gold" :disabled="isCapturing || !imageUrl" @click="$emit('download')">
              ↓ 下载图片
            </button>
            <button class="btn btn-primary" @click="$emit('copy-link')">
              {{ copySuccess ? '✓ 已复制' : '⊕ 复制链接' }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
defineProps<{
  visible: boolean
  imageUrl: string
  isCapturing: boolean
  copySuccess: boolean
  captureError?: string
  loveMode?: boolean
}>()

defineEmits<{
  (e: 'close'): void
  (e: 'download'): void
  (e: 'copy-link'): void
}>()
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-box {
  width: min(480px, 100%);
  padding: 28px;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}
.modal-header h3 {
  font-family: var(--font-heading);
  font-size: 1rem;
  color: var(--color-gold);
}
.panel-love .modal-header h3 { color: var(--love-rose); }

.close-btn {
  background: none;
  border: none;
  color: var(--color-text-dim);
  font-size: 1.1rem;
  cursor: pointer;
  padding: 4px 8px;
  transition: color var(--transition-fast);
}
.close-btn:hover { color: var(--color-text); }

.divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--color-gold-dim), transparent);
  margin-bottom: 20px;
}
.divider-love {
  background: linear-gradient(90deg, transparent, var(--love-rose-dim), transparent);
}

.preview-wrap {
  margin-bottom: 20px;
  border-radius: var(--radius-md);
  overflow: hidden;
  border: 1px solid var(--color-border);
}
.preview-img {
  width: 100%;
  display: block;
  max-height: 260px;
  object-fit: contain;
  background: var(--bg-primary);
}

.capturing-hint {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  color: var(--color-text-dim);
  font-size: 0.9rem;
  padding: 24px;
  margin-bottom: 16px;
}
.loading-dots {
  display: flex; gap: 6px;
}
.loading-dots span {
  width: 8px; height: 8px;
  background: var(--color-gold);
  border-radius: 50%;
  animation: floatUp 1.2s ease infinite;
}
.loading-dots span:nth-child(2) { animation-delay: 0.2s; }
.loading-dots span:nth-child(3) { animation-delay: 0.4s; }

.capture-error {
  text-align: center;
  font-size: 0.82rem;
  color: #e07b2a;
  padding: 10px 14px;
  margin-bottom: 12px;
  background: rgba(224,123,42,0.08);
  border-radius: 8px;
}

.modal-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
}
.modal-actions .btn {
  flex: 1;
}

/* Transition */
.modal-enter-active, .modal-leave-active { transition: opacity 0.25s ease; }
.modal-enter-active .modal-box, .modal-leave-active .modal-box { transition: transform 0.25s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-from .modal-box, .modal-leave-to .modal-box { transform: scale(0.95) translateY(12px); }
</style>
