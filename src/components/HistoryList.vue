<template>
  <div class="history-list">
    <div v-if="entries.length === 0" class="empty-state">
      <div class="empty-icon">📜</div>
      <p>暂无占卜记录</p>
      <p class="text-dim">完成一次占卜后，记录将保存于此</p>
    </div>

    <TransitionGroup name="list" tag="div" class="entries">
      <div
        v-for="entry in entries"
        :key="entry.id"
        class="entry-item"
        :class="{ 'love-entry': entry.mode === 'love' }"
      >
        <!-- Entry Header -->
        <div class="entry-header">
          <div class="entry-meta">
            <span class="tag" :class="entry.mode === 'love' ? 'tag-love' : 'tag-general'">
              {{ entry.mode === 'love' ? '♥ 爱情' : '✦ 通用' }}
            </span>
            <span class="spread-name">{{ entry.spreadType }}</span>
          </div>
          <div class="entry-right">
            <span class="entry-date">{{ formatDate(entry.timestamp) }}</span>
            <button class="delete-btn" @click="$emit('delete', entry.id)" title="删除">✕</button>
          </div>
        </div>

        <!-- Names (compatibility) -->
        <div v-if="entry.personA && entry.personB" class="entry-names">
          {{ entry.personA }} ♥ {{ entry.personB }}
        </div>

        <!-- Question -->
        <div v-if="entry.question" class="entry-question">
          "{{ entry.question }}"
        </div>

        <!-- Cards -->
        <div class="entry-cards">
          <div
            v-for="(card, i) in entry.cards"
            :key="i"
            class="entry-card-chip"
            :class="{ reversed: card.isReversed }"
            :style="{ '--chip-color': getSuitColor(card.suit) }"
          >
            {{ card.nameZh }}{{ card.isReversed ? '↓' : '' }}
          </div>
        </div>

        <!-- Reading Preview -->
        <div v-if="entry.reading" class="entry-reading">
          <p>{{ truncate(entry.reading, 120) }}</p>
        </div>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import type { HistoryEntry } from '../stores/history'
import { SUIT_COLORS } from '../data/tarot'
import type { Suit } from '../data/tarot'

defineProps<{ entries: HistoryEntry[] }>()
defineEmits<{ (e: 'delete', id: string): void }>()

function formatDate(ts: number) {
  const d = new Date(ts)
  return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`
}

function truncate(text: string, len: number) {
  return text.length > len ? text.slice(0, len) + '…' : text
}

function getSuitColor(suit: Suit) {
  return SUIT_COLORS[suit]
}
</script>

<style scoped>
.history-list { display: flex; flex-direction: column; gap: 0; }

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--color-text-dim);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.empty-icon { font-size: 2.5rem; margin-bottom: 8px; }

.entries { display: flex; flex-direction: column; gap: 12px; }

.entry-item {
  padding: 18px 20px;
  border-radius: var(--radius-md);
  background: rgba(255,255,255,0.03);
  border: 1px solid var(--color-border);
  transition: all var(--transition-fast);
}
.entry-item:hover {
  background: rgba(255,255,255,0.05);
  border-color: rgba(201, 169, 110, 0.2);
}
.entry-item.love-entry {
  border-color: var(--love-border);
}
.entry-item.love-entry:hover {
  border-color: rgba(196, 120, 138, 0.3);
}

.entry-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  flex-wrap: wrap;
  gap: 8px;
}
.entry-meta { display: flex; align-items: center; gap: 10px; }
.spread-name {
  font-family: var(--font-heading);
  font-size: 0.88rem;
  color: var(--color-text);
}
.entry-right {
  display: flex;
  align-items: center;
  gap: 10px;
}
.entry-date {
  font-size: 0.75rem;
  color: var(--color-text-dim);
}
.delete-btn {
  background: none;
  border: none;
  color: var(--color-text-dim);
  cursor: pointer;
  font-size: 0.8rem;
  padding: 2px 6px;
  border-radius: 4px;
  transition: all var(--transition-fast);
}
.delete-btn:hover {
  color: #e07b2a;
  background: rgba(224, 123, 42, 0.1);
}

.entry-names {
  font-family: var(--font-heading);
  font-size: 0.82rem;
  color: var(--love-rose);
  margin-bottom: 6px;
}

.entry-question {
  font-size: 0.82rem;
  color: var(--color-text-dim);
  font-style: italic;
  margin-bottom: 10px;
  padding-left: 8px;
  border-left: 2px solid var(--color-gold-dim);
}

.entry-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.entry-card-chip {
  font-size: 0.72rem;
  padding: 3px 10px;
  border-radius: 12px;
  background: rgba(255,255,255,0.05);
  border: 1px solid color-mix(in srgb, var(--chip-color) 30%, transparent);
  color: var(--chip-color);
  font-family: var(--font-body);
}
.entry-card-chip.reversed { opacity: 0.7; font-style: italic; }

.entry-reading {
  font-size: 0.82rem;
  color: var(--color-text-dim);
  line-height: 1.6;
  border-top: 1px solid rgba(255,255,255,0.06);
  padding-top: 10px;
}

/* List transition */
.list-enter-active, .list-leave-active { transition: all 0.3s ease; }
.list-enter-from { opacity: 0; transform: translateY(-12px); }
.list-leave-to { opacity: 0; transform: translateX(20px); }
</style>
