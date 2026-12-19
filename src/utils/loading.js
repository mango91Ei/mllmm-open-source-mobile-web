/**
 * 全局请求加载弹窗：showLoading / hideLoading 成对调用、计数归零才收起，由 <AppLoading /> 订阅
 */
import { ref } from 'vue'

/** 未收起的 showLoading 次数 */
let count = 0
/** 是否可见（Transition 的 v-if 依据） */
const visible = ref(false)

/** 显示加载弹窗（重复调用只累加计数） */
export function showLoading() {
  count += 1
  visible.value = true
}

/** 收起加载弹窗（计数归零才隐藏；多余调用安全忽略） */
export function hideLoading() {
  if (count > 0) count -= 1
  if (count === 0) visible.value = false
}

/** 供 <AppLoading /> 订阅的状态（只读使用，别在组件里改） */
export const loadingState = { visible }
