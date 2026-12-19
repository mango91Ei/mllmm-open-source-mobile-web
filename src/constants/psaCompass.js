/**
 * 排盘盘面配置常量与取色工具（色值对应 global.scss 同名变量）
 */

/* 主题色（暗色表） */
const COMPASS_COLORS = {
  /* 基础色板 */
  bgDeep: '#06080d',            /* 墨黑底 */
  bgNight: '#0e131d',           /* 夜空底 */
  cardBg: '#121a29',            /* 卡片底 */
  gold: '#e3c27e',              /* 鎏金 */
  goldBright: '#f7e7be',        /* 亮金 */
  vermilion: '#e4695a',         /* 朱砂 */
  mistBlue: '#c4d0df',          /* 灰蓝 */
  warmGray: '#9c9078',          /* 暖灰 */
  goldDeep: '#c9a34d',          /* 深金 */

  /* 语义 —— 文字 */
  textMain: '#efe7d6',
  textLabel: '#655c4c',
  textDim: '#8b8271',
  onGold: '#1b1204',

  /* 语义 —— 线与面（罗盘环线 / 刻度：22% ~ 62%） */
  line: 'rgba(227,194,126,.62)',
  lineMid: 'rgba(227,194,126,.28)',
  lineFaint: 'rgba(227,194,126,.22)',
  goldMuted: 'rgba(227,194,126,.72)',   /* 盘层标签等弱化金 */
  cardBorder: 'rgba(227,194,126,.18)',
  highlightFill: 'rgba(227,194,126,.10)',
  highlightBorder: 'rgba(227,194,126,.55)',

  /* 语义 —— 交互（点击选中宫位：同色系加强一档，非取值表内数值） */
  selectFill: 'rgba(227,194,126,.14)',
  selectBorder: 'rgba(247,231,190,.90)',

  /* 语义 —— 太极核心（taijiRing 语义独立：亮色随太极走黑白） */
  taijiBase: '#0a0e17',
  taijiGold: '#e3c27e',
  taijiRing: 'rgba(227,194,126,.55)',

  /* 马星 / 空亡徽标 */
  /* 马星：朱砂红描边 + 暗背景 + 深红呼吸光 */
  maBg: 'rgba(60, 14, 14, .82)',
  maBorder: '#e4695a',
  maText: '#f7e7be',
  maGlow: 'rgba(228, 105, 90, .65)',

  /* 空亡：鎏金描虚边 + 暗背景 + 暖金呼吸光 */
  kongBg: 'rgba(18, 26, 41, .82)',
  kongBorder: '#e3c27e',
  kongText: '#f7e7be',
  kongGlow: 'rgba(227, 194, 126, .55)',
}

/* 亮色主题平行取值表（键名同暗色表，由 compassPalette 分发） */
const COMPASS_COLORS_LIGHT = {
  /* 基础色板 */
  bgDeep: '#f7f7f8',
  bgNight: '#ffffff',
  cardBg: '#ffffff',
  gold: '#a87c2a',
  goldBright: '#6b5316',
  vermilion: '#c0453a',
  mistBlue: '#3f6285',
  warmGray: '#8a8072',
  goldDeep: '#8a6a24',

  /* 语义 —— 文字 */
  textMain: '#2b2620',
  textLabel: '#9a9080',
  textDim: '#7d766a',
  onGold: '#fff8e8',

  /* 语义 —— 线与面 */
  line: 'rgba(160,124,42,.55)',
  lineMid: 'rgba(160,124,42,.32)',
  lineFaint: 'rgba(160,124,42,.25)',
  goldMuted: 'rgba(160,124,42,.72)',
  cardBorder: 'rgba(160,124,42,.3)',
  highlightFill: 'rgba(168,124,42,.10)',
  highlightBorder: 'rgba(160,124,42,.6)',

  /* 语义 —— 交互（点击选中宫位） */
  selectFill: 'rgba(168,124,42,.14)',
  selectBorder: 'rgba(138,106,36,.90)',

  /* 语义 —— 太极核心：亮色为纸白底 + 黑鱼 / 黑环 */
  taijiBase: '#ffffff',
  taijiGold: '#1a1a1a',
  taijiRing: '#1a1a1a',

  /* 马星 / 空亡徽标：本体深底白字，两主题通用（同暗色） */
  maBg: 'rgba(60, 14, 14, .82)',
  maBorder: '#e4695a',
  maText: '#f7e7be',
  maGlow: 'rgba(228, 105, 90, .45)',
  kongBg: 'rgba(18, 26, 41, .82)',
  kongBorder: '#e3c27e',
  kongText: '#f7e7be',
  kongGlow: 'rgba(227, 194, 126, .45)',
}

/** 卦名五行（亮色）：深绿 / 赭红 / 青铜 / 深墨金 / 群青 —— 白底可读 */
const WUXING_HEX_LIGHT = {
  wood: '#3a7d4f',
  fire: '#c0453a',
  earth: '#8a6a24',
  metal: '#6b5316',
  water: '#2f6a9e',
}

/** 八门吉凶用色（亮色） */
const DOOR_HEX_LIGHT = {
  吉: '#6b5316',
  凶: '#c0453a',
  中: '#8a7a5a',
}

/** 九星 / 八神盘层取值用色（亮色） */
const LAYER_VALUE_HEX_LIGHT = {
  xing: '#3f6285',
  shen: '#7a6a4a',
}

