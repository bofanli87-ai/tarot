<template>
  <div class="history-view">
    <StarCanvas />
    <div class="history-content">
      <!-- Header -->
      <div class="history-header anim-fade-up">
        <button class="btn btn-ghost back-btn" @click="router.push('/')">‹ 返回</button>
        <h2 class="page-title gold-shine">占卜历史</h2>
        <button
          v-if="historyStore.entries.length > 0"
          class="btn btn-ghost clear-btn"
          @click="confirmClear"
        >
          清空
        </button>
        <div v-else style="width: 60px"></div>
      </div>

      <!-- Filter tabs -->
      <div v-if="historyStore.entries.length > 0" class="filter-tabs anim-fade-up anim-delay-1">
        <button
          v-for="tab in TABS"
          :key="tab.id"
          class="tab-btn"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          {{ tab.label }}
          <span class="tab-count">{{ tabCount(tab.id) }}</span>
        </button>
      </div>

      <!-- List -->
      <div class="list-wrap anim-fade-up anim-delay-2">
        <HistoryList
          :entries="filteredEntries"
          @delete="historyStore.removeEntry"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import StarCanvas from '../components/StarCanvas.vue'
import HistoryList from '../components/HistoryList.vue'
import { useHistoryStore } from '../stores/history'

const router = useRouter()
const historyStore = useHistoryStore()

const TABS = [
  { id: 'all', label: '全部' },
  { id: 'general', label: '✦ 通用' },
  { id: 'love', label: '♥ 爱情' }
]

const activeTab = ref('all')

const filteredEntries = computed(() => {
  if (activeTab.value === 'all') return historyStore.entries
  return historyStore.entries.filter(e => e.mode === activeTab.value)
})

function tabCount(tabId: string) {
  if (tabId === 'all') return historyStore.entries.length
  return historyStore.entries.filter(e => e.mode === tabId).length
}

function confirmClear() {
  if (confirm('确认清空所有占卜记录吗？此操作不可撤销。')) {
    historyStore.clearAll()
  }
}
</script>

<style scoped>
.history-view {
  min-height: 100vh;
  position: relative;
}

.history-content {
  position: relative;
  z-index: 1;
  max-width: 720px;
  margin: 0 auto;
  padding: 20px 20px 60px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.history-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 8px;
}
.page-title { font-size: 1.3rem; letter-spacing: 0.1em; }
.back-btn, .clear-btn { font-size: 0.85rem; padding: 8px 16px; }
.clear-btn:hover { color: #e07b2a !important; border-color: rgba(224, 123, 42, 0.3) !important; }

.filter-tabs {
  display: flex;
  gap: 8px;
}
.tab-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 7px 16px;
  border-radius: 20px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  color: var(--color-text-dim);
  font-family: var(--font-body);
  font-size: 0.85rem;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.tab-btn:hover, .tab-btn.active {
  background: rgba(201, 169, 110, 0.1);
  border-color: var(--color-gold-dim);
  color: var(--color-gold);
}
.tab-count {
  background: rgba(255,255,255,0.1);
  border-radius: 10px;
  padding: 1px 6px;
  font-size: 0.72rem;
  min-width: 20px;
  text-align: center;
}
</style>
