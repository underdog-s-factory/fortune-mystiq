
// 运势生成器 - 用于生成非固定套路的运势描述

type ElementType = '火' | '土' | '风' | '水';
type FortuneType = 'love' | 'career' | 'wealth' | 'health';

// 基础词库
const DICTIONARY = {
  elements: {
    '火': {
      positive: ['热情', '活力', '自信', '行动力', '魅力', '直率'],
      neutral: ['冲动', '直接', '坦诚', '冒险'],
      negative: ['急躁', '鲁莽', '焦虑', '冲突']
    },
    '土': {
      positive: ['稳健', '务实', '可靠', '耐心', '坚持', '积累'],
      neutral: ['保守', '谨慎', '现实', '规划'],
      negative: ['固执', '僵化', '迟缓', '压抑']
    },
    '风': {
      positive: ['灵感', '机智', '沟通', '创新', '自由', '敏捷'],
      neutral: ['变通', '思考', '交流', '适应'],
      negative: ['散漫', '浮躁', '冷漠', '犹豫']
    },
    '水': {
      positive: ['直觉', '共情', '温柔', '治愈', '和谐', '灵性'],
      neutral: ['敏感', '感性', '想象', '包容'],
      negative: ['情绪化', '多疑', '脆弱', '逃避']
    }
  },
  aspects: {
    love: {
      high: {
        situations: [
          '桃花运势正旺', '魅力值爆表', '感情急剧升温', '默契度极高', 
          '爱神眷顾的一天', '散发着迷人光彩', '容易吸引异性目光',
          '邂逅良缘的机会增加', '与伴侣心意相通', '感情生活丰富多彩'
        ],
        advices: [
          '大胆表达爱意吧', '适合安排浪漫约会', '单身者有望脱单', 
          '享受甜蜜的二人世界', '主动出击会有惊喜', '真诚是最好的必杀技',
          '制造一些小浪漫', '倾听对方的心声', '相信一见钟情'
        ]
      },
      mid: {
        situations: [
          '感情运势平稳', '相处舒适自然', '沟通比较顺畅', 
          '关系稳步发展', '心情平和愉快', '平淡中见真情',
          '没有大起大落', '享受安稳的时光'
        ],
        advices: [
          '多分享生活趣事', '适合深入谈心', '保持当前的节奏', 
          '给对方一个小惊喜', '细水长流最是动人', '珍惜眼前的幸福',
          '多一点陪伴', '共同规划未来'
        ]
      },
      low: {
        situations: [
          '容易产生小摩擦', '情绪有些敏感', '沟通可能受阻', 
          '感到一丝孤独', '容易因为琐事争执', '感情略显疏离',
          '需要独自冷静', '误会容易滋生'
        ],
        advices: [
          '需要多一点包容', '避免意气用事', '给彼此一些空间', 
          '少说多做避免误会', '控制好自己的情绪', '换位思考很重要',
          '不要翻旧账', '保持冷静客观'
        ]
      }
    },
    career: {
      high: {
        situations: [
          '工作效率极高', '灵感源源不断', '容易获得赏识', 
          '项目进展顺利', '领导力凸显', '贵人运不错',
          '职场表现亮眼', '解决难题如鱼得水', '团队核心作用明显'
        ],
        advices: [
          '抓住机会表现自己', '适合推进重要项目', '大胆提出你的想法', 
          '乘胜追击扩大战果', '团队合作能事半功倍', '制定更高的目标',
          '拓展人脉资源', '学习新技能'
        ]
      },
      mid: {
        situations: [
          '工作按部就班', '状态比较稳定', '任务有序进行', 
          '能够应对挑战', '职场关系和谐', '稳中求进',
          '没有太多波折', '专注度尚可'
        ],
        advices: [
          '保持专注和耐心', '做好细节检查', '稳扎稳打最重要', 
          '适合整理和规划', '维持良好的人际关系', '按计划行事',
          '及时汇报进度', '劳逸结合'
        ]
      },
      low: {
        situations: [
          '可能遇到阻力', '注意力容易分散', '感到些许压力', 
          '沟通成本增加', '容易出现小失误', '进度不如预期',
          '琐事缠身', '职场氛围紧张'
        ],
        advices: [
          '放慢节奏三思后行', '遇到问题及时求助', '调整心态不要急躁', 
          '做好备忘避免遗漏', '低调行事避免冲突', '分清轻重缓急',
          '避免情绪化工作', '仔细核对数据'
        ]
      },
    },
    wealth: {
      high: {
        situations: [
          '财运相当不错', '有意外之财降临', '投资眼光独到', 
          '正财偏财皆旺', '对金钱嗅觉灵敏', '钱包鼓鼓',
          '理财收益可观', '发现新的商机'
        ],
        advices: [
          '适合进行理财规划', '可以考虑适当投资', '买点喜欢的东西犒劳自己', 
          '把握住赚钱的机会', '相信你的直觉', '合理分配资产',
          '关注市场动态', '适当储蓄'
        ]
      },
      mid: {
        situations: [
          '收支基本平衡', '财运表现平平', '没有大的波动', 
          '理财思路清晰', '经济状况稳定', '理性消费'
        ],
        advices: [
          '理性消费是关键', '适合储蓄和积累', '不要盲目跟风', 
          '做好记账习惯', '稳健投资为主', '避免不必要开支',
          '学习理财知识', '规划长远目标'
        ]
      },
      low: {
        situations: [
          '有破财的风险', '消费欲望强烈', '容易冲动购物', 
          '判断力稍有下降', '开销超出预算', '投资风险增加'
        ],
        advices: [
          '捂紧钱包不要乱花', '避免高风险投资', '大额支出要三思', 
          '小心保管贵重物品', '减少不必要的应酬', '强制储蓄',
          '货比三家', '暂缓重大财务决策'
        ]
      }
    },
    health: {
      high: {
        situations: [
          '精力非常充沛', '身心状态极佳', '活力满满的一天', 
          '心情格外舒畅', '免疫力在线', '容光焕发',
          '体能充沛', '睡眠质量高'
        ],
        advices: [
          '适合进行户外运动', '去挑战新的事物吧', '保持这种好状态', 
          '享受运动的快乐', '把活力传递给他人', '尝试新的运动项目',
          '亲近大自然', '保持规律作息'
        ]
      },
      mid: {
        situations: [
          '身体状况良好', '精神状态稳定', '作息比较规律', 
          '感到轻松自在', '无病无痛', '状态平稳'
        ],
        advices: [
          '维持健康的作息', '多喝水促进代谢', '适当活动筋骨', 
          '注意劳逸结合', '保持良好的饮食', '坚持微运动',
          '注意眼部休息', '保持室内通风'
        ]
      },
      low: {
        situations: [
          '容易感到疲惫', '精神有些萎靡', '情绪容易低落', 
          '身体发出抗议', '易感冒不适', '睡眠质量下降'
        ],
        advices: [
          '一定要保证睡眠', '不要给自己太大压力', '适合做瑜伽或冥想', 
          '清淡饮食减轻负担', '早点休息别熬夜', '多晒晒太阳',
          '听听舒缓音乐', '及时就医'
        ]
      }
    }
  }
};

