/**
 * 全局 toast：模块级单例，由 <AppToast /> 订阅，非组件上下文也可直接调用
 */
import { ref } from 'vue'

/** 缺省展示时长（毫秒） */
const DEFAULT_DURATION = 2000

/** toast 文案 */
const text = ref('')
/** 是否可见（Transition 的 v-if 依据） */
const visible = ref(false)
/** 定时器句柄：连续调用时重置，不叠加也不早退 */
let timer = null

/** 显示 toast（重复调用以最后一次为准，重新计时） */
export function showToast(msg, duration) {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
  text.value = msg === null || msg === undefined ? '' : String(msg)
  visible.value = true
  const ms = duration || DEFAULT_DURATION
  /* 无宿主环境（SSR）：状态照常更新，定时器按能力降级 */
  if (typeof setTimeout === 'function') {
    timer = setTimeout(hideToast, ms)
  }
}

/** 立即收起 toast（并清掉待触发的定时器） */
function hideToast() {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
  visible.value = false
}

/** 供 <AppToast /> 订阅的状态（只读使用，别在组件里改） */
export const toastState = { text, visible }
