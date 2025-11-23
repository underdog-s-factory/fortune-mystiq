// 星座运势服务 - 完整版本（对标陶白白）

import { zodiacSigns, zodiacSymbols } from '@/lib/data/zodiac.data'
import { generateFortuneText } from '../utils/fortune-generator'

export interface AstrologyResult {

  sign: {
    name: string
    nameEn: string
    symbol: string
    element: string
    quality: string
    ruler: string
    dates: string
    traits: {
      positive: string[]
      negative: string[]
    }
    compatibility: {
      best: string[]
      challenging: string[]
    }
  }
  personality: {
    overview: string
    strengths: string[]
    weaknesses: string[]
    loveStyle: string
    careerPath: string
    lifeGoal: string
  }
  dailyFortune: {
    overall: number  // 1-5星
    love: {
      score: number
      description: string
      advice: string
    }
    career: {
      score: number
      description: string
      advice: string
    }
    wealth: {
      score: number
      description: string
      advice: string
    }
    health: {
      score: number
      description: string
      advice: string
    }
  }
  luckyElements: {
    numbers: number[]
    colors: string[]
    direction: string
    time: string
  }
  relationships: {
    bestMatch: string[]
    goodMatch: string[]
    challenging: string[]
    soulmate: string
  }
  interpretation: string
  advice: string[]
}


// 格式化日期范围
function formatDateRange(start: { month: number; day: number }, end: { month: number; day: number }): string {
  return `${start.month}月${start.day}日 - ${end.month}月${end.day}日`
}

// 根据出生日期获取星座
function getZodiacSign(birthDate: string) {
  const date = new Date(birthDate)
  const month = date.getMonth() + 1
  const day = date.getDate()

  for (const sign of zodiacSigns) {
    const { start, end } = sign.dateRange
    
    // 跨年星座（如摩羯座：12月22日 - 1月19日）
    if (start.month > end.month) {
      if (
        (month === start.month && day >= start.day) ||
        (month === end.month && day <= end.day)
      ) {
        return sign
      }
    } 
    // 普通星座（开始月份 < 结束月份）
    else {
      if (month === start.month && day >= start.day) {
        return sign
      }
      if (month === end.month && day <= end.day) {
        return sign
      }
      if (month > start.month && month < end.month) {
        return sign
      }
    }
  }
  
  return zodiacSigns[0]
}

// 基于星座特征生成今日运势（算法化）
function generateDailyFortune(sign: typeof zodiacSigns[0]) {
  const today = new Date()
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate()
  
  // 使用星座名称和日期作为种子生成伪随机数
  const hash = (str: string) => {
    let h = seed
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(31, h) + str.charCodeAt(i) | 0
    }
    return Math.abs(h)
  }
  
  const signHash = hash(sign.name)
  const random = (offset: number) => ((signHash + offset) % 100) / 100
  
  // 根据星座元素特征调整运势倾向
  const elementBonus = {
    '火': { love: 0.2, career: 0.3, wealth: 0.1, health: 0.2 },
    '土': { love: 0.1, career: 0.2, wealth: 0.3, health: 0.2 },
    '风': { love: 0.3, career: 0.2, wealth: 0.1, health: 0.1 },
    '水': { love: 0.3, career: 0.1, wealth: 0.2, health: 0.2 }
  }
  
  const bonus = elementBonus[sign.element as keyof typeof elementBonus]
  
  // 计算各项运势分数（3-5星）
  const loveScore = Math.min(5, Math.max(3, Math.floor(random(1) * 3 + 3 + bonus.love)))
  const careerScore = Math.min(5, Math.max(3, Math.floor(random(2) * 3 + 3 + bonus.career)))
  const wealthScore = Math.min(5, Math.max(3, Math.floor(random(3) * 3 + 3 + bonus.wealth)))
  const healthScore = Math.min(5, Math.max(3, Math.floor(random(4) * 3 + 3 + bonus.health)))
  
  // 使用算法生成描述
  const love = generateFortuneText('love', loveScore, sign.element, seed + 1)
  const career = generateFortuneText('career', careerScore, sign.element, seed + 2)
  const wealth = generateFortuneText('wealth', wealthScore, sign.element, seed + 3)
  const health = generateFortuneText('health', healthScore, sign.element, seed + 4)
  
  const overall = Math.round((loveScore + careerScore + wealthScore + healthScore) / 4)

  return {
    overall,
    love: { score: loveScore, description: love.desc, advice: love.advice },
    career: { score: careerScore, description: career.desc, advice: career.advice },
    wealth: { score: wealthScore, description: wealth.desc, advice: wealth.advice },
    health: { score: healthScore, description: health.desc, advice: health.advice }
  }
}

