import { createRouter, createWebHistory } from 'vue-router'
import { startNavScrollTrace, leaveShiftPx } from '@/utils/navFlow.js'

/* 装上窗口滚动量旁路记录（navFlow.js），用于返回时的退场页补偿 */
startNavScrollTrace()

const routes = [
  {
    path: '/',
    name: 'Index',
    component: () => import('@/index.vue'),
    meta: {
      title: '元局紫微',
      depth: 0,
      dark: true,
    },
  },
  {
    path: '/xuetang/star/:id',
    name: 'XueTangStar',
    component: () => import('@/views/StarDetail.vue'),
    meta: {
      title: '星曜详解',
      depth: 1,
      dark: true,
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (window.__skipScrollNext) {
      window.__skipScrollNext = false
      return false
    }
    if (savedPosition) {
      return savedPosition
    }
    return new Promise((resolve) => {
      setTimeout(() => resolve({ top: 0 }), 350)
    })
  },
})

let navDirection = 'forward'

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '元局紫微'

  // 检测 AppNav 返回按钮标记
  if (window.__navBack) {
    window.__navBack = false
    navDirection = 'back'
  } else {
    const toDepth = to.meta.depth || 0
    const fromDepth = from.meta.depth || 0
    if (toDepth > fromDepth) {
      navDirection = 'forward'
    } else if (toDepth < fromDepth) {
      navDirection = 'back'
    } else {
      // 同层（如 Tab 间、平级页间）走淡入淡出，不横向滑动
      navDirection = 'none'
    }
  }

  /* 退场页滚动补偿：仅 back 方向写入 --qm-leave-y（App.vue 用它抵消跳顶），非 back 写 0 */
  const leaveY = navDirection === 'back' ? leaveShiftPx() : 0
  document.documentElement.style.setProperty('--qm-leave-y', `${leaveY}px`)

  if (window.__setPageTransition) {
    window.__setPageTransition(navDirection)
  }

  next()
})

export { router }
export default router
