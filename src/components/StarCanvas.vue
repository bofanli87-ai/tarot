<template>
  <canvas ref="canvasRef" class="star-canvas" :class="{ 'love-mode': loveMode }" />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = defineProps<{ loveMode?: boolean }>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
let animFrameId = 0
let particles: Particle[] = []

interface Particle {
  x: number; y: number; r: number
  vx: number; vy: number
  alpha: number; alphaDir: number
  twinkleSpeed: number
  color: string
  isHeart?: boolean
}

function createParticles(w: number, h: number) {
  particles = []
  const count = Math.floor((w * h) / 6000)
  const colors = props.loveMode
    ? ['#f0c0d0', '#e8a0b0', '#c4788a', '#f5d0e0', '#ffffff']
    : ['#ffffff', '#e8e0ff', '#c9a96e', '#9b59b6', '#d4c5f0']

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.8 + 0.3,
      vx: (Math.random() - 0.5) * 0.12, vy: (Math.random() - 0.5) * 0.12,
      alpha: Math.random() * 0.7 + 0.1,
      alphaDir: Math.random() > 0.5 ? 1 : -1,
      twinkleSpeed: Math.random() * 0.008 + 0.003,
      color: colors[Math.floor(Math.random() * colors.length)],
      isHeart: props.loveMode && Math.random() < 0.04
    })
  }
}

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.beginPath()
  ctx.moveTo(0, -size * 0.3)
  ctx.bezierCurveTo(size * 0.5, -size, size, -size * 0.3, size * 0.5, size * 0.2)
  ctx.bezierCurveTo(size * 0.3, size * 0.5, 0, size * 0.7, 0, size * 0.7)
  ctx.bezierCurveTo(0, size * 0.7, -size * 0.3, size * 0.5, -size * 0.5, size * 0.2)
  ctx.bezierCurveTo(-size, -size * 0.3, -size * 0.5, -size, 0, -size * 0.3)
  ctx.closePath()
  ctx.restore()
}

function animate() {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d')!
  const w = canvas.width, h = canvas.height

  ctx.clearRect(0, 0, w, h)

  for (const p of particles) {
    p.x += p.vx; p.y += p.vy
    if (p.x < 0) p.x = w
    if (p.x > w) p.x = 0
    if (p.y < 0) p.y = h
    if (p.y > h) p.y = 0

    p.alpha += p.alphaDir * p.twinkleSpeed
    if (p.alpha >= 0.9) p.alphaDir = -1
    if (p.alpha <= 0.05) p.alphaDir = 1

    ctx.save()
    ctx.globalAlpha = p.alpha
    ctx.fillStyle = p.color

    if (p.isHeart) {
      drawHeart(ctx, p.x, p.y, p.r * 2)
      ctx.fill()
    } else {
      ctx.beginPath()
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
      ctx.fill()
      if (p.r > 1.2) {
        ctx.globalAlpha = p.alpha * 0.25
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.restore()
  }

  animFrameId = requestAnimationFrame(animate)
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas) return
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  createParticles(canvas.width, canvas.height)
}

onMounted(() => {
  resize()
  animate()
  window.addEventListener('resize', resize)
})

onUnmounted(() => {
  cancelAnimationFrame(animFrameId)
  window.removeEventListener('resize', resize)
})

watch(() => props.loveMode, () => {
  const canvas = canvasRef.value
  if (canvas) createParticles(canvas.width, canvas.height)
})
</script>

<style scoped>
.star-canvas {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background: radial-gradient(ellipse at 30% 20%, #2a0a4a 0%, #0d0820 45%, #060412 100%);
}
.star-canvas.love-mode {
  background: radial-gradient(ellipse at 30% 20%, #3d0a28 0%, #1a0818 45%, #0d0410 100%);
}
</style>
