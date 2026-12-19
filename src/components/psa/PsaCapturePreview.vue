<template>
  <!-- 截屏预览弹层（Teleport 到 body）：全屏遮罩 + 可滚动大图 + 底部操作行。
       保存走 utils/capturePage.js，iOS 下长按图片走系统菜单。 -->
  <Teleport to="body">
    <Transition name="pcap-fade">
      <div v-if="show" class="pcap-layer" @touchmove.self.prevent @wheel.self.prevent @click="emit('close')">
        <div class="pcap-panel" role="dialog" aria-label="截屏预览" @click.stop>
          <div class="pcap-head">
            <span class="pcap-title">截屏预览</span>
            <span class="pcap-note">{{ isIOS ? '长按图片 → 存储到图像' : '长按图片可保存到手机相册' }}</span>
          </div>
          <div class="pcap-canvas">
            <!-- iOS 下长按图片走系统「存储到图像」才是写入相册的原生通路 -->
            <img v-if="dataUrl" class="pcap-image" :src="dataUrl" alt="命盘截屏" />
          </div>
          <div class="pcap-actions">
            <button type="button" class="pcap-btn pcap-btn--ghost" @click="emit('close')">关闭</button>
            <button type="button" class="pcap-btn pcap-btn--gold" :disabled="saving" @click="onSave">
              {{ saving ? '处理中…' : (isIOS ? '查看保存方法' : '保存到相册') }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
/**
 * 截屏预览弹层：展示整页截屏，保存优先 Web Share，a[download] 兜底，iOS 用长按指引。
 */
import { ref } from 'vue'
import { showToast } from '@/utils/toast.js'
import { saveImage } from '@/utils/capturePage.js'

const props = defineProps({
  show: { type: Boolean, default: false },
  /** 截屏结果 PNG dataURL（空串时不渲染 img） */
  dataUrl: { type: String, default: '' },
  /** 保存用文件名（带 .png） */
  filename: { type: String, default: '元局紫微命盘.png' },
})

const emit = defineEmits(['close'])

const saving = ref(false)
/* iOS（含微信内置浏览器）：download 与 Web Share 都写不进相册 */
const isIOS = typeof navigator !== 'undefined' && /iPad|iPhone|iPod/i.test(navigator.userAgent)

async function onSave() {
  if (saving.value || !props.dataUrl) return
  if (isIOS) {
    showToast('请长按下方图片，选择「存储到图像」保存到相册')
    return
  }
  saving.value = true
  try {
    const via = await saveImage(props.dataUrl, props.filename)
    showToast(via === 'shared' ? '已调起系统保存' : '已开始下载')
  } catch (e) {
    /* 系统面板点取消也会走 catch，不当失败提示 */
    if (e && e.name !== 'AbortError') showToast('保存未完成，可长按图片保存')
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
/* 遮罩层：全屏墨色半透明 + 轻模糊，点空白关 */
.pcap-layer {
  position: fixed;
  inset: 0;
  z-index: 9000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
  background: rgba(4, 6, 10, 0.82);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

/* 面板：圆角 15px、金发丝边 */
.pcap-panel {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 420px;
  max-height: 86vh;
  border-radius: 15px;
  background: var(--qm-panel-bg, #101623);
  border: 1px solid var(--qm-line-mid, rgba(227, 194, 126, 0.28));
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5);
  overflow: hidden;
}

.pcap-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  padding: 13px 14px 10px;
  border-bottom: 1px solid var(--qm-line-neutral, rgba(227, 194, 126, 0.14));
}
.pcap-title {
  font-family: var(--font-t, inherit);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--qm-gold, #e3c27e);
}
.pcap-note {
  font-size: 10.5px;
  letter-spacing: 0.04em;
  color: var(--qm-warm-gray, #9c9078);
}

/* 画布区：大图可滚动查看全貌 */
.pcap-canvas {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding: 12px;
  background: rgba(6, 8, 13, 0.5);
}
.pcap-canvas .pcap-image {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 5px;
  border: 1px solid var(--qm-line-neutral, rgba(227, 194, 126, 0.14));
  /* 放开系统长按菜单（存储到图像） */
  -webkit-touch-callout: default;
  -webkit-user-select: auto;
  user-select: auto;
  pointer-events: auto;
}

/* 操作行：金实底主按钮 + 描边幽灵按钮 */
.pcap-actions {
  display: flex;
  gap: 10px;
  padding: 12px 14px calc(12px + env(safe-area-inset-bottom));
  border-top: 1px solid var(--qm-line-neutral, rgba(227, 194, 126, 0.14));
}
.pcap-btn {
  flex: 1;
  height: 40px;
  border-radius: 5px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.12em;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.pcap-btn:active {
  transform: scale(0.97);
}
.pcap-btn--ghost {
  background: transparent;
  border: 1px solid var(--qm-line-mid, rgba(227, 194, 126, 0.28));
  color: var(--qm-gold, #e3c27e);
}
.pcap-btn--gold {
  border: none;
  background: linear-gradient(135deg, #f0cf95 0%, #d9b36a 55%, #c9a34d 100%);
  color: #241708;
}
.pcap-btn--gold:disabled {
  opacity: 0.55;
}

/* 进出场：整层淡入淡出 + 面板轻缩放 */
.pcap-fade-enter-active,
.pcap-fade-leave-active {
  transition: opacity 0.26s ease;
}
.pcap-fade-enter-active .pcap-panel,
.pcap-fade-leave-active .pcap-panel {
  transition: transform 0.26s cubic-bezier(0.33, 0, 0.2, 1);
}
.pcap-fade-enter-from,
.pcap-fade-leave-to {
  opacity: 0;
}
.pcap-fade-enter-from .pcap-panel,
.pcap-fade-leave-to .pcap-panel {
  transform: scale(0.94);
}
</style>
