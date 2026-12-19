<template>
  <van-nav-bar
    class="app-nav"
    :title="title"
    :left-arrow="showBack"
    fixed
    safe-area-inset-top
    @click-left="handleBack"
  >
    <template #right>
      <slot name="right">
        <!-- 默认右侧件：分享按钮（share 开关控制）；页面自备 #right 时自动退场 -->
        <button v-if="share" class="app-nav-share" type="button" aria-label="分享" @click="handleShare">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="18" cy="5.5" r="2.6" />
            <circle cx="6" cy="12" r="2.6" />
            <circle cx="18" cy="18.5" r="2.6" />
            <line x1="8.3" y1="10.8" x2="15.7" y2="6.7" />
            <line x1="8.3" y1="13.2" x2="15.7" y2="17.3" />
          </svg>
        </button>
      </slot>
    </template>
  </van-nav-bar>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  backRoute: {
    type: [String, Function],
    default: null,
  },
  /** 是否显示左侧返回按钮（Tab 级页面传 false） */
  showBack: {
    type: Boolean,
    default: true,
  },
  /** 是否显示右侧分享按钮（点按 emit('share')） */
  share: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['back', 'share'])
const router = useRouter()

function handleShare() {
  emit('share')
}

function handleBack() {
  if (!props.showBack) return
  emit('back')
  if (typeof props.backRoute === 'function') {
    window.__navBack = true
    window.__skipScrollNext = true
    props.backRoute()
  } else if (props.backRoute) {
    window.__navBack = true
    window.__skipScrollNext = true
    router.push(props.backRoute)
  } else if (window.history.length > 1) {
    window.__navBack = true
    window.__skipScrollNext = true
    router.back()
  } else {
    router.push('/')
  }
}
</script>

<style scoped>
/* 通用二级页导航栏：半透明墨底 + 毛玻璃 + 鎏金标题与箭头。
   Vant 4 读 --van-nav-bar-background（旧名 -color 无效），显式 background 兜底防露白。 */
.app-nav {
  /* 底色走 --qm-nav-bg（global.scss 单一来源），亮色主题自动覆盖 */
  --van-nav-bar-background: var(--qm-nav-bg, rgba(14, 19, 29, 0.72));
  --van-nav-bar-title-text-color: var(--qm-gold, #e3c27e);
  --van-nav-bar-icon-color: var(--qm-gold, #e3c27e);
  --van-nav-bar-title-font-size: 17px;

  /* 显式底色兜底（令牌失效时仍生效） */
  background: var(--qm-nav-bg, rgba(14, 19, 29, 0.72));
  backdrop-filter: blur(12px) saturate(140%);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
  /* 底部鎏金发丝线：inside 阴影，不占高度 */
  box-shadow: inset 0 -1px 0 var(--qm-cell-border, rgba(227, 194, 126, 0.13));
  /* 抬到 20：高于页面正文层（1），低于弹窗浮层 */
  z-index: 20;
}

:deep(.van-nav-bar__title) {
  font-weight: 700;
  letter-spacing: 0.12em;
}

/* 返回按钮：加大点击热区（≥40px）并给出按压反馈 */
:deep(.van-nav-bar__left) {
  padding: 0 10px;
}

:deep(.van-nav-bar__left .van-icon) {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  font-size: 20px;
  border-radius: 2px;
  transition: background 0.2s ease, color 0.2s ease;
}

:deep(.van-nav-bar__left:active .van-icon) {
  background: var(--qm-cell-bg, rgba(227, 194, 126, 0.07));
  color: var(--qm-gold-bright, #f7e7be);
}

/* 分享按钮：34px 热区，与返回箭头同族 */
.app-nav-share {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--qm-gold, #e3c27e);
  border-radius: 2px;
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}
.app-nav-share svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.app-nav-share:active {
  background: var(--qm-cell-bg, rgba(227, 194, 126, 0.07));
  color: var(--qm-gold-bright, #f7e7be);
}
</style>
