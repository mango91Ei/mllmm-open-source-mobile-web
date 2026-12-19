<template>
  <van-config-provider :theme-vars="themeVars">
    <div class="app-root" :class="{ 'is-dark-shell': darkShell }">
      <router-view v-slot="{ Component: Comp, route }">
        <Transition :name="'page-' + transitionName">
          <keep-alive :include="cachedViews">
            <component :is="Comp" v-if="Comp" :key="route.path" />
          </keep-alive>
        </Transition>
      </router-view>

      <!-- 全局 Toast：唯一实例（订阅 utils/toast.js 状态），位置在底部导航栏上方 20px -->
      <AppToast />

      <!-- 全局请求加载弹窗：唯一实例（订阅 utils/loading.js 状态），屏幕居中 100×100 -->
      <AppLoading />
    </div>
  </van-config-provider>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import AppToast from '@/components/common/AppToast.vue'
import AppLoading from '@/components/common/AppLoading.vue'

const transitionName = ref('forward')

const cachedViews = ['IndexPage']

/** 转场垫底色：深色页兜底（双页同屏，无空档） */
/* 避免与模板 v-slot 的 route 同名（vue/no-template-shadow） */
const currentRoute = useRoute()
const darkShell = computed(() => currentRoute.meta.dark === true)

/* Apple 浅色主题（与 global.scss 的 --ios-* 令牌一致） */
const themeVars = reactive({
  primaryColor: '#007aff',
  background: '#ffffff',
  background2: '#f5f5f7',
  textColor: '#1d1d1f',
  navBarBackgroundColor: 'rgba(255,255,255,0.92)',
  navBarTitleTextColor: '#1d1d1f',
  navBarIconColor: '#1d1d1f',
  tabbarBackground: 'rgba(255,255,255,0.92)',
  tabbarItemTextColor: '#8e8e93',
  tabbarItemActiveColor: '#007aff',
  cellBackground: '#ffffff',
  cellTextColor: '#1d1d1f',
  dialogBackground: '#ffffff',
  dialogTitleTextColor: '#1d1d1f',
  popupBackground: '#ffffff',
})

onMounted(() => {
  window.__setPageTransition = function (dir) {
    transitionName.value = dir
  }
})
</script>

<style>
.app-root {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  overflow-x: hidden;
}

/* 深色页垫底：转场边缘 / keep-alive 首帧兜底 */
.app-root.is-dark-shell {
  background: var(--qm-page-gradient, linear-gradient(180deg, #0e131d 0%, #06080d 100%));
}

/* 通用页面转场（双页同屏交叉过渡）：forward 右滑入 / back 右滑出 / none 淡入淡出；不能加 mode="out-in" */
.page-forward-leave-active,
.page-back-leave-active,
.page-none-leave-active {
  /* !important：页面根自带 relative 时会压过本规则，确保退场页脱流 */
  position: absolute !important;
  /* top 吃掉退场时的 window 滚动量，避免先跳回顶部再滑走 */
  top: var(--qm-leave-y, 0px);
  left: 0;
  right: 0;
  pointer-events: none; /* 转场期间点按只应落在（正在进场/已落定的）新页上 */
}

/* 退场页 fixed 导航等量反向补偿（transform 会改变 fixed 包含块） */
.page-back-leave-to .app-nav,
.page-forward-leave-to .app-nav {
  top: calc(-1 * var(--qm-leave-y, 0px));
}

/* 星解吸顶头卡同理，反向抵消 --qm-leave-y */
.page-back-leave-to .st-head,
.page-forward-leave-to .st-head {
  top: calc(var(--qm-header-h, 54px) + env(safe-area-inset-top) - var(--qm-leave-y, 0px));
}
.page-forward-enter-active,
.page-back-enter-active,
.page-none-enter-active {
  position: relative; /* 进场页顶住文档流；同时也是 z-index 生效的前提 */
  pointer-events: none;
}
.page-forward-enter-active { z-index: 2; } /* 前进：新页在上层滑入，盖住旧页 */
.page-forward-leave-active { z-index: 1; }
.page-back-enter-active { z-index: 1; }    /* 返回：新页在下层淡入，旧页滑走时露出 */
.page-back-leave-active { z-index: 2; }
.page-none-enter-active { z-index: 2; }    /* 同层：新页淡入盖在旧页淡出之上 */
.page-none-leave-active { z-index: 1; }

/* 前进过渡（新页从右侧滑入，旧页同步淡出） */
.page-forward-enter-active {
  transition: transform 0.38s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.38s ease-out;
}
.page-forward-leave-active {
  transition: opacity 0.38s ease-in, transform 0.38s cubic-bezier(0.4, 0, 0.2, 1);
}
.page-forward-enter-from {
  opacity: 0;
  transform: translateX(100%);
}
.page-forward-leave-to {
  opacity: 0;
  transform: translateX(-12px);
}

/* 返回过渡（旧页向右滑出 = 从左滑到右，新页在下层淡入） */
.page-back-enter-active {
  transition: transform 0.38s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.38s ease-out;
}
.page-back-leave-active {
  transition: transform 0.34s cubic-bezier(0.4, 0, 0.2, 1);
}
.page-back-enter-from {
  opacity: 0;
  transform: translateX(-12px);
}
.page-back-leave-to {
  transform: translateX(100%);
}

/* 淡入淡出过渡（同层 Tab 间，交叉淡化） */
.page-none-enter-active {
  transition: opacity 0.18s ease-out;
}
.page-none-leave-active {
  transition: opacity 0.12s ease-in;
}
.page-none-enter-from,
.page-none-leave-to {
  opacity: 0;
}
</style>
