/** 紫微斗数工具函数 */
import { GUA64_DATA } from '@/constants/gua64Data.js'

/** 按卦名（模糊包含匹配）查询 64 卦数据 */
export function getGuaContentByName(guaName) {
  if (!guaName || !GUA64_DATA) return null
  const keys = Object.keys(GUA64_DATA)
  for (let i = 0; i < keys.length; i++) {
    if (guaName.indexOf(keys[i]) >= 0) return GUA64_DATA[keys[i]]
  }
  return null
}

/** 从完整地址中提取城市部分 */
export function extractCityName(fn) {
  if (!fn) return ''
  const d = ['北京市', '上海市', '天津市', '重庆市', '香港特别行政区', '澳门特别行政区', '香港', '澳门']
  for (let i = 0; i < d.length; i++) {
    if (fn === d[i]) return d[i].replace('特别行政区', '')
    if (fn === d[i] + d[i]) return d[i].replace('特别行政区', '')
  }
  const provList = ['省', '自治区']
  for (let j = 0; j < provList.length; j++) {
    const idx = fn.indexOf(provList[j])
    if (idx > 0) return fn.substring(idx + provList[j].length)
  }
  return fn
}

/** 真太阳时 = 出生时间 + 经度时差 + 均时差 − 夏令时；lng 缺省按 120 计算 */
export function calcTrueSolarTime(ds, lng, isDaylightSaving = false) {
  const s = String(ds || '')
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})[ T](\d{1,2}):(\d{1,2})/.exec(s)
  const numLng = Number(lng)
  const longitude = (lng === undefined || lng === null || isNaN(numLng)) ? 120 : numLng
  if (!m) {
    return new Date(s.replace(/-/g, '/'))
  }
  /* 出生时间（本地钟面，秒 0） */
  let birth = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]),
    Number(m[4]), Number(m[5]), 0)
  /* 1. 夏令时：先减 1 小时，后续年内序数取修正后的日期（参考实现时序） */
  if (isDaylightSaving) {
    birth = new Date(birth.getTime() - 3600 * 1000)
  }
  /* 3. 均时差：年内序数 1~366，固定 365 归一（参考实现同式） */
  const by = birth.getFullYear(), bm = birth.getMonth(), bd = birth.getDate()
  const dayOfYear = Math.floor((Date.UTC(by, bm, bd) - Date.UTC(by, 0, 1)) / 86400000) + 1
  const B = (dayOfYear - 1) * 2 * Math.PI / 365
  const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B)
  /* 2 + 4. 经度时差与均时差（毫秒级截断对齐 Java long 强转），综合后 floor 到分钟 */
  const longitudeDiffMs = Math.trunc((longitude - 120.0) * 4 * 60 * 1000)
  const eotMs = Math.trunc(eot * 60 * 1000)
  const trueSolarMs = birth.getTime() + longitudeDiffMs + eotMs
  return new Date(Math.floor(trueSolarMs / 60000) * 60000)
}

/** 真太阳时格式化为 YYYY-MM-DD HH:mm:ss */
export function formatSolarTime(d) {
  const y = d.getFullYear()
  const m = ('0' + (d.getMonth() + 1)).slice(-2)
  const dd = ('0' + d.getDate()).slice(-2)
  const h = ('0' + d.getHours()).slice(-2)
  const mi = ('0' + d.getMinutes()).slice(-2)
  return y + '-' + m + '-' + dd + ' ' + h + ':' + mi + ':00'
}

