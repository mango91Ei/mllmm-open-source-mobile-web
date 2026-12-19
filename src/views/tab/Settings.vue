<template>
  <section class="settings-page">
    <div class="brand-card" aria-label="应用信息">
      <div class="brand-mark">
        <PsaTaijiMark :size="MARK_SIZE" />
      </div>
      <div class="brand-name">元局紫微</div>
      <div class="brand-slogan">看得懂、玩得转的紫微命盘</div>
      <span class="brand-rule" aria-hidden="true" />
    </div>

    <div class="entry-card" role="group" aria-label="设置入口">
      <div class="entry-item theme-row" role="group" aria-label="主题切换">
        <svg class="entry-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"
          />
          <circle class="entry-icon-dot" cx="13.5" cy="6.6" r="1.15" />
          <circle class="entry-icon-dot" cx="17.4" cy="10.6" r="1.15" />
          <circle class="entry-icon-dot" cx="8.6" cy="7.6" r="1.15" />
          <circle class="entry-icon-dot" cx="6.6" cy="12.4" r="1.15" />
        </svg>
        <span class="entry-label">主题</span>
        <div class="theme-seg">
          <span class="theme-thumb" :class="{ 'is-right': themeState.dark.value }" aria-hidden="true"></span>
          <button
            class="theme-opt"
            type="button"
            :class="{ 'is-active': !themeState.dark.value }"
            :aria-pressed="!themeState.dark.value"
            @click="pickTheme(false)"
          >
            亮色主题
          </button>
          <button
            class="theme-opt"
            type="button"
            :class="{ 'is-active': themeState.dark.value }"
            :aria-pressed="themeState.dark.value"
            @click="pickTheme(true)"
          >
            暗色主题
          </button>
        </div>
      </div>
    </div>

    <footer class="page-foot">
      <p class="page-copyright">Copyright © 2025 - 2026 Wh.All Rights Reserved.</p>
      <p class="page-company">沈阳元局文化科技有限公司</p>
    </footer>
  </section>
</template>

<script setup>
import { themeState, setTheme } from '@/utils/theme.js'
import PsaTaijiMark from '@/components/common/PsaTaijiMark.vue'

const MARK_SIZE = 40

defineProps({
  /** 是否为当前激活 Tab */
  active: { type: Boolean, default: false },
})

function pickTheme(isDark) {
  setTheme(isDark)
}
</script>

<style scoped>
.settings-page {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  padding: 12px 5px calc(14px + env(safe-area-inset-bottom));
  background: var(--qm-page-gradient, linear-gradient(180deg, #0e131d 0%, #06080d 100%));
  color: var(--qm-text-main, #efe7d6);
  font-family: var(--font-songti);
}

.brand-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 120px;
  padding: 0 16px;
  border-radius: 2px;
  background:
    radial-gradient(86% 64% at 50% 0%, rgba(227, 194, 126, 0.1) 0%, rgba(227, 194, 126, 0) 70%),
    var(--qm-panel-bg, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--qm-card-border, rgba(227, 194, 126, 0.18));
}

.brand-mark {
  position: relative;
  display: grid;
  place-items: center;
  padding: 8px;
}
.brand-mark::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: radial-gradient(50% 50% at 50% 50%, rgba(227, 194, 126, 0.2) 0%, rgba(227, 194, 126, 0) 72%);
}
.brand-mark::after {
  content: '';
  position: absolute;
  inset: 4px;
  border-radius: 50%;
  border: 1px solid var(--qm-line-faint, rgba(227, 194, 126, 0.22));
}
.brand-mark > :deep(.taiji-mark) {
  position: relative;
  z-index: 1;
}

.brand-name {
  margin-top: 8px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-indent: 0.14em;
  background: var(--qm-gold-text-gradient, linear-gradient(180deg, #f7e7be 0%, #e3c27e 45%, #c9a34d 100%));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}
.brand-slogan {
  margin-top: 4px;
  font-size: 11px;
  letter-spacing: 0.08em;
  text-indent: 0.08em;
  color: var(--qm-text-dim, #8b8271);
}
.brand-rule {
  width: 28px;
  height: 1px;
  margin-top: 6px;
  background: linear-gradient(90deg, rgba(227, 194, 126, 0) 0%, var(--qm-gold, #e3c27e) 50%, rgba(227, 194, 126, 0) 100%);
  opacity: 0.75;
}

.entry-card {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin-top: 10px;
  padding: 4px 0;
  border-radius: 2px;
  background: var(--qm-panel-bg, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--qm-card-border, rgba(227, 194, 126, 0.18));
}
.entry-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  padding: 13px 16px;
  font-family: inherit;
  color: var(--qm-gold, #e3c27e);
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  -webkit-tap-highlight-color: transparent;
  transition: color 0.2s ease, background-color 0.2s ease;
}
.entry-icon {
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6px;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.entry-icon-dot {
  fill: currentColor;
  stroke: none;
}
.entry-label {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--qm-text-main, #efe7d6);
  white-space: nowrap;
}
.entry-item:active {
  color: var(--qm-gold-bright, #f7e7be);
  background: rgba(227, 194, 126, 0.05);
}

.theme-row {
  cursor: default;
}
.theme-seg {
  position: relative;
  margin-left: auto;
  flex: 0 0 auto;
  display: flex;
  gap: 2px;
  padding: 2px;
  border: 1px solid var(--qm-card-border, rgba(227, 194, 126, 0.18));
  border-radius: 999px;
  background: transparent;
}
.theme-thumb {
  position: absolute;
  top: 2px;
  bottom: 2px;
  left: 2px;
  width: calc(50% - 3px);
  border-radius: 999px;
  background: var(--qm-gold-deep, #c9a34d);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.18);
  transition: transform 0.35s ease;
  pointer-events: none;
}
.theme-thumb.is-right {
  transform: translateX(calc(100% + 2px));
}
.theme-opt {
  position: relative;
  z-index: 1;
  appearance: none;
  flex: 1 1 0;
  border: 0;
  margin: 0;
  padding: 0 12px;
  height: 26px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;
  color: var(--qm-text-dim, #8b8271);
  background: transparent;
  transition: color 0.35s ease;
  -webkit-tap-highlight-color: transparent;
  cursor: pointer;
}
.theme-opt.is-active {
  color: var(--qm-on-gold, #1b1204);
}
@media (prefers-reduced-motion: reduce) {
  .theme-opt,
  .theme-thumb {
    transition: none;
  }
}

.page-foot {
  margin-top: auto;
  padding-top: 24px;
  text-align: center;
}
.page-copyright,
.page-company {
  margin: 6px 0 0;
  font-size: 10.5px;
  line-height: 1.6;
  letter-spacing: 0.02em;
  color: var(--qm-text-main, #efe7d6);
  opacity: 0.3;
}

@media (min-width: 768px) {
  .settings-page {
    padding: 24px 24px 28px;
  }
}
</style>
