// 12星座列表数据
export const zodiacList = [
  { 
    name: '白羊座', 
    nameEn: 'Aries',
    symbol: '♈', 
    emoji: '🐏', 
    dates: '3.21-4.19',
    element: '火',
    color: 'from-red-500 to-orange-500'
  },
  { 
    name: '金牛座', 
    nameEn: 'Taurus',
    symbol: '♉', 
    emoji: '🐂', 
    dates: '4.20-5.20',
    element: '土',
    color: 'from-green-500 to-emerald-500'
  },
  { 
    name: '双子座', 
    nameEn: 'Gemini',
    symbol: '♊', 
    emoji: '👯', 
    dates: '5.21-6.20',
    element: '风',
    color: 'from-yellow-500 to-amber-500'
  },
  { 
    name: '巨蟹座', 
    nameEn: 'Cancer',
    symbol: '♋', 
    emoji: '🦀', 
    dates: '6.21-7.22',
    element: '水',
    color: 'from-blue-500 to-cyan-500'
  },
  { 
    name: '狮子座', 
    nameEn: 'Leo',
    symbol: '♌', 
    emoji: '🦁', 
    dates: '7.23-8.22',
    element: '火',
    color: 'from-orange-500 to-red-500'
  },
  { 
    name: '处女座', 
    nameEn: 'Virgo',
    symbol: '♍', 
    emoji: '👧', 
    dates: '8.23-9.22',
    element: '土',
    color: 'from-teal-500 to-green-500'
  },
  { 
    name: '天秤座', 
    nameEn: 'Libra',
    symbol: '♎', 
    emoji: '⚖️', 
    dates: '9.23-10.23',
    element: '风',
    color: 'from-pink-500 to-rose-500'
  },
  { 
    name: '天蝎座', 
    nameEn: 'Scorpio',
    symbol: '♏', 
    emoji: '🦂', 
    dates: '10.24-11.22',
    element: '水',
    color: 'from-purple-500 to-indigo-500'
  },
  { 
    name: '射手座', 
    nameEn: 'Sagittarius',
    symbol: '♐', 
    emoji: '🏹', 
    dates: '11.23-12.21',
    element: '火',
    color: 'from-violet-500 to-purple-500'
  },
  { 
    name: '摩羯座', 
    nameEn: 'Capricorn',
    symbol: '♑', 
    emoji: '🐐', 
    dates: '12.22-1.19',
    element: '土',
    color: 'from-slate-500 to-gray-500'
  },
  { 
    name: '水瓶座', 
    nameEn: 'Aquarius',
    symbol: '♒', 
    emoji: '🏺', 
    dates: '1.20-2.18',
    element: '风',
    color: 'from-sky-500 to-blue-500'
  },
  { 
    name: '双鱼座', 
    nameEn: 'Pisces',
    symbol: '♓', 
    emoji: '🐟', 
    dates: '2.19-3.20',
    element: '水',
    color: 'from-indigo-500 to-purple-500'
  },
]

export type ZodiacSign = typeof zodiacList[number]
