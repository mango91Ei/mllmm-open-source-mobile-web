<template>
  <header class="cmp-header">
    <h1 class="cmp-title">{{ title }}</h1>
    <!-- 截屏：导航左侧，点按 emit('capture')，页面自接截图保存链路；
         capture 开关控制（默认 false，不显示） -->
    <button
      v-if="capture"
      class="cmp-icon-btn cmp-icon-btn--capture"
      type="button"
      aria-label="截屏保存"
      @click="emit('capture')"
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
        <circle cx="12" cy="13.5" r="3.6" />
      </svg>
    </button>
    <!-- 历史记录：导航最右侧，距右 10px 双向居中；
         无历史功能的页面传 :show-history="false" 关掉 -->
    <button
      v-if="showHistory"
      class="cmp-icon-btn"
      type="button"
      aria-label="历史记录"
      @click="emit('history')"
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </svg>
    </button>
  </header>
</template>

<script setup>
/**
 * 通用吸顶导航：半透明墨底 + 毛玻璃，标题居中，左右按钮绝对定位。
 * 用 sticky 吸顶，避免吞掉页面横向手势。
 */
defineProps({
  /** 标题文字 */
  title: { type: String, default: '元局紫微' },
  /** 是否显示右侧「历史记录」按钮（无历史功能的页面传 false） */
  showHistory: { type: Boolean, default: true },
  /** 是否显示左侧截屏按钮（页面自接截屏保存链路） */
  capture: { type: Boolean, default: false },
})

const emit = defineEmits(['history', 'capture'])
</script>

<style scoped>
.cmp-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: center;
  /* 高度取 --qm-header-h（与 AppNav 同值），兜底 54px */
  height: var(--qm-header-h, 54px);
  /* 横贯整屏：负外边距吃掉页面内边距，再用等值内边距把标题推回 */
  margin: calc(-1 * var(--cmp-bleed-top, 6px)) calc(-1 * var(--cmp-bleed-x, 5px)) 0;
  padding: 0 var(--cmp-bleed-x, 5px);
  /* 毛玻璃底走 --qm-nav-bg（global.scss 单一来源），亮色主题自动换肤 */
  background: var(--qm-nav-bg, rgba(14, 19, 29, 0.72));
  box-shadow: inset 0 -1px 0 var(--qm-cell-border, rgba(227, 194, 126, 0.13));
  backdrop-filter: blur(12px) saturate(140%);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
}
.cmp-title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.12em;
  /* 鎏金标题 */
  color: var(--qm-gold, #e3c27e);
}
.cmp-icon-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 2px;
  background: transparent;
  color: var(--qm-gold, #e3c27e);
  cursor: pointer;
  transition: color 0.2s ease, background 0.2s ease;
}
/* 截屏按钮：钉在左侧（与右侧历史镜像） */
.cmp-icon-btn--capture {
  left: 10px;
  right: auto;
}
.cmp-icon-btn:active {
  background: var(--qm-cell-bg, rgba(227, 194, 126, 0.07));
  color: var(--qm-gold-bright, #f7e7be);
}
</style>
