<template>
  <Teleport to="body">
    <Transition name="psa-gua">
      <div v-if="modelValue" class="gua-layer">
        <div class="gua-mask" @click="close" @touchmove.prevent @wheel.prevent></div>

        <div class="gua-panel" role="dialog" aria-modal="true" aria-label="卦象详情">
          <!-- 卦象图：满宽贴卡顶，载入后淡入。图片 HTML 由父级注入，
               失败态「重新加载」在 v-html 内，故在此做事件委托派发 retry -->
          <div class="gua-figure">
            <div class="gua-img-area" @click="onImgAreaClick" v-html="imgHtml"></div>
          </div>

          <!-- 正文区：自身滚动，长配文不撑破卡片 -->
          <div class="gua-body">
            <div class="gua-title" v-html="titleHtml"></div>
            <div v-if="shapeText" class="gua-shape">{{ shapeText }}</div>
            <!-- 段标：先天 / 后天卦共用「倪师点评」，下方短金线 -->
            <p class="gua-label">倪师点评</p>
            <div class="gua-body-text" v-html="contentHtml"></div>
          </div>

          <!-- 底部胶囊关闭钮 -->
          <button class="gua-close" type="button" @click="close">关闭</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
/**
 * 卦象详情弹层：展示 64 卦图 + 卦辞；内容（图片 / 标题 / 卦形 / 正文）由父级传入。
 */
