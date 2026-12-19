<template>
  <!-- 「鎏金罗盘」加载动效：静态盘 → 顺时针鎏金彗尾弧 → 逆时针灰蓝内弧 → 中心三爻呼吸 → 长等待金辉。
       动效全部走 transform / opacity，零 JS 逐帧、零定时器。 -->
  <span class="qm-loader" :style="{ '--qm-size': size + 'px' }" aria-hidden="true">
    <!-- ① 静态发丝外环（不参与动画） -->
    <svg class="qm-loader__disc" viewBox="0 0 48 48" focusable="false">
      <circle class="qm-loader__ring" cx="24" cy="24" :r="R_RING" />
    </svg>

    <!-- ② 主弧：鎏金彗尾，顺时针匀速 -->
    <svg class="qm-loader__sweep" viewBox="0 0 48 48" focusable="false">
      <defs>
        <linearGradient :id="gradId" x1="1" y1="0.5" x2="0.34" y2="0.98">
          <stop class="qm-loader__stop-tail" offset="0" />
          <stop class="qm-loader__stop-mid" offset="0.55" />
          <stop class="qm-loader__stop-head" offset="1" />
        </linearGradient>
      </defs>
      <circle
        class="qm-loader__arc-glow"
        cx="24"
        cy="24"
        :r="R_SWEEP"
        :stroke-dasharray="SWEEP_DASH"
      />
      <circle
        class="qm-loader__arc"
        cx="24"
        cy="24"
        :r="R_SWEEP"
        :stroke-dasharray="SWEEP_DASH"
        :stroke="`url(#${gradId})`"
      />
    </svg>

    <!-- ③ 副弧：灰蓝细弧，逆时针 -->
    <svg class="qm-loader__sweep-b" viewBox="0 0 48 48" focusable="false">
      <circle class="qm-loader__arc-b" cx="24" cy="24" :r="R_INNER" :stroke-dasharray="INNER_DASH" />
    </svg>

    <!-- ④ 中心三爻：错峰亮起（减弱动效下唯一保留的反馈） -->
    <span class="qm-loader__yao"><i></i><i></i><i></i></span>

    <!-- ⑤ 长等待金辉：延时 3s 起，快请求不出现 -->
    <span class="qm-loader__halo"></span>
  </span>
</template>

<script>
/* 模块级序号：同页多实例时渐变 id 必须唯一，放进 <script setup> 会每实例重置 */
let loaderSeq = 0
</script>

<script setup>
/**
 * PsaLoader：通用加载动效，尺寸由 --qm-size 单一驱动 ⇒ 任意尺寸下比例与线宽自动等比。
 * 颜色走 global.scss 令牌，组件内不写死色值。
 */
defineProps({
  /** 正方形边长（px），默认 46 */
  size: { type: Number, default: 46 },
})

/* 几何：viewBox 48×48，中心 (24,24) */
const R_RING = 22.6 /* 静态外环 */
const R_SWEEP = 17.4 /* 主弧（彗尾） */
const R_INNER = 11.6 /* 副弧 */

/**
 * 弧长 → stroke-dasharray；按半径计算，兼容对 pathLength 支持不全的旧 WebKit。
 * @param {number} radius 半径
 * @param {number} deg 圆心角
 * @returns {string} dasharray 值
 */
function arcDash(radius, deg) {
  const circ = 2 * Math.PI * radius
  const len = (circ * deg) / 360
  return `${len.toFixed(2)} ${(circ - len).toFixed(2)}`
}
const SWEEP_DEG = 108 /* 主弧圆心角 */
const INNER_DEG = 64 /* 副弧圆心角 */
const SWEEP_DASH = arcDash(R_SWEEP, SWEEP_DEG)
const INNER_DASH = arcDash(R_INNER, INNER_DEG)

/** 渐变 id：每实例唯一 */
const gradId = `qmLoaderGrad${(loaderSeq += 1)}`
</script>

