<template>
  <!-- 全局 Toast：订阅 utils/toast.js 单例状态，位于底部导航上方 -->
  <Transition name="toast-fade">
    <div v-if="visible" class="app-toast" role="status" aria-live="polite">
      <span class="app-toast__text">{{ text }}</span>
    </div>
  </Transition>
</template>

<script setup>
/** 全局 Toast：业务侧统一调用 utils/toast.js 的 showToast。 */
import { toastState } from '@/utils/toast.js'

const { text, visible } = toastState
</script>

<style scoped>
.app-toast {
  position: fixed;
  left: 50%;
  /* 位于 tabbar 高度 + 安全区 + --qm-toast-gap 之上 */
  bottom: calc(
    var(--van-tabbar-height, 50px) + env(safe-area-inset-bottom, 0px) + var(--qm-toast-gap, 20px)
  );
  z-index: var(--qm-toast-z, 10001);
  transform: translateX(-50%);
  max-width: calc(100vw - 48px);
  padding: 10px 32px;
  border-radius: 9999px;
  background: var(--qm-toast-bg, rgba(10, 8, 20, 0.92));
  backdrop-filter: blur(14px) saturate(1.6);
  -webkit-backdrop-filter: blur(14px) saturate(1.6);
  box-shadow:
    0 2px 12px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  font-family: var(--font-songti);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.2;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  /* 只做展示，不拦截点击 */
  pointer-events: none;
}

.app-toast__text {
  color: var(--qm-toast-text, #ffffff);
}

/* 进出场：上浮淡入 + 微缩，退场轻上移淡出 */
.toast-fade-enter-active {
  transition:
    opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}
.toast-fade-leave-active {
  transition:
    opacity 0.25s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.toast-fade-enter-from {
  opacity: 0;
  transform: translateX(-50%) translateY(20px) scale(0.9);
}
.toast-fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(-10px) scale(0.95);
}

@media (prefers-reduced-motion: reduce) {
  .toast-fade-enter-active,
  .toast-fade-leave-active {
    transition: none;
  }
}
</style>