defineProps({
  /** 弹层显隐（v-model） */
  modelValue: { type: Boolean, default: false },
  /** 图片区 HTML（父级负责预加载与占位） */
  imgHtml: { type: String, default: '' },
  /** 标题 HTML：.gua-type 类型章 + .gua-name 卦名 */
  titleHtml: { type: String, default: '' },
  /** 卦形文案 */
  shapeText: { type: String, default: '' },
  /** 正文 HTML */
  contentHtml: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue', 'retry'])

function close() {
  emit('update:modelValue', false)
}

/** 图片区点击委托：v-html 里的「重新加载」按钮无法绑 Vue 事件，按 class 派发 retry */
function onImgAreaClick(e) {
  if (e.target && e.target.closest && e.target.closest('.gua-img-retry')) {
    emit('retry')
  }
}
</script>

<style scoped>
/* 浮层：fixed 铺满视口，grid 居中，内缩 15px */
.gua-layer {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: grid;
  place-items: center;
  padding: 24px 15px;
  pointer-events: none;
}

/* 蒙版：半透明墨色压暗，可点关闭 */
.gua-mask {
  position: absolute;
  inset: 0;
  background: rgba(3, 6, 12, 0.62);
  pointer-events: auto;
}

/* 卡面：半透明墨色 + 金边，12px 圆角；竖排 flex，图固定、正文自身滚动、关闭钮钉底 */
.gua-panel {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 330px;
  max-height: 82vh;
  border-radius: 12px;
  background: rgba(14, 19, 29, 0.86);
  border: 1px solid rgba(227, 194, 126, 0.38);
  box-shadow:
    0 12px 34px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  pointer-events: auto;
  overflow: hidden;
  font-family: 'Noto Serif SC', 'Songti SC', 'SimSun', serif;
  color: var(--qm-text-main, #efe7d6);
}

/* 图区：满宽贴顶，下缘金发丝线 */
.gua-figure {
  position: relative;
  flex: 0 0 auto;
  min-height: 96px;
  background: linear-gradient(180deg, rgba(227, 194, 126, 0.07) 0%, transparent 100%);
  border-bottom: 1px solid rgba(227, 194, 126, 0.15);
}

.gua-img-area {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 96px;
}

/* v-html 注入的图片不带 data-v，必须 :deep 才能命中 */
.gua-img-area :deep(img) {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 0;
}

/* 加载态：spinner + 呼吸文案 + 金色扫光，min-height 撑住不跳动 */
.gua-img-loading {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  min-height: 118px;
  overflow: hidden;
}

.gua-img-loading::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    100deg,
    transparent 32%,
    rgba(227, 194, 126, 0.09) 50%,
    transparent 68%
  );
  transform: translateX(-100%);
  animation: gua-shimmer 1.8s ease-in-out infinite;
  pointer-events: none;
}

@keyframes gua-shimmer {
  to {
    transform: translateX(100%);
  }
}

.gua-img-spinner {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  border: 2.5px solid rgba(227, 194, 126, 0.18);
  border-top-color: var(--qm-gold, #e3c27e);
  animation: gua-spin 0.9s linear infinite;
}

@keyframes gua-spin {
  to {
    transform: rotate(360deg);
  }
}

/* 加载文案：呼吸明暗，与微光同节奏 */
.gua-img-text {
  margin: 0;
  font-size: 12px;
  letter-spacing: 0.14em;
  text-indent: 0.14em;
  color: var(--qm-text-label, #655c4c);
  animation: gua-text-pulse 1.8s ease-in-out infinite;
}

@keyframes gua-text-pulse {
  0%,
  100% {
    opacity: 0.55;
  }
  50% {
    opacity: 1;
  }
}

/* 失败态：文案 + 重新加载按钮（经事件委托派发 retry） */
.gua-img-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 24px 0;
}

.gua-img-error-text {
  margin: 0;
  font-size: 13px;
  letter-spacing: 0.04em;
  color: var(--qm-text-label, #655c4c);
}

.gua-img-retry {
  min-width: 108px;
  height: 30px;
  padding: 0 16px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-indent: 0.16em;
  color: var(--qm-gold, #e3c27e);
  background: var(--qm-btn-gold-fill, rgba(227, 194, 126, 0.1));
  border: 1px solid rgba(227, 194, 126, 0.42);
  border-radius: 5px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.gua-img-retry:active {
  background: var(--qm-btn-gold-fill-hover, rgba(227, 194, 126, 0.2));
  border-color: rgba(227, 194, 126, 0.62);
}

.gua-img-fadein {
  animation: gua-fadein 0.45s ease;
}

@keyframes gua-fadein {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* 正文区：自身滚动，上内距 14px 与标题成组 */
.gua-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 14px 16px 4px;
  scrollbar-width: thin;
  scrollbar-color: rgba(227, 194, 126, 0.3) transparent;
}

.gua-body::-webkit-scrollbar {
  width: 3px;
}

.gua-body::-webkit-scrollbar-thumb {
  background: rgba(227, 194, 126, 0.3);
  border-radius: 2px;
}

/* 标题行：类型胶囊章 + 卦名（鎏金裁字），居中同组 */
.gua-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.gua-title :deep(.gua-type) {
  flex: 0 0 auto;
  padding: 2px 9px;
  border: 1px solid var(--qm-cell-border, rgba(227, 194, 126, 0.2));
  border-radius: 999px;
  font-family: inherit;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--qm-gold, #e3c27e);
  line-height: 1.5;
}

.gua-title :deep(.gua-name) {
  margin: 0;
  min-width: 0;
  font-size: 17px;
  font-weight: 900;
  letter-spacing: 0.1em;
  background: var(--qm-gold-text-gradient, linear-gradient(180deg, #f7e7be 0%, #e3c27e 45%, #c9a34d 100%));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 象名：标题下一行 */
.gua-shape {
  margin: 6px 0 0;
  text-align: center;
  font-size: 12px;
  letter-spacing: 0.08em;
  color: var(--qm-gold, #e3c27e);
  opacity: 0.85;
}

/* 段标「倪师点评」：加粗亮金 + 下方短金线 */
.gua-label {
  position: relative;
  margin: 16px 0 0;
  padding-bottom: 8px;
  text-align: center;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-indent: 0.16em;
  color: var(--qm-gold-bright, #f7e7be);
}

.gua-label::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 14px;
  height: 1px;
  margin-left: -7px;
  background: var(--qm-line-mid, rgba(227, 194, 126, 0.28));
  border-radius: 1px;
}

/* 配文：宋体正文，pre-line 保留原文换行 */
.gua-body-text :deep(.gua-section-text) {
  margin: 10px 0 0;
  font-family: inherit;
  font-size: 13px;
  line-height: 1.85;
  letter-spacing: 0.02em;
  color: var(--qm-text-main, #efe7d6);
  white-space: pre-line;
  text-align: justify;
  overflow-wrap: anywhere;
}

/* 底部关闭钮：120×34 胶囊，钉在卡底不入滚动区 */
.gua-close {
  flex: 0 0 auto;
  display: block;
  width: 120px;
  height: 34px;
  margin: 4px auto 14px;
  padding: 0;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-indent: 0.2em;
  color: var(--qm-gold, #e3c27e);
  background: var(--qm-btn-gold-fill, rgba(227, 194, 126, 0.1));
  border: 1px solid rgba(227, 194, 126, 0.42);
  border-radius: 999px; /* px-to-viewport-ignore */
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.2s ease, border-color 0.2s ease;
}

.gua-close:active {
  background: var(--qm-btn-gold-fill-hover, rgba(227, 194, 126, 0.2));
  border-color: rgba(227, 194, 126, 0.62);
}

/* 弹层过渡：只走 opacity / transform */
.psa-gua-enter-active,
.psa-gua-leave-active {
  transition: opacity 0.26s ease;
}

.psa-gua-enter-active .gua-panel,
.psa-gua-leave-active .gua-panel {
  transition: transform 0.26s cubic-bezier(0.33, 0, 0.2, 1), opacity 0.26s ease;
}

.psa-gua-enter-from,
.psa-gua-leave-to {
  opacity: 0;
}

.psa-gua-enter-from .gua-panel,
.psa-gua-leave-to .gua-panel {
  transform: scale(0.96) translateY(8px);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .gua-img-spinner {
    animation-duration: 1.6s;
  }
  .gua-img-loading::after,
  .gua-img-text {
    animation-duration: 3.2s;
  }
  .psa-gua-enter-from .gua-panel,
  .psa-gua-leave-to .gua-panel {
    transform: none;
  }
}
</style>

<!-- 亮色主题：卡面转半透明白纸；html 无 data-v，scoped 下 html[data-theme] 前缀命中不了，故用非 scoped 块 -->
<style>
html[data-theme='light'] .gua-panel {
  background: rgba(251, 251, 252, 0.94);
  border-color: rgba(96, 92, 86, 0.25);
  box-shadow:
    0 10px 30px rgba(44, 44, 48, 0.12),
    inset 0 1px 0 rgba(251, 251, 252, 0.9);
}

html[data-theme='light'] .gua-mask {
  background: rgba(44, 44, 48, 0.28);
}

html[data-theme='light'] .gua-figure {
  background: linear-gradient(180deg, rgba(111, 106, 98, 0.05) 0%, transparent 100%);
  border-bottom-color: rgba(96, 92, 86, 0.16);
}

html[data-theme='light'] .gua-close {
  border-color: rgba(96, 92, 86, 0.28);
}

html[data-theme='light'] .gua-img-retry {
  border-color: rgba(96, 92, 86, 0.28);
}
</style>
