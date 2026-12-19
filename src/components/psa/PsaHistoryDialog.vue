<template>
  <!-- 排盘历史记录弹窗：列表 / 删除 / 空状态，点击外部不关闭 -->
  <Transition name="phd-pop">
    <div v-if="modelValue" class="phd-layer">
      <!-- 蒙版：只压暗并拦截滚动穿透，点击外部不关闭 -->
      <div class="phd-mask" @touchmove.self.prevent @wheel.self.prevent />
      <div class="phd-card" role="dialog" aria-modal="true" aria-label="历史记录">
        <h2 class="phd-title">历史记录</h2>
        <p class="phd-count">共 {{ records.length }} 条 · 按排盘时间倒序</p>

        <div v-if="records.length" class="phd-list">
          <!-- 整条可点 emit('select', r)；删除钮 @click.stop 不冒泡 -->
          <div
            v-for="r in records"
            :key="r.id"
            class="phd-item"
            role="button"
            tabindex="0"
            aria-label="按此记录重新排盘"
            @click="emit('select', r)"
            @keydown.enter="emit('select', r)"
          >
            <span class="phd-gender" :class="r.gender === '女' ? 'is-female' : 'is-male'">
              {{ r.gender }}
            </span>
            <span class="phd-main">
              <span class="phd-birth">{{ formatHistoryBirth(r.birth) }}</span>
              <span v-if="r.birthPlace" class="phd-place">{{ shortPlace(r.birthPlace) }}</span>
            </span>
            <button class="phd-remove" type="button" aria-label="删除该条记录" @click.stop="emit('remove', r.id)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <p v-else class="phd-empty">暂无排盘记录</p>

        <button class="phd-close" type="button" @click="onClose">关闭</button>
      </div>
    </div>
  </Transition>
</template>

<script setup>
/** 排盘历史记录弹窗：数据由宿主页传入，本组件不直接读写 localStorage。 */
import { formatHistoryBirth } from '@/utils/psaHistory.js'

defineProps({
  /** 显隐（v-model） */
  modelValue: { type: Boolean, default: false },
  /** 历史条目（最新在前） */
  records: { type: Array, default: () => [] },
})

const emit = defineEmits(['update:modelValue', 'remove', 'select'])

/** 出生地简称：去除省 / 自治区 / 特别行政区前缀 */
function shortPlace(place) {
  if (!place) return ''
  const m = String(place).match(/(?:省|自治区|特别行政区)(.+?市?)$/)
  return m ? m[1] : place
}

/** 蒙版 / 关闭：只收口显隐，不动数据 */
function onClose() {
  emit('update:modelValue', false)
}
</script>

<style scoped>
/* 浮层：fixed 铺满视口（z 60），grid 居中，内缩 15px */
.phd-layer {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: grid;
  place-items: center;
  padding: 24px 15px;
  pointer-events: none;
}

/* 蒙版：墨色压暗，拦截滚动穿透 */
.phd-mask {
  position: absolute;
  inset: 0;
  background: rgba(3, 6, 12, 0.62);
  pointer-events: auto;
}

