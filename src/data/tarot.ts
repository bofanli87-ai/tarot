export type Suit = 'major' | 'cups' | 'wands' | 'swords' | 'pentacles'

export interface TarotCard {
  id: number
  nameEn: string
  nameZh: string
  suit: Suit
  number: number | string
  keywords: string[]
  upright: string
  reversed: string
  symbol: string // SVG path or emoji key
  romanNumeral?: string
}

export const TAROT_CARDS: TarotCard[] = [
  // ── Major Arcana (22) ──────────────────────────────────────
  {
    id: 0, nameEn: 'The Fool', nameZh: '愚者', suit: 'major', number: 0,
    romanNumeral: '0',
    keywords: ['新开始', '冒险', '纯真', '自由'],
    upright: '新旅程开始，充满热情与好奇，无所畏惧地踏入未知，象征纯粹的自由与可能性。',
    reversed: '鲁莽冲动，缺乏计划，忽视风险，可能因天真而受到伤害。',
    symbol: 'fool'
  },
  {
    id: 1, nameEn: 'The Magician', nameZh: '魔术师', suit: 'major', number: 1,
    romanNumeral: 'I',
    keywords: ['意志力', '创造', '技能', '行动'],
    upright: '你拥有实现目标所需的一切，意志、技巧与资源齐备，是行动与创造的最佳时机。',
    reversed: '操纵、欺骗或资源浪费，能力未被充分发挥，或有人正在愚弄你。',
    symbol: 'magician'
  },
  {
    id: 2, nameEn: 'The High Priestess', nameZh: '女祭司', suit: 'major', number: 2,
    romanNumeral: 'II',
    keywords: ['直觉', '神秘', '内在智慧', '潜意识'],
    upright: '倾听内心的声音，相信直觉，有未揭示的秘密正在等待你去发现。',
    reversed: '压抑直觉，忽视内心感受，秘密被揭露，或与自身脱节。',
    symbol: 'priestess'
  },
  {
    id: 3, nameEn: 'The Empress', nameZh: '女皇', suit: 'major', number: 3,
    romanNumeral: 'III',
    keywords: ['丰盛', '母性', '创造力', '自然'],
    upright: '丰收与繁荣，母性的滋养，创意与美感充盈，事业感情均有好消息。',
    reversed: '创造受阻，过度依赖他人，或忽视了对自己的照顾。',
    symbol: 'empress'
  },
  {
    id: 4, nameEn: 'The Emperor', nameZh: '皇帝', suit: 'major', number: 4,
    romanNumeral: 'IV',
    keywords: ['权威', '稳定', '父性', '秩序'],
    upright: '建立秩序与稳定，以理性和权威掌控局面，是领导力与保护的象征。',
    reversed: '专横、控制欲过强，或缺乏纪律，权威崩塌。',
    symbol: 'emperor'
  },
  {
    id: 5, nameEn: 'The Hierophant', nameZh: '教皇', suit: 'major', number: 5,
    romanNumeral: 'V',
    keywords: ['传统', '信仰', '导师', '制度'],
    upright: '遵循传统与惯例，寻求精神指引，或通过正规渠道解决问题。',
    reversed: '打破规则，反叛传统，或虚伪的权威与错误的信仰。',
    symbol: 'hierophant'
  },
  {
    id: 6, nameEn: 'The Lovers', nameZh: '恋人', suit: 'major', number: 6,
    romanNumeral: 'VI',
    keywords: ['爱情', '选择', '和谐', '价值观'],
    upright: '深刻的感情连接，面临重要选择，价值观与内心的和谐统一。',
    reversed: '关系失衡，价值观冲突，错误的选择或感情危机。',
    symbol: 'lovers'
  },
  {
    id: 7, nameEn: 'The Chariot', nameZh: '战车', suit: 'major', number: 7,
    romanNumeral: 'VII',
    keywords: ['意志', '胜利', '控制', '前进'],
    upright: '以强大的意志力克服障碍，向着目标勇往直前，胜利近在眼前。',
    reversed: '失去控制，方向迷失，或过于强硬导致事与愿违。',
    symbol: 'chariot'
  },
  {
    id: 8, nameEn: 'Strength', nameZh: '力量', suit: 'major', number: 8,
    romanNumeral: 'VIII',
    keywords: ['勇气', '耐心', '内在力量', '温柔'],
    upright: '以温柔和爱心驾驭内在的野性，真正的力量来自内心，而非蛮力。',
    reversed: '怀疑自己，被恐惧压倒，或过度压抑内心冲动。',
    symbol: 'strength'
  },
  {
    id: 9, nameEn: 'The Hermit', nameZh: '隐士', suit: 'major', number: 9,
    romanNumeral: 'IX',
    keywords: ['独处', '内省', '智慧', '寻找'],
    upright: '需要独处与内省，在安静中寻找内在智慧，是精神成长的重要时期。',
    reversed: '过度孤立，拒绝帮助，或迷失在内省中无法自拔。',
    symbol: 'hermit'
  },
  {
    id: 10, nameEn: 'Wheel of Fortune', nameZh: '命运之轮', suit: 'major', number: 10,
    romanNumeral: 'X',
    keywords: ['命运', '转折', '循环', '机遇'],
    upright: '命运的转折点，好运即将到来，接受生命的循环与变化。',
    reversed: '运气不佳，抗拒变化，或被命运的漩涡所困。',
    symbol: 'wheel'
  },
  {
    id: 11, nameEn: 'Justice', nameZh: '正义', suit: 'major', number: 11,
    romanNumeral: 'XI',
    keywords: ['公正', '平衡', '因果', '真相'],
    upright: '公平与正义得以伸张，因果法则发挥作用，诚实面对真相。',
    reversed: '不公正、偏见，或逃避应有的责任与后果。',
    symbol: 'justice'
  },
  {
    id: 12, nameEn: 'The Hanged Man', nameZh: '倒吊人', suit: 'major', number: 12,
    romanNumeral: 'XII',
    keywords: ['暂停', '牺牲', '换角度', '等待'],
    upright: '暂时放下，以全新角度看待问题，有时候放弃控制反而带来启示。',
    reversed: '无谓的牺牲，拖延不决，或拒绝从不同角度思考问题。',
    symbol: 'hangedman'
  },
  {
    id: 13, nameEn: 'Death', nameZh: '死神', suit: 'major', number: 13,
    romanNumeral: 'XIII',
    keywords: ['转化', '结束', '新生', '蜕变'],
    upright: '一个阶段结束，为新的开始让路，深刻的转化与蜕变正在发生。',
    reversed: '抗拒改变，停滞不前，或过于执着于已经结束的事物。',
    symbol: 'death'
  },
  {
    id: 14, nameEn: 'Temperance', nameZh: '节制', suit: 'major', number: 14,
    romanNumeral: 'XIV',
    keywords: ['平衡', '耐心', '调和', '中庸'],
    upright: '保持平衡与节制，耐心地调和各方力量，找到生活的中庸之道。',
    reversed: '极端与过度，失衡状态，或无法在不同方面找到协调。',
    symbol: 'temperance'
  },
  {
    id: 15, nameEn: 'The Devil', nameZh: '恶魔', suit: 'major', number: 15,
    romanNumeral: 'XV',
    keywords: ['束缚', '欲望', '阴暗面', '物质'],
    upright: '被物质欲望或不健康的关系所束缚，需要直面内心的阴暗面。',
    reversed: '解脱束缚，从上瘾或有害关系中解放出来，重获自由。',
    symbol: 'devil'
  },
  {
    id: 16, nameEn: 'The Tower', nameZh: '塔', suit: 'major', number: 16,
    romanNumeral: 'XVI',
    keywords: ['突变', '崩塌', '启示', '混乱'],
    upright: '突如其来的剧变打破旧有结构，虽然混乱，但为真正的重建清除了障碍。',
    reversed: '避免了灾难，或内心崩塌而非外在事件，延迟了必然的变化。',
    symbol: 'tower'
  },
  {
    id: 17, nameEn: 'The Star', nameZh: '星星', suit: 'major', number: 17,
    romanNumeral: 'XVII',
    keywords: ['希望', '疗愈', '灵感', '信念'],
    upright: '经历黑暗后，希望之光重现，疗愈与新生正在发生，保持信念。',
    reversed: '绝望、信心丧失，或对未来感到迷茫。',
    symbol: 'star'
  },
  {
    id: 18, nameEn: 'The Moon', nameZh: '月亮', suit: 'major', number: 18,
    romanNumeral: 'XVIII',
    keywords: ['幻觉', '恐惧', '直觉', '潜意识'],
    upright: '穿越迷雾与幻觉，不确定性笼罩，需要信任直觉而非理性。',
    reversed: '恐惧消散，困惑得到解答，或从压抑的潜意识中解放。',
    symbol: 'moon'
  },
  {
    id: 19, nameEn: 'The Sun', nameZh: '太阳', suit: 'major', number: 19,
    romanNumeral: 'XIX',
    keywords: ['喜悦', '成功', '活力', '光明'],
    upright: '喜悦、成功与活力充盈，一切都在阳光下繁荣生长，是最吉祥的牌之一。',
    reversed: '短暂的乌云遮蔽，过于乐观或自大，但好运依然存在。',
    symbol: 'sun'
  },
  {
    id: 20, nameEn: 'Judgement', nameZh: '审判', suit: 'major', number: 20,
    romanNumeral: 'XX',
    keywords: ['觉醒', '重生', '召唤', '宽恕'],
    upright: '精神觉醒与召唤，是时候原谅自己和他人，迎接人生的新阶段。',
    reversed: '拒绝觉醒，自我怀疑，或无法从过去中解脱出来。',
    symbol: 'judgement'
  },
  {
    id: 21, nameEn: 'The World', nameZh: '世界', suit: 'major', number: 21,
    romanNumeral: 'XXI',
    keywords: ['完成', '整合', '成就', '圆满'],
    upright: '一个重要循环圆满完成，获得全面的成功与整合，是完成与成就的象征。',
    reversed: '尚未完成，或对成功感到不满足，缺乏完整感。',
    symbol: 'world'
  },

  // ── Cups (圣杯) ──────────────────────────────────────────────
  {
    id: 22, nameEn: 'Ace of Cups', nameZh: '圣杯王牌', suit: 'cups', number: 1,
    keywords: ['爱的开始', '情感涌现', '直觉', '灵性'],
    upright: '爱情、友谊或创意的美好开端，情感之杯溢满，心灵向新的连接敞开。',
    reversed: '情感压抑，爱的机会错失，或内心封闭难以付出感情。',
    symbol: 'cups-ace'
  },
  {
    id: 23, nameEn: 'Two of Cups', nameZh: '圣杯二', suit: 'cups', number: 2,
    keywords: ['结合', '伴侣', '相互吸引', '协议'],
    upright: '两人之间美好的结合与相互吸引，无论是爱情还是合作，都有良好的互动。',
    reversed: '关系不平等，误解或冲突，伴侣间的不和谐。',
    symbol: 'cups-2'
  },
  {
    id: 24, nameEn: 'Three of Cups', nameZh: '圣杯三', suit: 'cups', number: 3,
    keywords: ['庆祝', '友谊', '团聚', '丰收'],
    upright: '欢乐的庆祝与聚会，友谊深厚，好消息值得分享，享受生活的喜悦。',
    reversed: '过度放纵，三角关系，或友谊出现裂痕。',
    symbol: 'cups-3'
  },
  {
    id: 25, nameEn: 'Four of Cups', nameZh: '圣杯四', suit: 'cups', number: 4,
    keywords: ['冷漠', '沉思', '错过', '不满足'],
    upright: '沉浸在冷漠或内省中，错过了眼前的机会，需要重新评估自己想要什么。',
    reversed: '走出冷漠，重新投入生活，开始珍视身边拥有的一切。',
    symbol: 'cups-4'
  },
  {
    id: 26, nameEn: 'Five of Cups', nameZh: '圣杯五', suit: 'cups', number: 5,
    keywords: ['失落', '悲伤', '遗憾', '失望'],
    upright: '因失去而悲伤，沉浸在遗憾中，但别忘了身后还有未曾失去的美好。',
    reversed: '走出悲伤，接受失去，将注意力转向仍然拥有的事物。',
    symbol: 'cups-5'
  },
  {
    id: 27, nameEn: 'Six of Cups', nameZh: '圣杯六', suit: 'cups', number: 6,
    keywords: ['怀旧', '童年', '纯真', '礼物'],
    upright: '怀念美好的过去，童年的纯真与单纯的快乐，旧人重现或来自过去的礼物。',
    reversed: '沉溺于过去，无法前进，或对过去抱有不切实际的美化。',
    symbol: 'cups-6'
  },
  {
    id: 28, nameEn: 'Seven of Cups', nameZh: '圣杯七', suit: 'cups', number: 7,
    keywords: ['幻想', '选择', '迷幻', '梦境'],
    upright: '面对太多选择而感到困惑，需要从幻想中回到现实，做出实际可行的决定。',
    reversed: '看清幻觉，务实地面对现实，做出清醒的选择。',
    symbol: 'cups-7'
  },
  {
    id: 29, nameEn: 'Eight of Cups', nameZh: '圣杯八', suit: 'cups', number: 8,
    keywords: ['离开', '寻找', '放弃', '追求'],
    upright: '离开不再满足的事物，踏上寻找更深意义的旅程，虽有失落但有所必要。',
    reversed: '害怕离开，或已离开后又回头，未能找到真正的满足。',
    symbol: 'cups-8'
  },
  {
    id: 30, nameEn: 'Nine of Cups', nameZh: '圣杯九', suit: 'cups', number: 9,
    keywords: ['满足', '幸福', '愿望成真', '享乐'],
    upright: '愿望成真，情感上的满足与幸福，享受生活带来的一切美好。',
    reversed: '自我放纵，物质满足但精神空虚，愿望实现但并不如预期。',
    symbol: 'cups-9'
  },
  {
    id: 31, nameEn: 'Ten of Cups', nameZh: '圣杯十', suit: 'cups', number: 10,
    keywords: ['家庭幸福', '情感圆满', '和谐', '永久喜悦'],
    upright: '家庭和谐、情感的终极圆满，是关于爱与幸福最美好的实现。',
    reversed: '家庭不和，或表面幸福掩盖内在问题，关系需要修复。',
    symbol: 'cups-10'
  },
  {
    id: 32, nameEn: 'Page of Cups', nameZh: '圣杯侍从', suit: 'cups', number: 'Page',
    keywords: ['创意', '梦想', '好奇', '情感消息'],
    upright: '带来情感或创意方面的好消息，充满梦幻色彩，以开放的心态接收惊喜。',
    reversed: '情绪化、不成熟，或创意受阻，沉溺在幻想而不付诸行动。',
    symbol: 'cups-page'
  },
  {
    id: 33, nameEn: 'Knight of Cups', nameZh: '圣杯骑士', suit: 'cups', number: 'Knight',
    keywords: ['浪漫', '魅力', '追求', '感性'],
    upright: '浪漫的追求者，以感性和魅力行动，跟随心的方向去追求梦想。',
    reversed: '情绪化、不稳定，或为爱所痴迷而失去理智。',
    symbol: 'cups-knight'
  },
  {
    id: 34, nameEn: 'Queen of Cups', nameZh: '圣杯王后', suit: 'cups', number: 'Queen',
    keywords: ['共情', '关怀', '直觉', '情感成熟'],
    upright: '以爱与同情心关怀他人，情感成熟、直觉敏锐，是心灵的守护者。',
    reversed: '情绪不稳，过度敏感，或给予太多而忽视自身需要。',
    symbol: 'cups-queen'
  },
  {
    id: 35, nameEn: 'King of Cups', nameZh: '圣杯国王', suit: 'cups', number: 'King',
    keywords: ['情感智慧', '平衡', '外交', '同情'],
    upright: '以智慧和同情心掌控情感，是成熟、稳重的情感领袖。',
    reversed: '情绪操控，或外表冷静内心压抑，未能诚实面对情感。',
    symbol: 'cups-king'
  },

  // ── Wands (权杖) ──────────────────────────────────────────────
  {
    id: 36, nameEn: 'Ace of Wands', nameZh: '权杖王牌', suit: 'wands', number: 1,
    keywords: ['灵感', '创意', '激情', '新项目'],
    upright: '创意与激情的火花点燃，新项目或冒险呼之欲出，充满活力的新开始。',
    reversed: '创意受阻，缺乏动力，或开始容易但难以持续。',
    symbol: 'wands-ace'
  },
  {
    id: 37, nameEn: 'Two of Wands', nameZh: '权杖二', suit: 'wands', number: 2,
    keywords: ['计划', '未来', '决策', '探索'],
    upright: '站在决策的十字路口，计划未来的宏图，探索更广阔世界的欲望。',
    reversed: '犹豫不决，害怕未知，或计划未能落实。',
    symbol: 'wands-2'
  },
  {
    id: 38, nameEn: 'Three of Wands', nameZh: '权杖三', suit: 'wands', number: 3,
    keywords: ['扩展', '远见', '等待结果', '进展'],
    upright: '已迈出第一步，现在等待努力的结果，扩展视野，远方有好消息。',
    reversed: '延迟与挫折，计划遇到障碍，或对未来过于保守。',
    symbol: 'wands-3'
  },
  {
    id: 39, nameEn: 'Four of Wands', nameZh: '权杖四', suit: 'wands', number: 4,
    keywords: ['庆典', '里程碑', '家园', '和谐'],
    upright: '庆祝一个重要的里程碑，家庭和谐温暖，值得好好欢庆的时刻。',
    reversed: '缺乏稳定感，或庆祝被推迟，家庭关系存在紧张。',
    symbol: 'wands-4'
  },
  {
    id: 40, nameEn: 'Five of Wands', nameZh: '权杖五', suit: 'wands', number: 5,
    keywords: ['竞争', '冲突', '混乱', '挑战'],
    upright: '面对竞争与挑战，需要在混乱中找到自己的位置，把冲突转化为成长。',
    reversed: '避免冲突，找到解决分歧的方法，或内心冲突终于化解。',
    symbol: 'wands-5'
  },
  {
    id: 41, nameEn: 'Six of Wands', nameZh: '权杖六', suit: 'wands', number: 6,
    keywords: ['胜利', '认可', '荣耀', '成功'],
    upright: '赢得了公众认可与成功，荣耀时刻到来，自信满满地站在聚光灯下。',
    reversed: '失去公众支持，或过于依赖他人的认可，自我怀疑。',
    symbol: 'wands-6'
  },
  {
    id: 42, nameEn: 'Seven of Wands', nameZh: '权杖七', suit: 'wands', number: 7,
    keywords: ['坚守', '防御', '挑战', '勇气'],
    upright: '站稳立场，勇敢捍卫自己的信念，即使面对多重挑战也不退缩。',
    reversed: '精疲力竭，放弃坚守，或过于防御而错失机会。',
    symbol: 'wands-7'
  },
  {
    id: 43, nameEn: 'Eight of Wands', nameZh: '权杖八', suit: 'wands', number: 8,
    keywords: ['迅速', '行动', '消息', '旅行'],
    upright: '事情迅速推进，好消息快速传来，行动力爆发，一切都在快速移动。',
    reversed: '延迟，阻碍，或过于急躁导致错误。',
    symbol: 'wands-8'
  },
  {
    id: 44, nameEn: 'Nine of Wands', nameZh: '权杖九', suit: 'wands', number: 9,
    keywords: ['坚韧', '警惕', '耐力', '接近终点'],
    upright: '虽然疲惫，但接近终点，保持警惕与坚韧，最后的挑战即将过去。',
    reversed: '偏执防御，或被过去的伤害阻碍前进，害怕再次受伤。',
    symbol: 'wands-9'
  },
  {
    id: 45, nameEn: 'Ten of Wands', nameZh: '权杖十', suit: 'wands', number: 10,
    keywords: ['重担', '责任', '压力', '付出'],
    upright: '承担了过多责任，感到沉重，需要学会分配任务或放下部分负担。',
    reversed: '卸下重担，学会委托，或终于从过度承担中解脱出来。',
    symbol: 'wands-10'
  },
  {
    id: 46, nameEn: 'Page of Wands', nameZh: '权杖侍从', suit: 'wands', number: 'Page',
    keywords: ['热情', '探索', '冒险', '消息'],
    upright: '充满热情的探索者，带来令人兴奋的消息，对新事物充满好奇。',
    reversed: '缺乏方向，冲动行事，或好主意难以付诸实践。',
    symbol: 'wands-page'
  },
  {
    id: 47, nameEn: 'Knight of Wands', nameZh: '权杖骑士', suit: 'wands', number: 'Knight',
    keywords: ['行动', '冒险', '冲劲', '魅力'],
    upright: '充满冲劲的行动者，大胆冒险，热情四射，以激情追求目标。',
    reversed: '鲁莽冲动，缺乏计划，或热情快速消退。',
    symbol: 'wands-knight'
  },
  {
    id: 48, nameEn: 'Queen of Wands', nameZh: '权杖王后', suit: 'wands', number: 'Queen',
    keywords: ['自信', '热情', '领导力', '独立'],
    upright: '充满自信与热情的领袖，独立而有感召力，激励他人发挥潜能。',
    reversed: '嫉妒、控制欲，或自我怀疑削弱了原本强大的力量。',
    symbol: 'wands-queen'
  },
  {
    id: 49, nameEn: 'King of Wands', nameZh: '权杖国王', suit: 'wands', number: 'King',
    keywords: ['远见', '领袖', '荣誉', '企业家'],
    upright: '富有远见的领袖，以热情与魅力实现宏伟目标，是创业者的象征。',
    reversed: '暴君式管理，或有远见却缺乏执行，傲慢与冲动。',
    symbol: 'wands-king'
  },

  // ── Swords (宝剑) ──────────────────────────────────────────────
  {
    id: 50, nameEn: 'Ace of Swords', nameZh: '宝剑王牌', suit: 'swords', number: 1,
    keywords: ['真相', '清晰', '突破', '智慧'],
    upright: '突破迷雾，以清晰的思维和真相斩断困惑，新的思维方式带来解放。',
    reversed: '混乱、欺骗，或滥用语言与思维的力量伤害他人。',
    symbol: 'swords-ace'
  },
  {
    id: 51, nameEn: 'Two of Swords', nameZh: '宝剑二', suit: 'swords', number: 2,
    keywords: ['僵局', '选择', '封闭', '平衡'],
    upright: '面临两难抉择，蒙住双眼逃避现实，需要打开心扉看清真相。',
    reversed: '信息过载，或终于面对了艰难的决定，僵局打破。',
    symbol: 'swords-2'
  },
  {
    id: 52, nameEn: 'Three of Swords', nameZh: '宝剑三', suit: 'swords', number: 3,
    keywords: ['心碎', '悲伤', '背叛', '痛苦'],
    upright: '心碎与痛苦，可能经历背叛、分离或失去，允许自己哭泣是愈合的开始。',
    reversed: '从痛苦中恢复，宽恕与愈合，走出心碎的阴影。',
    symbol: 'swords-3'
  },
  {
    id: 53, nameEn: 'Four of Swords', nameZh: '宝剑四', suit: 'swords', number: 4,
    keywords: ['休息', '恢复', '冥想', '暂停'],
    upright: '需要暂时退出，休养生息，在平静中恢复能量以便再次出发。',
    reversed: '无法休息，或过度休息导致停滞，需要重新振作。',
    symbol: 'swords-4'
  },
  {
    id: 54, nameEn: 'Five of Swords', nameZh: '宝剑五', suit: 'swords', number: 5,
    keywords: ['冲突', '失败', '自私', '无益的胜利'],
    upright: '即使赢了也失去了更多，在冲突中要思考胜利的代价是否值得。',
    reversed: '从冲突中走出，寻求和解，或认识到某场"胜利"其实是失败。',
    symbol: 'swords-5'
  },
  {
    id: 55, nameEn: 'Six of Swords', nameZh: '宝剑六', suit: 'swords', number: 6,
    keywords: ['过渡', '离开', '平静', '恢复'],
    upright: '离开动荡，驶向平静的水域，虽然未来仍有不确定，但正在好转。',
    reversed: '拒绝离开，或过渡过程困难重重，无法找到平静。',
    symbol: 'swords-6'
  },
  {
    id: 56, nameEn: 'Seven of Swords', nameZh: '宝剑七', suit: 'swords', number: 7,
    keywords: ['欺骗', '策略', '秘密行动', '逃脱'],
    upright: '需要谨慎行事，独自解决问题，但要注意是否有欺骗在周围发生。',
    reversed: '秘密暴露，或从欺骗中走出，诚实面对问题。',
    symbol: 'swords-7'
  },
  {
    id: 57, nameEn: 'Eight of Swords', nameZh: '宝剑八', suit: 'swords', number: 8,
    keywords: ['束缚', '困境', '思维限制', '自我设限'],
    upright: '感到被困，但实际上束缚来自于内心，移开眼罩你就能找到出路。',
    reversed: '打破思维枷锁，重获自由，认识到自己并非真的被困住。',
    symbol: 'swords-8'
  },
  {
    id: 58, nameEn: 'Nine of Swords', nameZh: '宝剑九', suit: 'swords', number: 9,
    keywords: ['焦虑', '噩梦', '绝望', '内心恐惧'],
    upright: '深夜的焦虑与恐惧，往往是内心放大了真实的威胁，需要寻求帮助与支持。',
    reversed: '走出噩梦，焦虑减轻，或开始正视并处理内心的恐惧。',
    symbol: 'swords-9'
  },
  {
    id: 59, nameEn: 'Ten of Swords', nameZh: '宝剑十', suit: 'swords', number: 10,
    keywords: ['终结', '背叛', '失败', '新黎明'],
    upright: '痛苦的终结，背叛或失败已经发生，但黑暗之后必然迎来黎明。',
    reversed: '拒绝接受终结，或从痛苦的低谷开始艰难重生。',
    symbol: 'swords-10'
  },
  {
    id: 60, nameEn: 'Page of Swords', nameZh: '宝剑侍从', suit: 'swords', number: 'Page',
    keywords: ['好奇', '警觉', '消息', '探索真相'],
    upright: '机智好奇，渴望探索真相，警觉敏锐，带来新的信息或视角。',
    reversed: '八卦传播，或用语言伤害他人，思维混乱。',
    symbol: 'swords-page'
  },
  {
    id: 61, nameEn: 'Knight of Swords', nameZh: '宝剑骑士', suit: 'swords', number: 'Knight',
    keywords: ['行动', '果断', '迅速', '理想主义'],
    upright: '以果断与速度追求真理，充满理想主义，但要注意不要过于鲁莽。',
    reversed: '无情残忍，鲁莽行事，或理想主义带来的盲目冲动。',
    symbol: 'swords-knight'
  },
  {
    id: 62, nameEn: 'Queen of Swords', nameZh: '宝剑王后', suit: 'swords', number: 'Queen',
    keywords: ['理性', '独立', '清晰', '直接'],
    upright: '以清晰的思维和直接的方式处理问题，独立而理性，看穿一切伪装。',
    reversed: '过于冷漠无情，或苦涩的经历使你关闭了心扉。',
    symbol: 'swords-queen'
  },
  {
    id: 63, nameEn: 'King of Swords', nameZh: '宝剑国王', suit: 'swords', number: 'King',
    keywords: ['权威', '理性', '公正', '智识'],
    upright: '以理性、智慧和权威治理，公平判断，是思想与逻辑的最高体现。',
    reversed: '残忍、独断或滥用权力，以理性为工具伤害他人。',
    symbol: 'swords-king'
  },

  // ── Pentacles (星币) ──────────────────────────────────────────────
  {
    id: 64, nameEn: 'Ace of Pentacles', nameZh: '星币王牌', suit: 'pentacles', number: 1,
    keywords: ['新机会', '繁荣', '物质', '实现'],
    upright: '新的物质或财务机会降临，繁荣的种子已被播下，实际成果即将显现。',
    reversed: '错失财务机会，或好机会未能充分利用。',
    symbol: 'pentacles-ace'
  },
  {
    id: 65, nameEn: 'Two of Pentacles', nameZh: '星币二', suit: 'pentacles', number: 2,
    keywords: ['平衡', '适应', '时间管理', '灵活'],
    upright: '在多个任务间保持平衡，灵活应对变化，学会管理有限的时间与资源。',
    reversed: '失去平衡，不堪重负，或财务管理混乱。',
    symbol: 'pentacles-2'
  },
  {
    id: 66, nameEn: 'Three of Pentacles', nameZh: '星币三', suit: 'pentacles', number: 3,
    keywords: ['团队合作', '技能', '认可', '学习'],
    upright: '团队协作带来出色成果，技能获得认可，持续学习与成长的好时机。',
    reversed: '缺乏合作精神，或工作质量不达标，团队矛盾。',
    symbol: 'pentacles-3'
  },
  {
    id: 67, nameEn: 'Four of Pentacles', nameZh: '星币四', suit: 'pentacles', number: 4,
    keywords: ['守财', '安全感', '控制', '保守'],
    upright: '注重财务安全，但过度保守可能阻碍成长，需要在守护与给予间找平衡。',
    reversed: '过度消费，或终于愿意放开控制，更慷慨地分享资源。',
    symbol: 'pentacles-4'
  },
  {
    id: 68, nameEn: 'Five of Pentacles', nameZh: '星币五', suit: 'pentacles', number: 5,
    keywords: ['贫困', '困难', '孤立', '寻求帮助'],
    upright: '经历物质或精神上的困难，感到被遗弃，但帮助近在眼前，要勇于寻求。',
    reversed: '走出困境，财务状况改善，或开始接受来自他人的帮助。',
    symbol: 'pentacles-5'
  },
  {
    id: 69, nameEn: 'Six of Pentacles', nameZh: '星币六', suit: 'pentacles', number: 6,
    keywords: ['给予', '慷慨', '援助', '平衡'],
    upright: '慷慨的给予与接受，财务上的援助，权力与资源的公平分配。',
    reversed: '不平等的给予，带有条件的慷慨，或接受帮助感到自尊受损。',
    symbol: 'pentacles-6'
  },
  {
    id: 70, nameEn: 'Seven of Pentacles', nameZh: '星币七', suit: 'pentacles', number: 7,
    keywords: ['耐心', '评估', '长期投资', '等待'],
    upright: '辛勤耕耘后评估成果，需要耐心等待长期投资开花结果。',
    reversed: '对结果不满，或害怕努力付之东流，缺乏耐心。',
    symbol: 'pentacles-7'
  },
  {
    id: 71, nameEn: 'Eight of Pentacles', nameZh: '星币八', suit: 'pentacles', number: 8,
    keywords: ['勤奋', '技艺', '精通', '专注'],
    upright: '专注于技能的磨砺与精进，勤奋工作带来卓越，是匠人精神的体现。',
    reversed: '缺乏动力，粗制滥造，或陷入无休止的工作而缺乏方向。',
    symbol: 'pentacles-8'
  },
  {
    id: 72, nameEn: 'Nine of Pentacles', nameZh: '星币九', suit: 'pentacles', number: 9,
    keywords: ['独立', '富足', '享受', '成就'],
    upright: '通过自身努力获得物质富足与独立，享受生活的美好，是自我实现的象征。',
    reversed: '过度依赖物质，或富足之下隐藏的空虚与孤独。',
    symbol: 'pentacles-9'
  },
  {
    id: 73, nameEn: 'Ten of Pentacles', nameZh: '星币十', suit: 'pentacles', number: 10,
    keywords: ['财富传承', '家族', '稳定', '遗产'],
    upright: '物质上的圆满与家族的繁荣，长期稳定的财富与幸福，留下有价值的遗产。',
    reversed: '家族内部冲突，或物质上的成功未能带来真正的幸福。',
    symbol: 'pentacles-10'
  },
  {
    id: 74, nameEn: 'Page of Pentacles', nameZh: '星币侍从', suit: 'pentacles', number: 'Page',
    keywords: ['学习', '实践', '机会', '专注'],
    upright: '努力学习新技能，对实际目标专注投入，一个物质上的新机会正在酝酿。',
    reversed: '学习停滞，缺乏实践，或好机会被浪费。',
    symbol: 'pentacles-page'
  },
  {
    id: 75, nameEn: 'Knight of Pentacles', nameZh: '星币骑士', suit: 'pentacles', number: 'Knight',
    keywords: ['勤奋', '可靠', '耐心', '方法论'],
    upright: '稳扎稳打、可靠务实，以系统方法达成长期目标，是最勤劳的骑士。',
    reversed: '停滞不前，过于保守，或因过度谨慎错失良机。',
    symbol: 'pentacles-knight'
  },
  {
    id: 76, nameEn: 'Queen of Pentacles', nameZh: '星币王后', suit: 'pentacles', number: 'Queen',
    keywords: ['务实', '温暖', '富足', '照顾'],
    upright: '务实而充满爱心的照料者，将物质繁荣与温暖关怀结合，是生活的艺术大师。',
    reversed: '过于专注物质，忽视情感需求，或工作与生活失衡。',
    symbol: 'pentacles-queen'
  },
  {
    id: 77, nameEn: 'King of Pentacles', nameZh: '星币国王', suit: 'pentacles', number: 'King',
    keywords: ['财富', '商业', '领导', '安全'],
    upright: '通过努力积累的财富与稳定，是成功商人与守护者的象征，慷慨而可靠。',
    reversed: '贪婪腐败，或为了物质而失去精神层面的满足。',
    symbol: 'pentacles-king'
  }
]

export const SUIT_COLORS: Record<Suit, string> = {
  major: '#c9a96e',
  cups: '#4a90d9',
  wands: '#e07b2a',
  swords: '#8ab4d4',
  pentacles: '#4caf82'
}

export const SUIT_NAMES: Record<Suit, string> = {
  major: '大阿尔卡那',
  cups: '圣杯',
  wands: '权杖',
  swords: '宝剑',
  pentacles: '星币'
}

export function getRandomCards(count: number): Array<TarotCard & { isReversed: boolean }> {
  const shuffled = [...TAROT_CARDS].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count).map(card => ({
    ...card,
    isReversed: Math.random() < 0.3
  }))
}
