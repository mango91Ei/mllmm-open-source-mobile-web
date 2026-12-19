/**
 * 生辰文案工具：时辰 / 刻换算与格式化（子时自 23:00 起，1 时辰 = 8 刻 = 120 分钟）
 */

/** 十二时辰名，下标 0 = 子 */
const SHICHEN_NAMES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

/** 每时辰小时数 */
const SHICHEN_HOURS = 2

/** 缺省生辰：1990-08-15 11:30（展示为「1990-08-15 午时」） */
export const DEFAULT_BIRTH = {
  year: 1990,
  month: 8,
  day: 15,
  hour: 11,
  minute: 30,
}

/** 两位补零 */
export function pad2(n) {
  return String(Math.trunc(Number(n) || 0)).padStart(2, '0')
}

/** 小时归一化到 0~23 */
function normHour(hour) {
  return ((Math.trunc(Number(hour) || 0) % 24) + 24) % 24
}

/** 分钟归一化到 0~59 */
function normMinute(minute) {
  const m = Math.trunc(Number(minute) || 0)
  return ((m % 60) + 60) % 60
}

/** 时辰下标（0 = 子 … 11 = 亥，子时自 23 点起） */
export function shichenIndex(hour) {
  return Math.floor(((normHour(hour) + 1) % 24) / SHICHEN_HOURS)
}

/** 时辰名（子 / 丑 / … / 亥） */
function shichenName(hour) {
  return SHICHEN_NAMES[shichenIndex(hour)]
}

/** 生辰展示文案：'1989-01-01 午时'（不拼刻） */
export function formatBirthText(birth) {
  if (!birth) return ''
  const { year, month, day, hour } = birth
  return `${Math.trunc(year)}-${pad2(month)}-${pad2(day)} ${shichenName(hour)}时`
}

/** 机器可读值：'1990-01-01 11:30'（排盘接口用） */
export function toBirthValue(birth) {
  if (!birth) return ''
  const { year, month, day, hour, minute } = birth
  return `${Math.trunc(year)}-${pad2(month)}-${pad2(day)} ${pad2(hour)}:${pad2(minute)}`
}

/** 解析 'YYYY-MM-DD HH:mm'（也接受缺时间部分），非法返回 null */
function parseBirthValue(str) {
  const m = String(str || '').match(/(\d{4})-(\d{1,2})-(\d{1,2})(?:\s+(\d{1,2}):(\d{1,2}))?/)
  if (!m) return null
  return {
    year: Number(m[1]),
    month: Number(m[2]),
    day: Number(m[3]),
    hour: Number(m[4] || 0),
    minute: Number(m[5] || 0),
  }
}

/** 任意形态（对象 / 字符串）归一成生辰五件套 */
export function normalizeBirth(input) {
  if (typeof input === 'string') return parseBirthValue(input) || { ...DEFAULT_BIRTH }
  if (!input || typeof input !== 'object') return { ...DEFAULT_BIRTH }
  return {
    year: Math.trunc(Number(input.year) || DEFAULT_BIRTH.year),
    month: Number(input.month) || DEFAULT_BIRTH.month,
    day: Number(input.day) || DEFAULT_BIRTH.day,
    hour: normHour(input.hour),
    minute: normMinute(input.minute),
  }
}
