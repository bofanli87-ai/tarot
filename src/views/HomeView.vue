<template>
  <div class="home-view">
    <StarCanvas />
    <div class="home-content">
      <!-- Logo & Title -->
      <div class="home-hero anim-fade-up">
        <div class="sigil">✦</div>
        <h1 class="site-title gold-shine">MysticTarot</h1>
        <p class="site-subtitle">神&ensp;秘&ensp;塔&ensp;罗</p>
        <p class="site-desc">在星辰的指引下，揭开命运的面纱</p>
        <div class="divider"></div>
      </div>

      <!-- Entry Cards -->
      <div class="entry-cards anim-fade-up anim-delay-2">
        <!-- General Reading -->
        <div class="entry-card entry-general" @click="router.push('/reading')">
          <div class="entry-icon">🌙</div>
          <div class="entry-body">
            <h2>通用占卜</h2>
            <p>单张指引 · 三张牌阵</p>
            <p class="entry-sub">探索人生、事业、未来的神秘指引</p>
          </div>
          <div class="entry-arrow">›</div>
        </div>

        <!-- Love Reading -->
        <div class="entry-card entry-love" @click="router.push('/love')">
          <div class="entry-icon">♥</div>
          <div class="entry-body">
            <h2>爱情专区</h2>
            <p>今日爱情 · 三张牌 · 缘分合盘 · 前任复合</p>
            <p class="entry-sub">洞悉感情深处，解读爱与羁绊的秘密</p>
          </div>
          <div class="entry-arrow love-arrow">›</div>
        </div>
      </div>

      <!-- History Link -->
      <div class="history-link anim-fade-up anim-delay-3">
        <button class="btn btn-ghost" @click="router.push('/history')">
          <span>📜</span> 查看历史记录
        </button>
      </div>

      <!-- Footer -->
      <footer class="home-footer anim-fade-up anim-delay-4">
        <p class="text-dim">✦ 塔罗解读仅供参考，请理性看待 ✦</p>
      </footer>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import StarCanvas from '../components/StarCanvas.vue'

const router = useRouter()
</script>

<style scoped>
.home-view {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
}

.home-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60px 20px 40px;
  gap: 32px;
  min-height: 100vh;
}

/* Hero */
.home-hero {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.sigil {
  font-size: 2.5rem;
  color: var(--color-gold);
  animation: rotateSlow 20s linear infinite;
  display: block;
  margin-bottom: 8px;
}

.site-title {
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 6vw, 4rem);
  letter-spacing: 0.12em;
  line-height: 1;
}

.site-subtitle {
  font-family: var(--font-heading);
  font-size: 1rem;
  letter-spacing: 0.6em;
  color: var(--color-text-dim);
  margin-top: 4px;
}

.site-desc {
  font-size: 0.9rem;
  color: var(--color-text-dim);
  letter-spacing: 0.08em;
  margin-top: 8px;
}

.divider {
  width: 200px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--color-gold-dim), transparent);
  margin-top: 16px;
}

/* Entry Cards */
.entry-cards {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: min(520px, 100%);
}

.entry-card {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 22px 24px;
  border-radius: var(--radius-lg);
  cursor: pointer;
  transition: all var(--transition-mid);
  position: relative;
  overflow: hidden;
}
.entry-card::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity var(--transition-mid);
}
.entry-card:hover::before { opacity: 1; }

.entry-general {
  background: linear-gradient(135deg, rgba(42, 16, 80, 0.9), rgba(26, 10, 46, 0.95));
  border: 1px solid var(--color-border);
  box-shadow: 0 4px 20px rgba(0,0,0,0.4);
}
.entry-general::before {
  background: linear-gradient(135deg, rgba(155,89,182,0.1), transparent);
}
.entry-general:hover {
  transform: translateY(-3px);
  box-shadow: var(--glow-purple), 0 8px 30px rgba(0,0,0,0.5);
  border-color: rgba(155, 89, 182, 0.4);
}

.entry-love {
  background: linear-gradient(135deg, rgba(80, 20, 50, 0.9), rgba(45, 15, 34, 0.95));
  border: 1px solid var(--love-border);
  box-shadow: 0 4px 20px rgba(0,0,0,0.4);
}
.entry-love::before {
  background: linear-gradient(135deg, rgba(196,120,138,0.1), transparent);
}
.entry-love:hover {
  transform: translateY(-3px);
  box-shadow: var(--glow-rose), 0 8px 30px rgba(0,0,0,0.5);
  border-color: rgba(196, 120, 138, 0.4);
}

.entry-icon {
  font-size: 2.2rem;
  flex-shrink: 0;
  filter: drop-shadow(0 0 8px rgba(255,255,255,0.3));
}

.entry-body {
  flex: 1;
}
.entry-body h2 {
  font-size: 1.15rem;
  margin-bottom: 2px;
}
.entry-general .entry-body h2 { color: var(--color-gold); }
.entry-love .entry-body h2 { color: var(--love-rose-light); }
.entry-body p {
  font-size: 0.82rem;
  color: var(--color-text-dim);
  font-family: var(--font-body);
}
.entry-sub {
  font-size: 0.75rem !important;
  margin-top: 3px;
  opacity: 0.7;
}

.entry-arrow {
  font-size: 1.6rem;
  color: var(--color-gold-dim);
  transition: transform var(--transition-fast);
}
.love-arrow { color: var(--love-rose-dim); }
.entry-card:hover .entry-arrow { transform: translateX(4px); }

/* History */
.history-link {
  text-align: center;
}

/* Footer */
.home-footer {
  text-align: center;
  padding-top: 8px;
  font-size: 0.78rem;
}
</style>
