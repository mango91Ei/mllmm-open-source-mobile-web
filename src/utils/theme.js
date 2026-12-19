/**
 * 全局主题：模块级单例 + documentElement.dataset.theme，配色由 global.scss 令牌层切换
 */
import { ref } from 'vue'

/** localStorage 键（与业务缓存键互不混用） */
const THEME_KEY = 'qm_theme'

/** 当前是否暗色主题（默认暗色；用户选择由 localStorage 记住） */
const dark = ref(true)

/** 把状态写到文档根（无 DOM 环境静默跳过） */
function applyToDocument(isDark) {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }
}

/** 启动时从 localStorage 恢复主题（main.js mount 前调用） */
export function initTheme() {
  try {
    /* 默认暗色：只有明确存过 'light' 才切亮；读不到 / 无存储 / 隐私模式保持暗色 */
    dark.value = localStorage.getItem(THEME_KEY) !== 'light'
  } catch (e) {
    /* 无 localStorage / 隐私模式：保持默认暗色 */
  }
  applyToDocument(dark.value)
}

/** 设置主题：更新状态 + 切 dataset + 持久化（失败静默） */
export function setTheme(isDark) {
  dark.value = isDark
  applyToDocument(isDark)
  try {
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light')
  } catch (e) {
    /* 存储不可用时忽略：本次会话内仍然生效 */
  }
}

/** 供组件订阅的状态（只读使用，别在组件里改） */
export const themeState = { dark }