// 生成幸运元素
function generateLuckyElements() {
  const colors = ['红色', '蓝色', '绿色', '黄色', '紫色', '橙色', '粉色', '白色', '金色', '银色']
  const directions = ['东方', '南方', '西方', '北方', '东南', '西南', '东北', '西北']
  const times = ['早晨6-9点', '上午9-12点', '下午12-15点', '下午15-18点', '晚上18-21点', '夜晚21-24点']
  const luckyNumbers = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29]
  
  const selectedNumbers = []
  for (let i = 0; i < 3; i++) {
    selectedNumbers.push(luckyNumbers[Math.floor(Math.random() * luckyNumbers.length)])
  }

  const selectedColors: string[] = []
  for (let i = 0; i < 2; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)]
    if (!selectedColors.includes(color)) {
      selectedColors.push(color)
    }
  }
  
  return {
    numbers: selectedNumbers,
    colors: selectedColors,
    direction: directions[Math.floor(Math.random() * directions.length)],
    time: times[Math.floor(Math.random() * times.length)]
  }
}

// 生成性格分析
function generatePersonality(sign: typeof zodiacSigns[0]) {
  const elementDescriptions = {
    '火': '充满激情和活力，行动力强，勇于冒险',
    '土': '务实稳重，脚踏实地，注重安全感',
    '风': '思维活跃，善于沟通，追求自由',
    '水': '情感丰富，直觉敏锐，富有同情心'
  }

  const qualityDescriptions = {
    '基本': '开创性强，善于开始新事物，领导能力出众',
    '固定': '坚持不懈，稳定可靠，但有时过于固执',
    '变动': '适应力强，灵活多变，善于应对变化'
  }

  return {
    overview: `${sign.name}是${sign.element}象星座，${elementDescriptions[sign.element as keyof typeof elementDescriptions]}。作为${sign.quality}星座，${qualityDescriptions[sign.quality as keyof typeof qualityDescriptions]}。`,
    strengths: sign.traits.positive,
    weaknesses: sign.traits.negative,
    loveStyle: `在爱情中，${sign.name}${sign.element === '火' ? '热情主动，喜欢追求刺激' : sign.element === '土' ? '稳重踏实，重视承诺' : sign.element === '风' ? '需要精神交流，追求新鲜感' : '情感细腻，需要安全感'}。`,
    careerPath: `适合从事${sign.element === '火' ? '领导、销售、创业等需要激情的工作' : sign.element === '土' ? '金融、管理、建筑等稳定的工作' : sign.element === '风' ? '媒体、教育、咨询等沟通类工作' : '艺术、心理、护理等需要同理心的工作'}。`,
    lifeGoal: `${sign.name}的人生目标是${sign.element === '火' ? '实现自我价值，成为领域的佼佼者' : sign.element === '土' ? '建立稳固的基础，获得物质和精神的安全感' : sign.element === '风' ? '追求知识和自由，保持思想的独立' : '建立深刻的情感连接，实现内心的平和'}。`
  }
}

