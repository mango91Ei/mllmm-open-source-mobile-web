/**
 * 紫微排盘历史记录（localStorage 键 psa_pan_history）：成功排盘记一条，同参去重，上限 50
 */
import { pad2 } from './format.js'
import { readJSON, writeJSON } from './storage.js'

/** localStorage 键 */
const PAN_HISTORY_KEY = 'psa_pan_history'

/** 历史条数上限：超出裁最旧 */
const PAN_HISTORY_MAX = 50

/** 从 localStorage 读历史（脏数据丢弃，永不抛错）；返回按 ts 降序的数组 */
function readStore() {
  const parsed = readJSON(PAN_HISTORY_KEY, null)
  if (!Array.isArray(parsed)) return []
  return parsed
    .filter(
      (r) =>
        r &&
        typeof r.id === 'string' &&
        (r.gender === '男' || r.gender === '女') &&
        r.birth &&
        Number.isFinite(r.birth.year) &&
        Number.isFinite(r.ts)
    )
    .sort((a, b) => b.ts - a.ts)
}

/** 写回 localStorage（配额超限 / 存储被禁时静默放弃，不影响主流程） */
function writeStore(list) {
  writeJSON(PAN_HISTORY_KEY, list)
}

/** 生辰展示文案：1990年01月01日 16:00（时:分补零） */
export function formatHistoryBirth(birth) {
  if (!birth) return ''
  return `${birth.year}年${pad2(birth.month)}月${pad2(birth.day)}日 ${pad2(birth.hour)}:${pad2(birth.minute)}`
}

/** 去重键（同时充当条目 id）：性别 + 生辰五件套 */
function historyId(gender, birth) {
  const g = gender === '女' ? '女' : '男'
  return `${g}|${birth.year}-${pad2(birth.month)}-${pad2(birth.day)} ${pad2(birth.hour)}:${pad2(birth.minute)}`
}

/** 读全量历史（弹窗打开时取最新快照用；返回数组按最新在前） */
export function getPanHistory() {
  return readStore()
}

/** 记一次排盘：同参去重并提到最前，ts 为排盘发起时刻 */
export function addPanHistory(gender, birth, birthPlace, longitude, ts) {
  if (!birth || !Number.isFinite(birth.year)) return readStore()
  const id = historyId(gender, birth)
  const stamp = Number.isFinite(ts) ? ts : Date.now()
  const rest = readStore().filter((r) => r.id !== id)
  const next = [
    {
      id,
      gender: gender === '女' ? '女' : '男',
      birth: { ...birth },
      birthPlace: birthPlace || '',
      longitude: Number.isFinite(longitude) ? longitude : 0,
      ts: stamp,
    },
    ...rest,
  ]
  const capped = next.slice(0, PAN_HISTORY_MAX)
  writeStore(capped)
  return capped
}

/** 删除单条：按 id 移除，落盘后返回新数组 */
export function removePanHistory(id) {
  const next = readStore().filter((r) => r.id !== id)
  writeStore(next)
  return next
}
