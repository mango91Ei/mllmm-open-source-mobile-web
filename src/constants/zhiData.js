/** 紫微排盘 — 地支与方位常量 */

/** 十二地支列表（按序） */
export const ZHI_LIST = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

/** 地支 → 4×4 网格行列位置 */
export const ZHI_POSITION = {
  '巳': { row: 0, col: 0 },
  '午': { row: 0, col: 1 },
  '未': { row: 0, col: 2 },
  '申': { row: 0, col: 3 },
  '辰': { row: 1, col: 0 },
  '酉': { row: 1, col: 3 },
  '卯': { row: 2, col: 0 },
  '戌': { row: 2, col: 3 },
  '寅': { row: 3, col: 0 },
  '丑': { row: 3, col: 1 },
  '子': { row: 3, col: 2 },
  '亥': { row: 3, col: 3 }
}

/** 地支 → 方位描述 & 标签位置 */
export const DIR_MAP = {
  '午': { text: '正南方', pos: 'top' },
  '未': { text: '南偏西', pos: 'top' },
  '子': { text: '正北方', pos: 'bottom' },
  '丑': { text: '北偏东', pos: 'bottom' },
  '寅': { text: '东偏北', pos: 'left' },
  '卯': { text: '正东方', pos: 'left' },
  '辰': { text: '东偏南', pos: 'left' },
  '巳': { text: '南偏东', pos: 'left' },
  '申': { text: '西偏南', pos: 'right' },
  '酉': { text: '正西方', pos: 'right' },
  '戌': { text: '西偏北', pos: 'right' },
  '亥': { text: '北偏西', pos: 'right' }
}

/** 生肖 → 颜色 */
export const SHENGXIAO_COLOR = {
  鼠: '#60a5fa',
  牛: '#fbbf24',
  虎: '#34d399',
  兔: '#34d399',
  龙: '#fbbf24',
  蛇: '#f87171',
  马: '#f87171',
  羊: '#fbbf24',
  猴: '#e2e8f0',
  鸡: '#e2e8f0',
  狗: '#fbbf24',
  猪: '#60a5fa'
}

/** 生肖 → 阴影色 */
export const SHENGXIAO_SHADOW = {
  鼠: 'rgba(96,165,250,.4)',
  牛: 'rgba(251,191,36,.4)',
  虎: 'rgba(52,211,153,.4)',
  兔: 'rgba(52,211,153,.4)',
  龙: 'rgba(251,191,36,.4)',
  蛇: 'rgba(248,113,113,.4)',
  马: 'rgba(248,113,113,.4)',
  羊: 'rgba(251,191,36,.4)',
  猴: 'rgba(226,232,240,.3)',
  鸡: 'rgba(226,232,240,.3)',
  狗: 'rgba(251,191,36,.4)',
  猪: 'rgba(96,165,250,.4)'
}

/** 默认出生地信息 */
export const DEFAULT_BIRTH_PLACE = '辽宁省沈阳市'
export const DEFAULT_LONGITUDE = 123.47109664482264

/** 三方四正：给定地支返回同组 4 个地支 */
export const getGroup4 = (zhi) => {
  const i = ZHI_LIST.indexOf(zhi)
  if (i < 0) return [zhi]
  return [zhi, ZHI_LIST[(i + 6) % 12], ZHI_LIST[(i + 4) % 12], ZHI_LIST[(i - 4 + 12) % 12]]
}
