<template>
  <div class="index-page">
    <!-- 内容区：排盘、星象、设置三个页面同处一条横向轨道，点击底部 Tabbar 切换。 -->
    <div ref="tabContentEl" class="tab-content">
      <section
        v-for="(tab, i) in tabs"
        :key="tab.key"
        class="tab-pane"
        :style="paneStyle(i)"
      >
        <!-- 首次进入才挂载，之后常驻：保留各页面状态，首屏只加载排盘。 -->
        <component
          :is="tab.component"
          v-if="mountedTabs.includes(i)"
          :active="activeTab === i"
        />
      </section>
    </div>

    <!-- 底部 Tabbar：纯文字 + 艺术字体（唯一切页入口） -->
    <van-tabbar :model-value="activeTab" placeholder safe-area-inset-bottom @change="selectTab">
      <van-tabbar-item v-for="tab in tabs" :key="tab.key">{{ tab.label }}</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onActivated, onBeforeUnmount } from 'vue'
import MingPan from '@/views/tab/MingPan.vue'
import XueTang from '@/views/tab/XueTang.vue'
import Settings from '@/views/tab/Settings.vue'

defineOptions({ name: 'IndexPage' })

const tabs = [
  { key: 'mingpan', label: '排盘', component: MingPan },
  { key: 'xuetang', label: '星象', component: XueTang },
  { key: 'settings', label: '设置', component: Settings },
]

const activeTab = ref(0)

/* 面板惰性挂载 */
/** 已挂载过的面板下标：首次进入才挂载，之后常驻以保留页面状态 */
const mountedTabs = ref([0])

function mountPane(i) {
  if (i >= 0 && i < tabs.length && !mountedTabs.value.includes(i)) {
    mountedTabs.value.push(i)
  }
}

watch(activeTab, mountPane)

/** 点击 Tabbar 切页：先挂载目标面板并强制样式结算，再切 activeTab 播放滑入 */
async function selectTab(i) {
  if (i === activeTab.value || i < 0 || i >= tabs.length) return
  mountPane(i)
  await nextTick()
  const host = tabContentEl.value
  const pane = host ? host.querySelectorAll('.tab-pane')[i] : null
  if (pane) void pane.offsetHeight
  activeTab.value = i
}

/* 二级页返回后保持滚动位置：scroll 捕获相位旁路记录到面板元素（keep-alive 会归零 scrollTop） */
const tabContentEl = ref(null)

function onPaneScroll(e) {
  const el = e.target
  if (!el || !el.classList || !el.classList.contains('tab-pane') || !el.isConnected) return
  el.__paneScrollTop = el.scrollTop
}

function applyPaneScroll(el) {
  const top = el.__paneScrollTop
  if (top > 0 && Math.abs(el.scrollTop - top) > 0.5) el.scrollTop = top
}

onMounted(() => {
  const host = tabContentEl.value
  /* capture：scroll 不冒泡；passive：纯记录 */
  if (host) host.addEventListener('scroll', onPaneScroll, { capture: true, passive: true })
})

onBeforeUnmount(() => {
  const host = tabContentEl.value
  if (host) host.removeEventListener('scroll', onPaneScroll, { capture: true })
})

/* keep-alive 激活时回灌（首次挂载也会触发：此时还没有记录值 ⇒ 天然不动作） */
onActivated(() => {
  const host = tabContentEl.value
  if (!host) return
  host.querySelectorAll('.tab-pane').forEach(applyPaneScroll)
})

/* 面板横向轨道 */
/** 面板位移：相对当前屏的百分比偏移，静止时返回 none */
function paneStyle(i) {
  const offset = (i - activeTab.value) * 100
  if (offset === 0) return { transform: 'none' }
  return { transform: `translateX(${offset}%)` }
}
</script>

<style scoped>
/* 页面背景渐变与主文字 / 底部导航配色 */
.index-page {
  /* 定高应用外壳：整屏由内容区 + Tabbar 组成，滚动交给各页面自己 */
  height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--qm-page-gradient, linear-gradient(180deg, #0e131d 0%, #06080d 100%));
  color: var(--qm-text-main, #efe7d6);
  font-family: 'Noto Serif SC', 'Songti SC', 'SimSun', serif;
}

/* 内容区：裁切窗口 */
.tab-content {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
  /* 阻止横向手势穿透到浏览器（iOS 侧滑返回 / Android 横滑导航） */
  overscroll-behavior-x: none;
}

/* 单屏面板：绝对定位叠放，位移放在面板自身（弹层包含块不受影响） */
.tab-pane {
  position: absolute;
  inset: 0;
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior-x: none;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

/* 无障碍：尊重减弱动效偏好 */
@media (prefers-reduced-motion: reduce) {
  .tab-pane {
    transition: none;
  }
}

/* Tabbar：半透明白 4.5% + 鎏金发丝线（常驻底板，与选中态无关） */
:deep(.van-tabbar) {
  background: var(--qm-tabbar-bg, rgba(255, 255, 255, 0.045));
  border-top: 1px solid var(--qm-cell-border, rgba(227, 194, 126, 0.13));
  backdrop-filter: blur(16px) saturate(1.4);
  -webkit-backdrop-filter: blur(16px) saturate(1.4);
}
/* 亮色主题的「柔和化」覆盖写在 assets/styles/global.scss（html 前缀在 scoped 里拿不到 data-v） */

/* 未选：灰黑字（--qm-tabbar-text，中性灰）；选中态才转金 */
:deep(.van-tabbar-item) {
  color: var(--qm-tabbar-text, #666666);
}

:deep(.van-tabbar-item__text) {
  font-family: var(--font-songti);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.04em;
}

/* 选中：金色字。不加背景块 / 不加药丸 / 不改字重 —— 只改颜色 */
:deep(.van-tabbar-item--active) {
  color: var(--qm-tabbar-active-text, #c9a34d);
  background: transparent;
}
</style>
