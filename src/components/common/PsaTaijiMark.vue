<template>
  <!-- 墨金太极徽标（纯展示 SVG）：viewBox 100×100，外圆 r46、鱼头 r23、鱼眼 r5.5，
       外围一道金辉细环；配色走 --qm-taiji-base / --qm-taiji-fish 令牌。 -->
  <svg
    class="taiji-mark"
    viewBox="0 0 100 100"
    role="img"
    :aria-label="label"
    :style="{ width: size + 'px', height: size + 'px' }"
  >
    <!-- 金辉细环：极淡的鱼色外环 -->
    <circle class="taiji-mark__halo" cx="50" cy="50" r="49" />
    <!-- 底：整圆墨底 -->
    <circle class="taiji-mark__base" cx="50" cy="50" r="46" />
    <!-- 阳鱼：右半圆 -->
    <path class="taiji-mark__fish" d="M50 4 A46 46 0 0 1 50 96 L50 4 Z" />
    <!-- 阴阳鱼头：圆心在半径中点，与底圆相切 -->
    <circle class="taiji-mark__base" cx="50" cy="27" r="23" />
    <circle class="taiji-mark__fish" cx="50" cy="73" r="23" />
    <!-- 鱼眼：与底色互换 -->
    <circle class="taiji-mark__fish" cx="50" cy="27" r="5.5" />
    <circle class="taiji-mark__base" cx="50" cy="73" r="5.5" />
    <!-- 外圆描边：保证小尺寸下轮廓清晰 -->
    <circle class="taiji-mark__ring" cx="50" cy="50" r="46" />
  </svg>
</template>

<script setup>
/**
 * 太极徽标：尺寸只由 size 决定，其余由 CSS 控制，任意尺寸比例一致。
 */
defineProps({
  /** 徽标边长（CSS px，正方形） */
  size: { type: Number, default: 64 },
  /** 无障碍名（纯装饰场景传 ''） */
  label: { type: String, default: '太极图' },
})
</script>

<style scoped>
.taiji-mark {
  display: block;
  flex-shrink: 0;
}
/* 墨底（令牌缺失时兜底同色） */
.taiji-mark__base {
  fill: var(--qm-taiji-base, #0a0e17);
}
/* 鱼：亮色主题覆盖为黑，即黑白太极 */
.taiji-mark__fish {
  fill: var(--qm-taiji-fish, var(--qm-gold, #e3c27e));
}
.taiji-mark__ring {
  fill: none;
  stroke: var(--qm-taiji-fish, var(--qm-gold, #e3c27e));
  stroke-width: 2;
}
/* 细环：只负责边界感 */
.taiji-mark__halo {
  fill: none;
  stroke: var(--qm-taiji-fish, var(--qm-gold, #e3c27e));
  stroke-width: 1;
  opacity: 0.24;
}
</style>