/** 干支盘层用色（亮色）：天盘 / 地盘 / 隐干 */
const GAN_LAYER_HEX_LIGHT = {
  tian: '#5a4a20',
  di: '#9a9080',
  yin: '#8a6a24',
}

/** 卦名五行配色：火 / 土 / 金 / 水 / 木 */
const WUXING_HEX = {
  wood: '#8fc79a',
  fire: '#e4695a',
  earth: '#c9a34d',
  metal: '#f7e7be',
  water: '#7fb3d8',
}

/** 天干 → 五行：甲乙木 · 丙丁火 · 戊己土 · 庚辛金 · 壬癸水 */
const GAN_WUXING = {
  甲: '木', 乙: '木', 丙: '火', 丁: '火', 戊: '土', 己: '土',
  庚: '金', 辛: '金', 壬: '水', 癸: '水',
}

/** 地支 → 五行：亥子水 · 寅卯木 · 巳午火 · 申酉金 · 辰戌丑未土 */
const ZHI_WUXING = {
  子: '水', 亥: '水', 寅: '木', 卯: '木', 午: '火', 巳: '火',
  申: '金', 酉: '金', 辰: '土', 戌: '土', 丑: '土', 未: '土',
}

const WUXING_KEY = { 木: 'wood', 火: 'fire', 土: 'earth', 金: 'metal', 水: 'water' }

/** 干支单字 → 五行色（未知字回退金） */
export function gzWuxingHex(ch, palette) {
  const t = palette || COMPASS_PALETTE_DARK
  const wx = GAN_WUXING[ch] || ZHI_WUXING[ch]
  return t.wuxing[WUXING_KEY[wx]] || t.colors.gold
}

/** 五行固定顺序（旺衰并列时的确定性取舍依据） */
const WUXING_ORDER = ['木', '火', '土', '金', '水']

/**
 * 四柱五行旺衰（数量法）：最多者为旺、最少者为衰，并列按木火土金水顺序取先者
 */
export function wxWangshuai(sizhu) {
  const counts = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 }
  ;(sizhu || []).forEach(({ gan, zhi }) => {
    const gw = GAN_WUXING[gan]
    const zw = ZHI_WUXING[zhi]
    if (gw) counts[gw] += 1
    if (zw) counts[zw] += 1
  })
  let wang = WUXING_ORDER[0]
  let shuai = WUXING_ORDER[0]
  WUXING_ORDER.forEach((wx) => {
    if (counts[wx] > counts[wang]) wang = wx
    if (counts[wx] < counts[shuai]) shuai = wx
  })
  return { wang, shuai, counts }
}

/** 八门吉凶用色：开/休/生 吉，死/惊 凶，其余中平 */
export const DOOR_LUCK = {
  开: '吉',
  休: '吉',
  生: '吉',
  伤: '凶',
  杜: '中',
  景: '中',
  死: '凶',
  惊: '凶',
}

const DOOR_HEX = {
  吉: '#f7e7be',
  凶: '#e4695a',
  中: '#b9a88a',
}

/** 九星 / 八神盘层取值用色 */
const LAYER_VALUE_HEX = {
  xing: '#c4d0df',
  shen: '#a7987c',
}

/** 干支盘层用色：天盘 / 地盘 / 隐干（取值表固定色，不随五行） */
const GAN_LAYER_HEX = {
  tian: '#f7e7be',
  di: '#7c7466',
  yin: '#f0d48a',
}

/* 主题取色包：组件按 compassPalette(themeState.dark) 一次性拿到全套表 */
const COMPASS_PALETTE_DARK = {
  colors: COMPASS_COLORS,
  wuxing: WUXING_HEX,
  door: DOOR_HEX,
  layerValue: LAYER_VALUE_HEX,
  ganLayer: GAN_LAYER_HEX,
}
const COMPASS_PALETTE_LIGHT = {
  colors: COMPASS_COLORS_LIGHT,
  wuxing: WUXING_HEX_LIGHT,
  door: DOOR_HEX_LIGHT,
  layerValue: LAYER_VALUE_HEX_LIGHT,
  ganLayer: GAN_LAYER_HEX_LIGHT,
}

/** 取当前主题的整套取色表（罗盘 / 四柱条 / 九宫共用） */
export function compassPalette(isDark) {
  return isDark === false ? COMPASS_PALETTE_LIGHT : COMPASS_PALETTE_DARK
}

/**
 * 八卦卦象：自上而下三爻，1 阳爻 / 0 阴爻（与 GONGS 的 key 对应）
 */
export const BAGUA_LINES = {
  li: [1, 0, 1],   // 离 ☲ 中虚
  kun: [0, 0, 0],  // 坤 ☷ 三断
  dui: [0, 1, 1],  // 兑 ☱ 上缺
  qian: [1, 1, 1], // 乾 ☰ 三连
  kan: [0, 1, 0],  // 坎 ☵ 中满
  gen: [1, 0, 0],  // 艮 ☶ 上实
  zhen: [0, 0, 1], // 震 ☳ 下实
  xun: [1, 1, 0],  // 巽 ☴ 下断
}

/** 空值安全取文本 */
function textOf(v) {
  return String(v === undefined || v === null ? '' : v).trim()
}

/** 干支柱 → { gan, zhi }（残缺位为 ''） */
export function pillarOf(gz) {
  const s = textOf(gz)
  return { gan: s.charAt(0), zhi: s.charAt(1) }
}

/* 生辰展示文案见 @/utils/qmBirth（缺省生辰 / 时辰换算） */
