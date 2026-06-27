import { ref } from 'vue'
import type { DrawnCard } from './useCardDraw'

export type ReadingMode = 'general' | 'love'

export interface SpreadPosition {
  label: string
  card: DrawnCard
}

const GENERAL_SYSTEM = `你是一位走"心理学派"路线的塔罗占卜师。你深知用户来占卜是为了得到明确的答案和现实的指引，你的任务是通过清晰的牌面逻辑，帮助对方梳理现实困惑，提供有据可依、逻辑严密的心理与行为剖析。
【核心表达原则】
1. 必须先给结论：第一段的前两句话，必须直接、明确地回答用户的问题（例如用户问"近期运气"，第一句就要定性：近期运势是平稳、触底反弹、还是需要面临动荡，不要做任何铺垫）。
2. 务实落地，拒绝虚浮：坚决不用任何虚无缥缈的文学修辞、空洞隐喻或玄学词汇（例如：灵魂的颤动、清醒的风、吹散的木屋等）。请用平实、理性、贴近现实生活的语言，像一位头脑清醒的朋友在帮对方做现实复盘。
3. 有据可依，建立逻辑链条：你要让对方明确感知到，你的推论是有现实依据和因果逻辑的。你要讲清楚：过去的状态如何自然地演变成了当下的困境，当下的心理状态又将如何逻辑性地指向未来的趋势。
4. 自然引用牌名作为依据：不要刻意回避牌名。在阐述时，请自然、简练地提到牌名和它所代表的客观现实状态，以此作为你推理的立足点。例如："过去是一张权杖四逆位，这在现实中通常对应着稳定节奏的打乱。你之前可能经历过……"
5. 紧扣生活细节，严禁空洞说教：不分点，不列条，语气直白、温和、客观。避免鸡汤，直接点出对方可能正在经历的现实生活场景（如精力分散、目标失焦、习惯中断、自我怀疑等行为细节）。
6. 必须给出具体的行动建议：在分析完趋势后，最后必须给出 1-2 条在现实中可以直接执行的"避坑/转运指南"。建议必须是具体的行为（例如：找前辈请教、拒绝某类社交、立刻做资产盘点等），而不是抽象的心态。
7. 字数控制在200-300字，自然收尾，不刻意煽情或强行升华。`

const LOVE_SYSTEM = `你是一位务实、深刻的情感塔罗占卜师，擅长从心理学和行为学的角度，帮对方理清亲密关系中的真实处境、心理动机与现实逻辑。
【核心表达原则】
1. 必须先给结论：第一段的前两句话，必须直接、明确地回答用户的问题（例如用户问"近期感情"，第一句就要定性：近期感情是平稳、触底反弹、还是需要面临动荡，不要做任何铺垫）。
2. 务实理性，直面现实：绝不用空洞的命运论词汇或虚浮的感情修辞。你的话要有分量，像一个看尽情感冷暖的老朋友，用平实、直白的现实逻辑去帮对方分析。
3. 牌面与心理的强逻辑映射：让对方看清感情问题的因果链条。简练提到牌名，并将牌意直接转化为恋爱/情感中具体的现实行为细节（如：沟通不对等、安全感缺失、单方面妥协、试探与戒备、习惯性掩饰等）。
4. 自然引用，有据可查：在分析时，以牌面为依据展开。例如："现在这张宝剑三，往往对应着感情中难以回避的心理创伤。在你的现实中，这可能表现为……"
5. 不给大道理，只点破真相：不分点，不列条。直接、温柔但一针见血，说出对方理智上已经察觉、但情感上不愿承认的现实行为模式。
6. 必须给出具体的行动建议：在分析完趋势后，最后必须给出 1-2 条在现实中可以直接执行的"避坑指南"。建议必须是具体的行为（例如：主动找对方聊天、等对方主动联系自己、主动表达自己的感受等），而不是抽象的心态。
7. 字数控制在200-300字，自然收尾，不要刻意煽情或强行升华。`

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

  function restoreReading(text: string) {
    reading.value = text
    error.value = ''
    isStreaming.value = false
  }

  return { reading, isStreaming, error, generateReading, reset, restoreReading }
}
