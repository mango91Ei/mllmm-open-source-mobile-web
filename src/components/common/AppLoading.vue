<template>
  <!-- 全局请求加载弹窗（App.vue 挂载）：订阅 utils/loading.js 的单例状态。
       玻璃层与动效层分层，动画只变换动效层，避免 backdrop-filter 每帧重采样背景。
       遮罩透明，仅拦截点击以防重复提交。 -->
  <Transition name="loading-fade">
    <div
      v-if="visible"
      class="app-loading"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label="请求处理中"
    >
      <div class="app-loading__box">
        <span class="app-loading__glass" aria-hidden="true"></span>
        <PsaLoader class="app-loading__loader" :size="46" />
      </div>
    </div>
  </Transition>
</template>

<script setup>
/** 全局请求加载弹窗：订阅 utils/loading.js 的模块级状态。 */
import PsaLoader from '@/components/common/PsaLoader.vue'
import { loadingState } from '@/utils/loading.js'

const { visible } = loadingState
</script>

<style scoped>
/* 透明遮罩：只拦点击，不压暗整屏 */
.app-loading {
  position: fixed;
  inset: 0;
  z-index: var(--qm-loading-z, 10000);
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
}

/* 弹窗本体：仅定位容器；祖先若有 transform / opacity 会使 backdrop-filter 失效，
   故不做变换，进出场只作用于动效层 */
.app-loading__box {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100px;
  height: 100px;
}

/* 玻璃层：深玻璃底 + 渐变金框 + 内高光；双层 background + 透明 border 画渐变描边 */
.app-loading__glass {
  position: absolute;
  inset: 0;
  border-radius: 5px;
  border: 1px solid transparent;
  background:
    linear-gradient(var(--qm-toast-bg, rgba(10, 8, 20, 0.92)), var(--qm-toast-bg, rgba(10, 8, 20, 0.92)))
      padding-box,
    var(
        --qm-loading-border-gradient,
        linear-gradient(135deg, #f7e7be 0%, #e3c27e 30%, #c9a34d 62%, #e3c27e 100%)
      )
      border-box;
  backdrop-filter: blur(14px) saturate(1.6);
  -webkit-backdrop-filter: blur(14px) saturate(1.6);
  box-shadow:
    0 6px 24px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
}

/* 动效层：压在玻璃层之上，进出场只作用于它 */
.app-loading__loader {
  position: relative;
  z-index: 1;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

/* 进出场：整屏淡入 + 动效层微缩 */
.loading-fade-enter-active,
.loading-fade-leave-active {
  transition: opacity 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.loading-fade-enter-from,
.loading-fade-leave-to {
  opacity: 0;
}
.loading-fade-enter-from .app-loading__loader,
.loading-fade-leave-to .app-loading__loader {
  transform: scale(0.86);
}

/* 减弱动效：关闭进出场动画 */
@media (prefers-reduced-motion: reduce) {
  .loading-fade-enter-active,
  .loading-fade-leave-active,
  .app-loading__loader {
    transition: none;
  }
}
</style>
