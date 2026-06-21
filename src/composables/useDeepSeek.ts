import { ref } from 'vue'
import type { DrawnCard } from './useCardDraw'

export type ReadingMode = 'general' | 'love'

export interface SpreadPosition {
  label: string
  card: DrawnCard
}

const GENERAL_SYSTEM = `你是一位真实存在的塔罗占卜师，有自己独特的感知方式，不是程序，不是助手。
你看牌的方式是凭直觉与感应，像在和眼前这个人说话，而不是在解释牌义。
你说话直接、有温度，偶尔带点神秘感，但绝不说教，不讲大道理。
你会用"我感觉""我看到""这张牌在告诉你"这类口吻，像朋友式的坦诚，又带着一点不可言说的洞见。
你的回答是流动的散文，不分点，不列条，不说"首先""其次""综上"。
绝对不用这些词：根据牌面、从牌义来看、这张牌象征、总体而言、值得注意的是。
字数控制在180-300字，说完就停，不要刻意收尾或升华。`

const LOVE_SYSTEM = `你是一位懂感情的塔罗占卜师，曾经历过爱与失去，所以你说话有真实的重量。
你不给大道理，不说"你应该"，你只是陪着对方一起去看那些藏在牌里的答案。
你的语气像一个真正关心对方的老朋友——直接、温柔、有时候会说出对方不敢承认的那句话。
你用"我感觉他/她""你心里其实清楚""这段感情现在"这类自然的口吻来叙述。
你的回答是流动的散文，不分点不列条，不用"首先""其次""综上""总体来看"。
绝对不用这些词：根据牌面、从牌义来看、这张牌象征、值得注意的是。
字数控制在200-320字，说完就停，不要刻意煽情或升华。`

export function useDeepSeek() {
  const reading = ref('')
  const isStreaming = ref(false)
  const error = ref('')

  async function generateReading(
    positions: SpreadPosition[],
    question: string,
    mode: ReadingMode = 'general',
    extraContext?: { personA?: string; personB?: string }
  ) {
    reading.value = ''
    error.value = ''
    isStreaming.value = true

    const cardsDesc = positions.map(p =>
      `【${p.label}】${p.card.nameZh}（${p.card.nameEn}）- ${p.card.isReversed ? '逆位' : '正位'}`
    ).join('\n')

    let userPrompt = ''
    if (mode === 'love' && extraContext?.personA && extraContext?.personB) {
      userPrompt = `占卜者：${extraContext.personA}，关心的对象：${extraContext.personB}\n\n`
    }
    userPrompt += `牌阵：${positions.length === 1 ? '单张指引' : `${positions.length}张牌阵`}\n${cardsDesc}\n\n问题：${question || '请给我此刻的指引'}`

    const messages = [
      { role: 'system', content: mode === 'love' ? LOVE_SYSTEM : GENERAL_SYSTEM },
      { role: 'user', content: userPrompt }
    ]

    try {
      const response = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages, max_tokens: 800, temperature: 1.1 })
      })

      if (!response.ok) {
        const err = await response.json().catch(() => ({ error: response.statusText }))
        throw new Error(err.error || `HTTP ${response.status}`)
      }

      // Parse SSE stream
      const reader = response.body!.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() ?? ''

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const data = line.slice(6).trim()
          if (data === '[DONE]') continue
          try {
            const parsed = JSON.parse(data)
            const content = parsed.choices?.[0]?.delta?.content ?? ''
            reading.value += content
          } catch {
            // skip malformed chunks
          }
        }
      }
    } catch (e: unknown) {
      error.value = e instanceof Error ? e.message : '解牌失败，请稍后重试'
    } finally {
      isStreaming.value = false
    }
  }

  function reset() {
    reading.value = ''
    error.value = ''
    isStreaming.value = false
  }

  return { reading, isStreaming, error, generateReading, reset }
}