<style scoped>
.qm-loader {
  /* 尺寸单一来源：宽高 / 三爻比例 / 线宽都由它推导 */
  --qm-size: 46px;
  position: relative;
  display: inline-block;
  flex: none;
  width: var(--qm-size);
  height: var(--qm-size);
  vertical-align: middle;
}
/* 三层 SVG 与两层 span 都叠在同一个方块里（inset 0） */
.qm-loader > svg {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
}

/* ① 静态发丝外环（零动画） */
.qm-loader__ring {
  fill: none;
  stroke: var(--qm-line-faint, rgba(227, 194, 126, 0.22));
  stroke-width: 1;
  opacity: 0.85;
}

/* ② 主弧：旋转是唯一「进行中」主信号；will-change 提到独立合成层，只做 GPU 变换 */
.qm-loader__sweep {
  transform-origin: 50% 50%;
  will-change: transform;
  animation: qm-loader-spin 1.5s linear infinite;
}
.qm-loader__arc {
  fill: none;
  stroke-width: 2.6;
  stroke-linecap: round;
}
/* 辉光用同几何宽描边替代 filter: drop-shadow，避免滤镜每帧重栅格化 */
.qm-loader__arc-glow {
  fill: none;
  stroke: var(--qm-gold, #e3c27e);
  stroke-width: 6.5;
  stroke-linecap: round;
  opacity: 0.1;
}
.qm-loader__stop-tail {
  stop-color: var(--qm-gold-deep, #c9a34d);
  stop-opacity: 0;
}
.qm-loader__stop-mid {
  stop-color: var(--qm-gold, #e3c27e);
  stop-opacity: 1;
}
.qm-loader__stop-head {
  stop-color: var(--qm-gold-bright, #f7e7be);
  stop-opacity: 1;
}

/* ③ 副弧：逆时针，与主弧节奏错开 */
.qm-loader__sweep-b {
  transform-origin: 50% 50%;
  will-change: transform;
  animation: qm-loader-spin-rev 2.6s linear infinite;
}
.qm-loader__arc-b {
  fill: none;
  stroke: var(--qm-mist-blue, #c4d0df);
  stroke-width: 1.4;
  stroke-linecap: round;
  opacity: 0.34;
}

/* ④ 三爻比例由 --qm-size 推导 */
.qm-loader__yao {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: calc(var(--qm-size) * 0.065);
}
.qm-loader__yao i {
  display: block;
  width: calc(var(--qm-size) * 0.208);
  height: calc(var(--qm-size) * 0.034);
  border-radius: 1px;
  background: var(--qm-gold, #e3c27e);
  animation: qm-loader-yao 1.6s ease-in-out infinite;
}
.qm-loader__yao i:nth-child(2) {
  animation-delay: 0.18s;
}
.qm-loader__yao i:nth-child(3) {
  animation-delay: 0.36s;
}

/* ⑤ 长等待金辉：延时 3s */
.qm-loader__halo {
  position: absolute;
  inset: -2%;
  border-radius: 50%;
  border: 1px solid var(--qm-gold, #e3c27e);
  opacity: 0;
  animation: qm-loader-halo 2.6s ease-in-out 3s infinite;
}

/* 关键帧：只允许 transform / opacity */
@keyframes qm-loader-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes qm-loader-spin-rev {
  to {
    transform: rotate(-360deg);
  }
}
@keyframes qm-loader-yao {
  0%,
  100% {
    opacity: 0.26;
  }
  45% {
    opacity: 1;
  }
}
@keyframes qm-loader-yao-calm {
  0%,
  100% {
    opacity: 0.45;
  }
  50% {
    opacity: 0.85;
  }
}
@keyframes qm-loader-halo {
  0%,
  100% {
    opacity: 0;
    transform: scale(0.94);
  }
  45% {
    opacity: 0.38;
    transform: scale(1.02);
  }
}

/* 减弱动效：停掉旋转 / 位移，只保留三爻低幅呼吸 */
@media (prefers-reduced-motion: reduce) {
  .qm-loader__sweep,
  .qm-loader__sweep-b,
  .qm-loader__halo {
    animation: none;
  }
  .qm-loader__yao i {
    animation-name: qm-loader-yao-calm;
    animation-duration: 2.6s;
  }
}
</style>
