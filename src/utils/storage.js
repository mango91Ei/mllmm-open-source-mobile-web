/**
 * localStorage JSON 读写：存储不可用 / 数据损坏时按 fallback 降级，永不抛错。
 * @author mango
 */

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (e) {
    return fallback
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    /* 隐私模式 / 配额超限：静默放弃 */
  }
}