// 伪随机数生成器
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

export function generateFortuneText(
  type: FortuneType, 
  score: number, 
  element: string, 
  seed: number
): { desc: string, advice: string } {
  // 1. 确定等级
  let level: 'high' | 'mid' | 'low' = 'mid';
  if (score >= 5) level = 'high';
  else if (score <= 3) level = 'low';

  // 2. 获取对应类型的词库
  const aspectData = DICTIONARY.aspects[type][level];
  const elementData = DICTIONARY.elements[element as ElementType];
  
  // 3. 使用种子选择基础句子
  // 使用不同的偏移量确保 desc 和 advice 不会总是成对出现
  const sitIndex = Math.floor(seededRandom(seed + 1) * aspectData.situations.length);
  const advIndex = Math.floor(seededRandom(seed + 2) * aspectData.advices.length);
  
  let situation = aspectData.situations[sitIndex];
  let advice = aspectData.advices[advIndex];

  // 4. 动态修饰 (30% 概率添加元素特征词)
  if (seededRandom(seed + 3) > 0.7) {
    const keywords = level === 'low' ? elementData.negative : elementData.positive;
    const keywordIndex = Math.floor(seededRandom(seed + 4) * keywords.length);
    const keyword = keywords[keywordIndex];
    
    // 简单地将关键词融入句子 (这里做简单的拼接，更复杂的需要NLP)
    // 例如： "热情如火的你，" + situation
    if (level === 'high') {
      situation = `${keyword}满满的你，${situation}`;
    } else if (level === 'low') {
      advice = `避免${keyword}，${advice}`;
    } else {
      situation = `保持${keyword}，${situation}`;
    }
  }

  return {
    desc: situation,
    advice: advice
  };
}