// 主函数
export function analyzeAstrology(birthDate: string): AstrologyResult {
  const sign = getZodiacSign(birthDate)
  const dailyFortune = generateDailyFortune(sign)
  const luckyElements = generateLuckyElements()
  const personality = generatePersonality(sign)

  const stars = '★'.repeat(dailyFortune.overall) + '☆'.repeat(5 - dailyFortune.overall)
  const symbol = zodiacSymbols[sign.name] || '⭐'
  const dates = formatDateRange(sign.dateRange.start, sign.dateRange.end)
  
  const interpretation = `
【${sign.name} ${symbol}】

═══════════════════════════
📅 基本信息
═══════════════════════════
• 英文名：${sign.nameEn}
• 日期范围：${dates}
• 守护星：${sign.rulingPlanet}
• 星座元素：${sign.element}象星座
• 星座品质：${sign.quality}星座

═══════════════════════════
🌟 今日运势 ${stars}
═══════════════════════════

💕 爱情运势 ${'★'.repeat(dailyFortune.love.score)}${'☆'.repeat(5 - dailyFortune.love.score)}
${dailyFortune.love.description}
💡 ${dailyFortune.love.advice}

💼 事业运势 ${'★'.repeat(dailyFortune.career.score)}${'☆'.repeat(5 - dailyFortune.career.score)}
${dailyFortune.career.description}
💡 ${dailyFortune.career.advice}

💰 财富运势 ${'★'.repeat(dailyFortune.wealth.score)}${'☆'.repeat(5 - dailyFortune.wealth.score)}
${dailyFortune.wealth.description}
💡 ${dailyFortune.wealth.advice}

🏥 健康运势 ${'★'.repeat(dailyFortune.health.score)}${'☆'.repeat(5 - dailyFortune.health.score)}
${dailyFortune.health.description}
💡 ${dailyFortune.health.advice}

═══════════════════════════
🍀 幸运元素
═══════════════════════════
• 幸运数字：${[...new Set(luckyElements.numbers)].join('、')}
• 幸运颜色：${luckyElements.colors.join('、')}
• 幸运方位：${luckyElements.direction}
• 幸运时间：${luckyElements.time}

═══════════════════════════
💫 性格特征
═══════════════════════════
${personality.overview}

✨ 优点：${personality.strengths.join('、')}
⚠️ 缺点：${personality.weaknesses.join('、')}

💕 爱情风格：${personality.loveStyle}
💼 职业方向：${personality.careerPath}
🎯 人生目标：${personality.lifeGoal}

═══════════════════════════
💑 星座配对
═══════════════════════════
• 最佳配对：${sign.compatibility.best.join('、')}
• 需要努力：${sign.compatibility.challenging.join('、')}
  `.trim()

  return {
    sign: {
      name: sign.name,
      nameEn: sign.nameEn,
      symbol,
      element: sign.element,
      quality: sign.quality,
      ruler: sign.rulingPlanet,
      dates,
      traits: sign.traits,
      compatibility: sign.compatibility
    },
    personality,
    dailyFortune,
    luckyElements,
    relationships: {
      bestMatch: sign.compatibility.best.slice(0, 2),
      goodMatch: sign.compatibility.best.slice(2),
      challenging: sign.compatibility.challenging,
      soulmate: sign.compatibility.best[0]
    },
    interpretation,
    advice: [
      `发挥${sign.element}元素的能量，${sign.element === '火' ? '保持热情但避免冲动' : sign.element === '土' ? '稳扎稳打但保持灵活' : sign.element === '风' ? '善用沟通但注意深度' : '相信直觉但保持理性'}`,
      `注意${sign.rulingPlanet}的影响，关注相关领域的发展`,
      `发扬${personality.strengths[0]}的优势，克服${personality.weaknesses[0]}的倾向`,
      `在人际关系中，多与${sign.compatibility.best[0]}、${sign.compatibility.best[1]}等星座交流`,
      `今日幸运方位是${luckyElements.direction}，幸运时间是${luckyElements.time}`
    ]
  }
}
