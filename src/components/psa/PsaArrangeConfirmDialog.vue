<template>
  <!-- 「排盘确认」弹窗（命盘页）：确认日期 / 性别 / 城市 / 真太阳时后再提交，
       取消或点蒙版则丢弃挂起项。纯受控组件，显隐由 modelValue 控制。 -->
  <Transition name="pac-pop">
    <div v-if="modelValue" class="pac-layer">
      <div class="pac-mask" @click="onCancel" @touchmove.self.prevent @wheel.self.prevent />
      <div class="pac-card" role="dialog" aria-modal="true" aria-label="排盘确认">
        <h2 class="pac-title">排盘确认</h2>
        <p class="pac-tip">即将按以下信息排盘</p>

        <!-- 日期：本次排盘主体，亮金大字 -->
        <p class="pac-value">{{ date }}</p>

        <!-- 性别 / 城市 / 真太阳时：字段名（金）+ 值（白）两件式，仅展示 -->
        <p class="pac-row"><span class="pac-key">性别</span><span class="pac-val">{{ gender }}</span></p>
        <p class="pac-row"><span class="pac-key">城市</span><span class="pac-val">{{ city || '--' }}</span></p>
        <p class="pac-row"><span class="pac-key">真太阳时</span><span class="pac-val">{{ solarTime || '--' }}</span></p>

        <div class="pac-actions">
          <button class="pac-btn is-plain" type="button" @click="onCancel">取消</button>
          <button class="pac-btn is-gold" type="button" @click="onConfirm">确定</button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
/**
 * 排盘确认弹窗：「选择 → 确认入参 → 排盘」的中间闸门。
 */
defineProps({
  /** 显隐（v-model） */
  modelValue: { type: Boolean, default: false },
  /** 日期展示文案（'1990-01-01 11:30'） */
  date: { type: String, default: '' },
  /** 性别（'男' / '女'，宿主页直接给汉字） */
  gender: { type: String, default: '' },
  /** 城市短名（'沈阳'） */
  city: { type: String, default: '' },
  /** 真太阳时（'YYYY-MM-DD HH:mm:ss'） */
  solarTime: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

/** 取消 / 点蒙版：先 emit cancel 再收口 */
function onCancel() {
  emit('cancel')
  emit('update:modelValue', false)
}

/** 确定：emit confirm 后弹窗淡出 */
function onConfirm() {
  emit('confirm')
  emit('update:modelValue', false)
}
</script>

<style scoped>
/* 浮层：fixed 铺满视口，grid 居中，内缩 15px */
.pac-layer {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: grid;
  place-items: center;
  padding: 24px 15px;
  pointer-events: none;
}

/* 蒙版：墨色压暗，可点关闭 */
.pac-mask {
  position: absolute;
  inset: 0;
  background: rgba(3, 6, 12, 0.62);
  pointer-events: auto;
}

/* 卡面：墨底渐变 + 金边 + 12px 圆角 */
.pac-card {
  position: relative;
  width: 100%;
  max-width: 300px;
  padding: 22px 18px 18px;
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
.pac-title {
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

/* 引导小字 */
.pac-tip {
  margin: 14px 0 0;
  font-size: 12px;
  letter-spacing: 0.1em;
  color: var(--qm-gold);
}

/* 日期值：亮金宋体 700 18px */
.pac-value {
  margin: 8px 0 0;
  font-family: var(--font-songti, 'Noto Serif SC', serif);
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--qm-name-ink-hi);
}

/* 字段行：值 14px 暖白 + 字段名 11px 鎏金 */
.pac-row {
  margin: 8px 0 0;
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 6px;
  font-size: 14px;
  letter-spacing: 0.06em;
  color: var(--qm-text-main, #efe7d6);
}

.pac-key {
  flex-shrink: 0;
  font-size: 11px;
  letter-spacing: 0.1em;
  color: var(--qm-gold);
}

.pac-val {
  font-weight: 700;
  color: inherit;
  font-variant-numeric: tabular-nums;
}

/* 按钮行：34 高、flex:1 平分，主次靠平面色差 */
.pac-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
}

/* 按钮：纯平面，零渐变零投影 */
.pac-btn {
  flex: 1;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 34px;
  border-radius: 999px;
  font-family: var(--font-songti, 'Noto Serif SC', serif);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-indent: 0.16em;
  cursor: pointer;
  transition:
    background 0.22s ease,
    border-color 0.22s ease,
    color 0.22s ease,
    transform 0.18s ease;
}

/* 取消：弱化件（暖灰字 + 最淡发丝边） */
.pac-btn.is-plain {
  border: 1px solid var(--qm-name-cancel-edge);
  background: transparent;
  color: var(--qm-name-cancel-ink);
  font-weight: 500;
  letter-spacing: 0.14em;
  text-indent: 0.14em;
}

.pac-btn.is-plain:active {
  border-color: var(--qm-name-edge);
  background: var(--qm-name-ring);
}

/* 确定：强调件（透明金背景板 + 亮金字） */
.pac-btn.is-gold {
  border: 1px solid var(--qm-name-edge);
  background: var(--qm-name-fill);
  color: var(--qm-name-ink-hi);
  letter-spacing: 0.18em;
  text-indent: 0.18em;
}

.pac-btn.is-gold:active {
  background: var(--qm-name-fill-hover);
}

.pac-btn:focus-visible {
  outline: 2px solid var(--qm-gold-bright, #f7e7be);
  outline-offset: 1px;
}

/* 桌面 / 鼠标环境：只换平面色档 */
@media (hover: hover) {
  .pac-btn.is-plain:hover {
    border-color: var(--qm-name-edge);
    background: var(--qm-name-ring);
  }
  .pac-btn.is-gold:hover {
    background: var(--qm-name-fill-hover);
  }
}

/* 开合动画：蒙版淡入淡出 + 卡片缩放位移 */
.pac-pop-enter-active,
.pac-pop-leave-active {
  transition: opacity 0.26s ease;
}

.pac-pop-enter-active .pac-card,
.pac-pop-leave-active .pac-card {
  transition:
    transform 0.26s cubic-bezier(0.33, 0, 0.2, 1),
    opacity 0.26s ease;
}

.pac-pop-enter-from,
.pac-pop-leave-to {
  opacity: 0;
}

.pac-pop-enter-from .pac-card,
.pac-pop-leave-to .pac-card {
  transform: scale(0.96) translateY(8px);
  opacity: 0;
}

/* 亮色主题：近白渐变卡 + 石墨灰边 */
html[data-theme='light'] .pac-card {
  background: linear-gradient(180deg, #fbfbfc 0%, #f7f7f9 45%, #ececef 100%);
  border-color: rgba(96, 92, 86, 0.25);
  box-shadow:
    0 10px 30px rgba(44, 44, 48, 0.12),
    inset 0 1px 0 rgba(251, 251, 252, 0.9);
}

html[data-theme='light'] .pac-mask {
  background: rgba(44, 44, 48, 0.28);
}

/* 减弱动效：只保留淡入淡出 */
@media (prefers-reduced-motion: reduce) {
  .pac-pop-enter-active .pac-card,
  .pac-pop-leave-active .pac-card {
    transition: opacity 0.26s ease;
  }

  .pac-pop-enter-from .pac-card,
  .pac-pop-leave-to .pac-card {
    transform: none;
  }
}
</style>
