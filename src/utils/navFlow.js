/**
 * 导航返回 + 退场页滚动补偿：返回时把退场页的 window 滚动量写入 --qm-leave-y 供转场抵消
 */

/** 窗口滚动量旁路记录（命令式；不响应式、不渲染） */
let lastWinScrollY = 0
let traced = false

/** 装上被动滚动记录 —— 在路由模块求值时装一次即可（幂等，SSR 下 no-op） */
export function startNavScrollTrace() {
  if (traced || typeof window === 'undefined') return
  traced = true
  lastWinScrollY = window.scrollY || 0
  window.addEventListener(
    'scroll',
    () => {
      lastWinScrollY = window.scrollY || 0
    },
    { passive: true },
  )
}

/** 退场页需上移的距离（px，负值） */
export function leaveShiftPx() {
  if (typeof window === 'undefined') return 0
  const y = Math.max(lastWinScrollY, window.scrollY || 0, 0)
  return y > 0 ? -Math.round(y) : 0
}

/** App 内返回置标：__navBack / __skipScrollNext 必须成对 */
function markNavBack() {
  if (typeof window === 'undefined') return
  window.__navBack = true
  window.__skipScrollNext = true
}

/** App 内返回：优先 history.back()，无上一条历史时回主页 */
export function navBack(router) {
  markNavBack()
  if (typeof window !== 'undefined' && window.history.length > 1) router.back()
  else router.push('/')
}