/** 星曜颜色表 */
const STAR_COLOR_MAP = {
  '紫微': '#a78bfa', '天机': '#4ade80', '太阳': '#facc15', '武曲': '#a8a29e',
  '天同': '#7dd3fc', '廉贞': '#c084fc', '天府': '#d4a574', '太阴': '#93c5fd',
  '贪狼': '#fb923c', '巨门': '#6b7280', '天相': '#5eead4', '天梁': '#a3e635',
  '七杀': '#f87171', '破军': '#22d3ee', '禄存': '#fbbf24', '天马': '#f97316',
  '左辅': '#86efac', '右弼': '#67e8f9', '文昌': '#fde68a', '文曲': '#a5f3fc',
  '天魁': '#f0abfc', '天钺': '#fb7185', '擎羊': '#ef4444', '陀罗': '#9ca3af',
  '火星': '#f97316', '铃星': '#dc2626', '地空': '#64748b', '地劫': '#475569',
  '红鸾': '#fb7185', '天喜': '#fda4af', '天姚': '#f472b6', '咸池': '#f9a8d4',
  '天才': '#38bdf8', '天官': '#4ade80', '天福': '#fbbf24', '恩光': '#fde68a',
  '天贵': '#c084fc', '龙池': '#38bdf8', '凤阁': '#f472b6', '三台': '#86efac',
  '八座': '#86efac', '封诰': '#fde68a', '台辅': '#5eead4', '天巫': '#9ca3af',
  '天刑': '#dc2626', '破碎': '#a8a29e', '蜚廉': '#b45309', '大耗': '#ef4444',
  '小耗': '#d97706', '天虚': '#94a3b8', '天哭': '#818cf8', '天伤': '#e11d48',
  '天使': '#5eead4', '劫煞': '#f87171', '孤辰': '#94a3b8', '寡宿': '#94a3b8',
  '天德': '#86efac', '月德': '#93c5fd', '龙德': '#4ade80', '天月': '#a3e635',
  '年解': '#67e8f9', '月解': '#7dd3fc', '解神': '#34d399', '天厨': '#fbbf24',
  '天寿': '#a8a29e', '阴煞': '#94a3b8', '华盖': '#c084fc', '岁驿': '#f97316',
  '息神': '#64748b', '伏兵': '#a8a29e', '指背': '#b45309', '灾煞': '#dc2626',
  '天煞': '#991b1b', '月煞': '#6366f1', '亡神': '#475569', '博士': '#38bdf8',
  '力士': '#a8a29e', '青龙': '#4ade80', '将军': '#ef4444', '奏书': '#fde68a',
  '飞廉': '#92400e', '喜神': '#fb923c', '病符': '#a8a29e', '官符': '#dc2626',
  '丧门': '#475569', '贯索': '#94a3b8', '晦气': '#64748b', '白虎': '#b91c1c',
  '吊客': '#6366f1'
}
export function starColor(name) {
  return STAR_COLOR_MAP[name] || '#22d3ee'
}

/** 解析星曜字符串：主名 / 辅名 / 四化类型 */
export function parseStar(str) {
  const parts = str.trim().split(/\s+/)
  const main = parts[0] || ''
  let sub = parts.slice(1).join(' ')
  let huaType = ''
  if (sub.indexOf('化科') >= 0) huaType = 'ke'
  else if (sub.indexOf('化权') >= 0) huaType = 'quan'
  else if (sub.indexOf('化禄') >= 0) huaType = 'lu'
  else if (sub.indexOf('化忌') >= 0) huaType = 'ji'
  sub = sub.replace(/化(科|权|禄|忌)/g, '$1')
  return { main, sub, huaType }
}

/** 辅名 HTML（逐字 .st-c 块，四化字标红） */
export function buildSubHtml(sub, huaType) {
  if (!sub) return ''
  const clsMap = { ke: 'ke-char', quan: 'quan-char', lu: 'lu-char', ji: 'ji-char' }
  const HUA = '科权禄忌'
  const inner = Array.from(sub).map((ch) => {
    if (HUA.indexOf(ch) >= 0) {
      return '<span class="st-c sihua-char ' + (clsMap[huaType] || '') + '">' + ch + '</span>'
    }
    return '<span class="st-c">' + ch + '</span>'
  }).join('')
  return '<span class="st-sub">' + inner + '</span>'
}

/** 十四主星（紫微系六 + 天府系八） */
const MAIN_STARS = ['紫微', '天机', '太阳', '武曲', '天同', '廉贞',
  '天府', '太阴', '贪狼', '巨门', '天相', '天梁', '七杀', '破军']

/** 星曜分层排序：带四化 > 主星 > 其余，同级保持原序 */
export function sortStars(list) {
  const tier = (str) => {
    const p = parseStar(str)
    if (p.huaType) return 0                              // 带四化标记
    if (MAIN_STARS.indexOf(p.main) >= 0) return 1        // 主星
    return 2                                             // 其余
  }
  return list.map((s, i) => ({ s, i })).sort((a, b) => {
    const ta = tier(a.s), tb = tier(b.s)
    if (ta !== tb) return ta - tb
    return a.i - b.i                                     // 同级稳定：保持原相对顺序
  }).map((x) => x.s)
}

/** 四化 CSS 类名 */
export function huaClass(type) {
  const map = { ke: 'sihuake', quan: 'sihuaquan', lu: 'sihualu', ji: 'sihuaji' }
  return map[type] || ''
}

/** 宫位名样式类（hl=重要宫, sc=次要宫） */
export function gongClass(name) {
  const hl = ['命宫', '迁移', '财帛', '事业']
  const sc = ['夫妻', '交友', '疾厄', '福德', '子女', '兄弟', '父母', '田宅']
  if (hl.indexOf(name) >= 0) return 'hl'
  if (sc.indexOf(name) >= 0) return 'sc'
  return ''
}
