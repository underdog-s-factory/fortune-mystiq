// 著名星座图案数据 - 包括黄道十二宫和其他著名星座
// 坐标范围大致在 0-100 之间，以便在 SVG 中缩放显示
export const constellationPatterns = [
  // --- 4个最著名的星座 ---
  {
    name: '猎户座', // ORION
    stars: [
      { x: 30, y: 25 },  // Betelgeuse (Left Shoulder)
      { x: 70, y: 20 },  // Bellatrix (Right Shoulder)
      { x: 45, y: 50 },  // Alnitak (Belt)
      { x: 50, y: 49 },  // Alnilam (Belt)
      { x: 55, y: 48 },  // Mintaka (Belt)
      { x: 35, y: 80 },  // Saiph (Left Foot)
      { x: 65, y: 75 },  // Rigel (Right Foot)
      { x: 50, y: 10 },  // Meissa (Head)
    ],
    lines: [
      [0, 2], [1, 4], // Shoulders to Belt
      [2, 3], [3, 4], // Belt
      [2, 5], [4, 6], // Belt to Feet
      [0, 7], [1, 7], // Shoulders to Head
    ],
  },
  {
    name: '北斗七星', // BIG DIPPER (Ursa Major part)
    stars: [
      { x: 85, y: 25 },  // Dubhe
      { x: 85, y: 45 },  // Merak
      { x: 65, y: 45 },  // Phecda
      { x: 60, y: 25 },  // Megrez
      { x: 45, y: 30 },  // Alioth
      { x: 30, y: 35 },  // Mizar
      { x: 10, y: 50 },  // Alkaid
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 0], // Bowl
      [3, 4], [4, 5], [5, 6],         // Handle
    ],
  },
  {
    name: '仙后座', // CASSIOPEIA
    stars: [
      { x: 10, y: 30 },  // Caph
      { x: 30, y: 60 },  // Schedar
      { x: 50, y: 45 },  // Cih
      { x: 70, y: 60 },  // Ruchbah
      { x: 90, y: 30 },  // Segin
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 4],
    ],
  },
  {
    name: '天鹅座', // CYGNUS
    stars: [
      { x: 50, y: 10 },  // Deneb (Tail/Top)
      { x: 50, y: 45 },  // Sadr (Center)
      { x: 50, y: 85 },  // Albireo (Head/Bottom)
      { x: 15, y: 35 },  // Delta Cygni (Left Wing)
      { x: 85, y: 35 },  // Gienah (Right Wing)
    ],
    lines: [
      [0, 1], [1, 2], // Body
      [3, 1], [1, 4], // Wings
    ],
  },

  // --- 黄道十二宫 ---
  {
    name: '白羊座', // ARIES
    stars: [
      { x: 80, y: 30 },
      { x: 60, y: 35 },
      { x: 40, y: 45 },
      { x: 20, y: 60 },
    ],
    lines: [[0, 1], [1, 2], [2, 3]],
  },
  {
    name: '金牛座', // TAURUS
    stars: [
      { x: 50, y: 60 }, // Aldebaran
      { x: 20, y: 30 }, // Elnath (Horn Tip)
      { x: 80, y: 30 }, // Zeta (Horn Tip)
      { x: 40, y: 70 }, // Hyades
      { x: 60, y: 70 }, // Hyades
    ],
    lines: [
      [1, 3], [3, 0], [0, 4], [4, 2], // Horns to Head
      [3, 4], // Head connection
    ],
  },
  {
    name: '双子座', // GEMINI
    stars: [
      { x: 30, y: 15 }, // Castor
      { x: 70, y: 15 }, // Pollux
      { x: 30, y: 85 }, // Alhena (Foot)
      { x: 70, y: 80 }, // Mekbuda (Foot)
      { x: 30, y: 50 }, // Waist 1
      { x: 70, y: 50 }, // Waist 2
    ],
    lines: [
      [0, 4], [4, 2], // Twin 1
      [1, 5], [5, 3], // Twin 2
      [4, 5], // Holding hands
      [0, 1], // Heads together
    ],
  },
  {
    name: '巨蟹座', // CANCER
    stars: [
      { x: 50, y: 50 }, // Center (Asellus Australis)
      { x: 20, y: 20 }, // Leg 1
      { x: 80, y: 20 }, // Leg 2
      { x: 20, y: 80 }, // Leg 3
      { x: 80, y: 80 }, // Leg 4
    ],
    lines: [
      [0, 1], [0, 2], [0, 3], [0, 4], // Spider/Crab shape
    ],
  },
  {
    name: '狮子座', // LEO
    stars: [
      { x: 75, y: 70 }, // Regulus
      { x: 60, y: 50 }, // Eta
      { x: 50, y: 30 }, // Algieba
      { x: 30, y: 35 }, // Adhafera
      { x: 20, y: 50 }, // Rasalas
      { x: 10, y: 60 }, // Denebola (Tail)
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 2], // Sickle/Head
      [1, 5], [0, 5], // Body
    ],
  },
  {
    name: '处女座', // VIRGO
    stars: [
      { x: 50, y: 85 }, // Spica
      { x: 50, y: 50 }, // Porrima
      { x: 50, y: 20 }, // Vindemiatrix
      { x: 20, y: 40 }, // Auva
      { x: 80, y: 40 }, // Heze
    ],
    lines: [
      [0, 1], [1, 2], // Spine
      [3, 1], [1, 4], // Arms
      [3, 2], [4, 2], // Boxy top
    ],
  },
  {
    name: '天秤座', // LIBRA
    stars: [
      { x: 50, y: 20 }, // Top (Zubeneschamali)
      { x: 20, y: 50 }, // Left
      { x: 80, y: 50 }, // Right
      { x: 50, y: 80 }, // Bottom
    ],
    lines: [
      [0, 1], [1, 3], [3, 2], [2, 0], // Diamond
    ],
  },
  {
    name: '天蝎座', // SCORPIO
    stars: [
      { x: 50, y: 30 }, // Antares
      { x: 60, y: 20 }, // Head 1
      { x: 40, y: 20 }, // Head 2
      { x: 50, y: 50 }, // Body
      { x: 50, y: 70 }, // Tail Start
      { x: 70, y: 80 }, // Tail Curve
      { x: 80, y: 70 }, // Stinger
    ],
    lines: [
      [1, 0], [2, 0], // Head
      [0, 3], [3, 4], [4, 5], [5, 6], // Body to Stinger
    ],
  },
  {
    name: '射手座', // SAGITTARIUS
    stars: [
      { x: 30, y: 70 }, // Kaus Australis
      { x: 50, y: 50 }, // Kaus Media
      { x: 50, y: 30 }, // Kaus Borealis
      { x: 70, y: 50 }, // Nunki
      { x: 80, y: 70 }, // Ascella
      { x: 20, y: 50 }, // Alnasl (Spout)
      { x: 50, y: 10 }, // Lid
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 4], [4, 1], // Teapot Body
      [1, 5], // Spout
      [2, 6], // Lid
    ],
  },
  {
    name: '摩羯座', // CAPRICORN
    stars: [
      { x: 10, y: 20 }, // Algedi
      { x: 10, y: 30 }, // Dabih
      { x: 50, y: 80 }, // Bottom
      { x: 90, y: 30 }, // Deneb Algedi
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 0], // Triangle
    ],
  },
  {
    name: '水瓶座', // AQUARIUS
    stars: [
      { x: 50, y: 20 }, // Head
      { x: 30, y: 40 }, // Shoulder L
      { x: 70, y: 40 }, // Shoulder R
      { x: 50, y: 60 }, // Jar
      { x: 40, y: 80 }, // Water 1
      { x: 60, y: 80 }, // Water 2
    ],
    lines: [
      [0, 3], // Head to Jar
      [1, 3], [2, 3], // Shoulders to Jar
      [3, 4], [3, 5], // Water flow
    ],
  },
  {
    name: '双鱼座', // PISCES
    stars: [
      { x: 50, y: 80 }, // Knot (Alrescha)
      { x: 20, y: 40 }, // West Fish
      { x: 80, y: 30 }, // North Fish
      { x: 35, y: 60 }, // Cord 1
      { x: 65, y: 55 }, // Cord 2
    ],
    lines: [
      [0, 3], [3, 1], // Cord to West Fish
      [0, 4], [4, 2], // Cord to North Fish
    ],
  },
];