/* 卡面：墨底渐变 + 金边 + 12px 圆角（浮层口径） */
.phd-card {
  position: relative;
  width: 100%;
  max-width: 320px;
  padding: 20px 16px 16px;
  border-radius: 12px;
  background: linear-gradient(180deg, #0e131d 0%, #0a0f18 45%, #06080d 100%);
  border: 1px solid rgba(227, 194, 126, 0.38);
  box-shadow:
    0 12px 34px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  text-align: center;
  pointer-events: auto;
}

/* 主标题：鎏金渐变裁字 */
.phd-title {
  margin: 0;
  font-family: var(--font-songti, 'Noto Serif SC', serif);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-indent: 0.14em;
  background: var(--qm-gold-text-gradient, linear-gradient(180deg, #f7e7be 0%, #e3c27e 45%, #c9a34d 100%));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}

/* 计数小字 */
.phd-count {
  margin: 8px 0 0;
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--qm-gold);
  opacity: 0.72;
}

/* 列表：可视高度恰 5 行；--phd-row-h / --phd-row-gap 与 .phd-item 的内距、gap 强耦合 */
.phd-list {
  --phd-row-h: 50px;
  --phd-row-gap: 8px;
  display: flex;
  flex-direction: column;
  gap: var(--phd-row-gap);
  max-height: calc(5 * var(--phd-row-h) + 4 * var(--phd-row-gap));
  margin-top: 14px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

/* 条目：8px 圆角，整条可点，按压微反馈 */
.phd-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 10px;
  border-radius: 8px;
  background: rgba(227, 194, 126, 0.05);
  border: 1px solid rgba(227, 194, 126, 0.14);
  text-align: left;
  cursor: pointer;
  transition: background 0.2s ease;
}

.phd-item:active {
  background: rgba(227, 194, 126, 0.12);
}

/* 性别圆底徽记：26px 圆形底，男 = 青蓝、女 = 朱红 */
.phd-gender {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  font-size: 11px;
  line-height: 1;
  font-weight: 700;
}

.phd-gender.is-male {
  color: #7fb3d8;
  background: rgba(127, 179, 216, 0.12);
  border: 1px solid rgba(127, 179, 216, 0.45);
}

.phd-gender.is-female {
  color: #e4695a;
  background: rgba(228, 105, 90, 0.12);
  border: 1px solid rgba(228, 105, 90, 0.45);
}

/* 条目主体：生辰（上）+ 出生地（下），窄屏省略号收尾 */
.phd-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.phd-birth {
  font-family: var(--font-songti, 'Noto Serif SC', serif);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--qm-text-main, #efe7d6);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-variant-numeric: tabular-nums;
}

.phd-place {
  font-size: 11px;
  color: var(--qm-text-dim, #8b8271);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 删除钮：26px 圆形发丝钮 + ✕；按压 / 悬停转金 */
.phd-remove {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border-radius: 50%;
  border: 1px solid rgba(227, 194, 126, 0.2);
  background: transparent;
  color: var(--qm-text-label, #655c4c);
  cursor: pointer;
  transition:
    color 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease;
}

.phd-remove svg {
  width: 11px;
  height: 11px;
}

.phd-remove:active {
  color: var(--qm-gold, #e3c27e);
  border-color: rgba(227, 194, 126, 0.45);
  background: rgba(227, 194, 126, 0.08);
}

@media (hover: hover) {
  .phd-remove:hover {
    color: var(--qm-gold, #e3c27e);
    border-color: rgba(227, 194, 126, 0.45);
    background: rgba(227, 194, 126, 0.08);
  }
}

/* 空状态 */
.phd-empty {
  margin: 0;
  padding: 30px 0 26px;
  font-size: 12px;
  letter-spacing: 0.1em;
  color: var(--qm-text-label, #655c4c);
}

/* 底部关闭钮：120×34 胶囊 */
.phd-close {
  display: block;
  width: 120px;
  height: 34px;
  margin: 16px auto 0;
  padding: 0;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-indent: 0.2em;
  color: var(--qm-gold, #e3c27e);
  background: var(--qm-btn-gold-fill);
  border: 1px solid rgba(227, 194, 126, 0.42);
  border-radius: 999px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;
}

.phd-close:active {
  background: var(--qm-btn-gold-fill-hover);
  border-color: rgba(227, 194, 126, 0.62);
}

/* 开合动画：只走 opacity / transform */
.phd-pop-enter-active,
.phd-pop-leave-active {
  transition: opacity 0.26s ease;
}

.phd-pop-enter-active .phd-card,
.phd-pop-leave-active .phd-card {
  transition:
    transform 0.26s cubic-bezier(0.33, 0, 0.2, 1),
    opacity 0.26s ease;
}

.phd-pop-enter-from,
.phd-pop-leave-to {
  opacity: 0;
}

.phd-pop-enter-from .phd-card,
.phd-pop-leave-to .phd-card {
  transform: scale(0.96) translateY(8px);
  opacity: 0;
}

/* 亮色主题：浅灰白渐变 + 石墨灰 */
html[data-theme='light'] .phd-card {
  background: linear-gradient(180deg, #fbfbfc 0%, #f7f7f9 45%, #ececef 100%);
  border-color: rgba(96, 92, 86, 0.25);
  box-shadow:
    0 10px 30px rgba(44, 44, 48, 0.12),
    inset 0 1px 0 rgba(251, 251, 252, 0.9);
}

html[data-theme='light'] .phd-mask {
  background: rgba(44, 44, 48, 0.28);
}

html[data-theme='light'] .phd-item {
  background: rgba(111, 106, 98, 0.05);
  border-color: rgba(111, 106, 98, 0.13);
}

html[data-theme='light'] .phd-gender.is-male {
  color: #3f7196;
  background: rgba(63, 113, 150, 0.1);
  border-color: rgba(63, 113, 150, 0.4);
}

html[data-theme='light'] .phd-gender.is-female {
  color: #b0402f;
  background: rgba(176, 64, 47, 0.1);
  border-color: rgba(176, 64, 47, 0.4);
}

html[data-theme='light'] .phd-close {
  border-color: rgba(96, 92, 86, 0.3);
}

html[data-theme='light'] .phd-close:active {
  border-color: rgba(96, 92, 86, 0.42);
}

/* 减弱动效：只保留淡入淡出 */
@media (prefers-reduced-motion: reduce) {
  .phd-pop-enter-active .phd-card,
  .phd-pop-leave-active .phd-card {
    transition: opacity 0.26s ease;
  }
  .phd-pop-enter-from .phd-card,
  .phd-pop-leave-to .phd-card {
    transform: none;
  }
}
</style>
