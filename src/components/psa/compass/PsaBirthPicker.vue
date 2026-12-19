<template>
  <van-popup
    :show="modelValue"
    :duration="POPUP_DURATION"
    :close-on-click-overlay="false"
    :safe-area-inset-bottom="false"
    position="bottom"
    class="qm-birth-popup"
    overlay-class="qm-birth-overlay"
    @update:show="onShowChange"
  >
    <div ref="panelRef" class="dp-panel" :data-theme="theme" @click.stop @touchmove.stop>
      <!-- 标题栏：取消 / 标题 / 确定 -->
      <div class="dp-toolbar">
        <button class="dp-btn dp-btn-cancel" type="button" @click="onCancel">取消</button>
        <span class="dp-title">{{ title }}</span>
        <button class="dp-btn dp-btn-done" type="button" @click="onConfirm">确定</button>
      </div>

      <div class="dp-label-bar">
        <span>年</span><span>月</span><span>日</span><span>时</span><span>分</span>
      </div>

      <div class="dp-body">
        <div class="dp-indicator"></div>
        <div class="dp-mask-top"></div>
        <div class="dp-mask-bottom"></div>
        <div class="dp-cols">
          <div class="dp-col"><div ref="yearScrollRef" class="dp-col-scroll"></div></div>
          <div class="dp-col"><div ref="monthScrollRef" class="dp-col-scroll"></div></div>
          <div class="dp-col"><div ref="dayScrollRef" class="dp-col-scroll"></div></div>
          <div class="dp-col"><div ref="hourScrollRef" class="dp-col-scroll"></div></div>
          <div class="dp-col"><div ref="minScrollRef" class="dp-col-scroll"></div></div>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
/**
 * 生辰选择弹层：年 / 月 / 日 / 时 / 分五列滚轮，3 份副本实现无限滚动并吸附。
 * 建列 → 量尺寸 → 落位，顺序不可换；尺寸量真实 DOM，避免 vw 折算错位。
 * confirm 返回 parts / value / text。
 */
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { formatBirthText, normalizeBirth, pad2, toBirthValue } from '@/utils/qmBirth'

defineOptions({ name: 'PsaBirthPicker' })

const props = defineProps({
  /** 弹层显隐（v-model） */
  modelValue: { type: Boolean, default: false },
  /** 标题 */
  title: { type: String, default: '请选择生辰' },
  /** 配色主题：gold（默认）/ purple / cyan */
  theme: { type: String, default: 'gold' },
  /** 回填值：'YYYY-MM-DD HH:mm'，也接受 { year, month, day, hour, minute } */
  defaultValue: { type: [String, Object], default: '' },
  /** 可选年份区间（含两端） */
  minYear: { type: Number, default: 1900 },
  maxYear: { type: Number, default: 2030 },
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

/** 上滑时长（秒） */
const POPUP_DURATION = 0.35

/** 兜底尺寸（量不到真实 DOM 时用），须与 CSS 的 .dp-body / .dp-item 一致 */
const FALLBACK_VIEW_H = 240
const FALLBACK_ITEM_H = 32

const panelRef = ref(null)
const yearScrollRef = ref(null)
const monthScrollRef = ref(null)
const dayScrollRef = ref(null)
const hourScrollRef = ref(null)
const minScrollRef = ref(null)

/** 当前值（确认时以滚轮实况为准） */
let cur = normalizeBirth(props.defaultValue)
/** 测量尺寸（px），见 measure() */
let itemH = FALLBACK_ITEM_H
let viewH = FALLBACK_VIEW_H

const doc = typeof document === 'undefined' ? null : document

/* 尺寸测量：只用 getBoundingClientRect（不取整），clientHeight 会整数化而与指示带
   中线差半像素，导致部分机型停靠对不齐；量不到时保留上次可信值。 */
function measure() {
  const panel = panelRef.value
  if (!panel || typeof panel.querySelector !== 'function') return false
  const item = panel.querySelector('.dp-item')
  const body = panel.querySelector('.dp-body')
  const ih = item && typeof item.getBoundingClientRect === 'function' ? item.getBoundingClientRect().height : 0
  const vh = body && typeof body.getBoundingClientRect === 'function' ? body.getBoundingClientRect().height : 0
  if (ih > 0) itemH = ih
  if (vh > 0) viewH = vh
  return ih > 0 && vh > 0
}

/* 滚轮 */

/**
 * 填充一列
 * @param {HTMLElement} scrollEl 列滚动容器
 * @param {Array<{text:string,value:*}>} items 选项
 * @param {Function} [onChange] 停靠回调
 */
function buildCol(scrollEl, items, onChange) {
  /* 无 document 环境（SSR）直接跳过建列 */
  if (!scrollEl || !doc) return
  const itemCount = items.length
  const needRebuild = !scrollEl._built || scrollEl._itemCount !== itemCount
  scrollEl._items = items
  scrollEl._onChange = onChange || null
  scrollEl._itemCount = itemCount
  /* 已铺过同长度的列直接复用，避免上滑首帧重建 465 个节点掉帧 */
  if (!needRebuild) return

  const frag = doc.createDocumentFragment ? doc.createDocumentFragment() : doc.createElement('div')
  const build = (item) => {
    const div = doc.createElement('div')
    div.className = 'dp-item'
    div.textContent = item.text
    div.setAttribute('data-value', item.value !== undefined ? item.value : item.text)
    frag.appendChild(div)
  }

  /* 3 份副本：视觉上等效无限滚动（仅 1 项时不复制） */
  if (itemCount > 1) {
    for (let copy = 0; copy < 3; copy += 1) items.forEach(build)
  } else {
    items.forEach(build)
  }

  scrollEl.innerHTML = ''
  scrollEl.appendChild(frag)
  scrollEl._built = true
  bindScroll(scrollEl)
}

/** 把第 idx 个条目停到指示带中央 */
function scrollToIndex(scrollEl, idx, animate) {
  const maxIdx = scrollEl.children.length - 1
  const target = Math.max(0, Math.min(idx, maxIdx))
  const offsetY = viewH / 2 - itemH / 2 - target * itemH
  scrollEl.style.transition = animate !== false ? 'transform .25s cubic-bezier(.32,.72,0,1)' : 'none'
  scrollEl.style.transform = `translateY(${offsetY}px)`
  scrollEl._curIdx = target
  updatePickerActive(scrollEl)
}

/**
 * 把「值」对应条目停到指示带中央；3 副本时就近折到最近副本，避免滑过整段空档。
 * @param {HTMLElement} scrollEl 列滚动容器
 * @param {*} value 目标值
 * @param {boolean} [animate] 是否带动画（默认 false）
 */
function positionCol(scrollEl, value, animate) {
  if (!scrollEl || !scrollEl._items) return
  const count = scrollEl._itemCount || scrollEl._items.length
  let idx = scrollEl._items.findIndex((item) => item.value === value)
  if (idx < 0) idx = 0
  const mid = count > 1 ? count : 0
  const curIdx = scrollEl._curIdx
  let target = mid + idx
  if (count > 1 && typeof curIdx === 'number') {
    target = mid + idx + Math.round((curIdx - (mid + idx)) / count) * count
  }
  scrollToIndex(scrollEl, target, animate === true)
}

/** 高亮与当前值同余的所有副本条目 */
function updatePickerActive(scrollEl) {
  const rawIdx = scrollEl._curIdx || 0
  const itemCount = scrollEl._itemCount || scrollEl.children.length
  const idx = ((rawIdx % itemCount) + itemCount) % itemCount
  const children = scrollEl.children
  for (let i = 0; i < children.length; i += 1) {
    const normalized = ((i % itemCount) + itemCount) % itemCount
    if (normalized === idx) children[i].classList.add('active')
    else children[i].classList.remove('active')
  }
}

/** 绑定触摸 / 鼠标 / 滚轮手势（每列只绑一次） */
function bindScroll(scrollEl) {
  if (scrollEl._bound) return
  scrollEl._bound = true
  let startY = 0
  let baseY = 0
  let dragging = false
  let lastY = 0
  let lastTime = 0
  let velocity = 0

  function parseY() {
    const t = scrollEl.style.transform
    const m = t && t.match(/translateY\((.+?)px\)/)
    return m ? parseFloat(m[1]) : 0
  }

  function onStart(e) {
    const touch = e.touches ? e.touches[0] : e
    startY = touch.clientY
    baseY = parseY()
    lastY = touch.clientY
    lastTime = Date.now()
    velocity = 0
    dragging = true
    scrollEl.style.transition = 'none'
    /* 只在拖动期间提升为合成层：常驻 will-change 会导致上滑时逐层重栅格化（文字发虚），
       iOS 上合成后代还会脱离 overflow:hidden 裁剪 */
    if (scrollEl.classList) scrollEl.classList.add('is-dragging')
  }

  function onMove(e) {
    if (!dragging) return
    if (e.cancelable) e.preventDefault()
    const touch = e.touches ? e.touches[0] : e
    const y = baseY + (touch.clientY - startY)
    scrollEl.style.transform = `translateY(${y}px)`
    const now = Date.now()
    const dt = now - lastTime
    if (dt > 0) velocity = (touch.clientY - lastY) / dt
    lastY = touch.clientY
    lastTime = now
    const idx = Math.round((viewH / 2 - itemH / 2 - y) / itemH)
    const itemCount = scrollEl._itemCount || scrollEl.children.length
    const normalized = ((idx % itemCount) + itemCount) % itemCount
    if (((scrollEl._curIdx % itemCount) + itemCount) % itemCount !== normalized) {
      scrollEl._curIdx = idx
      updatePickerActive(scrollEl)
    }
  }

  function settle(emitChange) {
    const curY = parseY()
    const inertiaY = curY + velocity * 150
    let idx = Math.round((viewH / 2 - itemH / 2 - inertiaY) / itemH)
    const itemCount = scrollEl._itemCount || scrollEl.children.length
    if (itemCount > 1) {
      const maxIdx = scrollEl.children.length - 1
      idx = Math.max(0, Math.min(idx, maxIdx))
      const curIdx = scrollEl._curIdx || 0
      /* 目标离当前位置超过一个副本时，先无动画跳到中间副本，避免跨越整段空档 */
      if (Math.abs(idx - curIdx) > itemCount) {
        const curMod = ((curIdx % itemCount) + itemCount) % itemCount
        scrollToIndex(scrollEl, curMod + itemCount, false)
        const targetMod = ((idx % itemCount) + itemCount) % itemCount
        idx = targetMod + itemCount
      }
      scrollToIndex(scrollEl, idx, true)
    } else {
      idx = Math.max(0, Math.min(idx, scrollEl.children.length - 1))
      scrollToIndex(scrollEl, idx, true)
    }
    if (emitChange !== false && scrollEl._onChange && scrollEl._items) {
      const normalized = ((idx % itemCount) + itemCount) % itemCount
      const item = scrollEl._items[normalized]
      if (item) scrollEl._onChange(item, normalized)
    }
  }

  function onEnd() {
    if (!dragging) return
    dragging = false
    settle(true)
    /* 吸附动画结束后再撤掉合成层提示 */
    if (scrollEl._dragTimer) clearTimeout(scrollEl._dragTimer)
    scrollEl._dragTimer = setTimeout(() => {
      if (scrollEl.classList) scrollEl.classList.remove('is-dragging')
    }, 320)
  }

  /* 桌面 / 触控板滚轮：累积超过半行才走一格 */
  let wheelAccum = 0
  scrollEl._wheelTimer = null
  function onWheel(e) {
    e.preventDefault()
    if (Math.abs(e.deltaX || 0) > Math.abs(e.deltaY || 0)) return
    wheelAccum += e.deltaY || 0
    if (scrollEl._wheelTimer) clearTimeout(scrollEl._wheelTimer)
    if (Math.abs(wheelAccum) >= itemH / 2) {
      const direction = wheelAccum > 0 ? 1 : -1
      wheelAccum = 0
      const curIdx = scrollEl._curIdx || 0
      const itemCount = scrollEl._itemCount || scrollEl.children.length
      if (itemCount > 1) {
        const maxIdx = scrollEl.children.length - 1
        let targetIdx = curIdx + direction
        if (targetIdx < 0 || targetIdx > maxIdx) {
          const curMod = ((curIdx % itemCount) + itemCount) % itemCount
          scrollToIndex(scrollEl, curMod + itemCount, false)
          targetIdx = curMod + itemCount + direction
        }
        scrollToIndex(scrollEl, targetIdx, true)
        if (scrollEl._onChange && scrollEl._items) {
          const normalized = ((targetIdx % itemCount) + itemCount) % itemCount
          const item = scrollEl._items[normalized]
          if (item) scrollEl._onChange(item, normalized)
        }
      } else {
        const clamped = Math.max(0, Math.min(curIdx + direction, scrollEl.children.length - 1))
        scrollToIndex(scrollEl, clamped, true)
        if (scrollEl._onChange && scrollEl._items) {
          const item = scrollEl._items[clamped]
          if (item) scrollEl._onChange(item, clamped)
        }
      }
    }
    scrollEl._wheelTimer = setTimeout(() => {
      wheelAccum = 0
    }, 200)
  }

  function onMousedown(e) {
    e.preventDefault()
    onStart(e)
  }
  function onDocMove(e) {
    if (dragging) onMove(e)
  }
  function onDocUp() {
    if (dragging) onEnd()
  }

  scrollEl._onStart = onStart
  scrollEl._onMove = onMove
  scrollEl._onEnd = onEnd
  scrollEl._onMousedown = onMousedown
  scrollEl._onWheel = onWheel
  scrollEl._onDocMove = onDocMove
  scrollEl._onDocUp = onDocUp

  scrollEl.addEventListener('touchstart', onStart, { passive: true })
  scrollEl.addEventListener('touchmove', onMove, { passive: false })
  scrollEl.addEventListener('touchend', onEnd, { passive: true })
  scrollEl.addEventListener('touchcancel', onEnd, { passive: true })
  scrollEl.addEventListener('mousedown', onMousedown)
  scrollEl.addEventListener('wheel', onWheel, { passive: false })
  if (doc) {
    doc.addEventListener('mousemove', onDocMove)
    doc.addEventListener('mouseup', onDocUp)
  }
}

/* 五列选项（建列与定位共用同一份数据） */
function yearOptions() {
  const arr = []
  for (let y = props.minYear; y <= props.maxYear; y += 1) arr.push({ text: `${y}年`, value: y })
  return arr
}
function monthOptions() {
  const arr = []
  for (let mo = 1; mo <= 12; mo += 1) arr.push({ text: `${pad2(mo)}月`, value: mo })
  return arr
}
function dayOptions(days) {
  const arr = []
  for (let d = 1; d <= days; d += 1) arr.push({ text: `${pad2(d)}日`, value: d })
  return arr
}
function hourOptions() {
  const arr = []
  for (let hr = 0; hr <= 23; hr += 1) arr.push({ text: `${pad2(hr)}时`, value: hr })
  return arr
}
function minuteOptions() {
  const arr = []
  for (let mn = 0; mn <= 59; mn += 1) arr.push({ text: `${pad2(mn)}分`, value: mn })
  return arr
}
/** 当月天数（2 月按闰年算） */
function daysInMonth() {
  return new Date(cur.year, cur.month, 0).getDate()
}

/** 年月变化后同步「日」列：越界收到月末；天数变了才重建，避免拖动中跳一下 */
function syncDays(animate) {
  const dayScroll = dayScrollRef.value
  if (!dayScroll) return
  const days = daysInMonth()
  if (cur.day > days) cur.day = days
  if (dayScroll._itemCount !== days) {
    buildCol(dayScroll, dayOptions(days), (item) => {
      cur.day = item.value
    })
  }
  positionCol(dayScroll, cur.day, animate === true)
}

/** 铺五列（只建 DOM 不定位置；已铺过同长度的列直接复用） */
function buildAllCols() {
  if (!yearScrollRef.value || !monthScrollRef.value || !dayScrollRef.value || !hourScrollRef.value || !minScrollRef.value) {
    return false
  }
  buildCol(yearScrollRef.value, yearOptions(), (item) => {
    cur.year = item.value
    syncDays(true)
  })
  buildCol(monthScrollRef.value, monthOptions(), (item) => {
    cur.month = item.value
    syncDays(true)
  })
  buildCol(dayScrollRef.value, dayOptions(daysInMonth()), (item) => {
    cur.day = item.value
  })
  buildCol(hourScrollRef.value, hourOptions())
  buildCol(minScrollRef.value, minuteOptions())
  return true
}

/** 五列统一落位（按 cur 的五件套，无动画） */
function seatAll() {
  positionCol(yearScrollRef.value, cur.year, false)
  positionCol(monthScrollRef.value, cur.month, false)
  syncDays(false)
  positionCol(hourScrollRef.value, cur.hour, false)
  positionCol(minScrollRef.value, cur.minute, false)
}

/** 五列写完 inline 样式后只强制一次重排 */
function flushOnce() {
  const panel = panelRef.value
  if (panel) void panel.offsetHeight
}

/** 打开弹层：回填 → 建列 → 量尺寸 → 落位（顺序不可换）。 */
function openAndInit() {
  cur = normalizeBirth(props.defaultValue)
  if (buildAllCols() === false) return
  measure()
  seatAll()
  flushOnce()
}

/** 以滚轮实况读出当前五件套 */
function selectedParts() {
  const read = (el, fallback) => {
    if (!el || !el._items || el._curIdx === null || el._curIdx === undefined) return fallback
    const itemCount = el._itemCount || el._items.length
    const normalized = ((el._curIdx % itemCount) + itemCount) % itemCount
    const item = el._items[normalized]
    return item ? item.value : fallback
  }
  return {
    year: read(yearScrollRef.value, cur.year),
    month: read(monthScrollRef.value, cur.month),
    day: read(dayScrollRef.value, cur.day),
    hour: read(hourScrollRef.value, cur.hour),
    minute: read(minScrollRef.value, cur.minute),
  }
}

function closePanel() {
  emit('update:modelValue', false)
}

function onConfirm() {
  const parts = selectedParts()
  emit('confirm', {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: parts.hour,
    minute: parts.minute,
    /** 排盘接口用 '1990-01-01 11:30' */
    value: toBirthValue(parts),
    /** 展示文案：'1989-01-01 午时' */
    text: formatBirthText(parts),
  })
  closePanel()
}

function onCancel() {
  emit('cancel')
  closePanel()
}

function onShowChange(show) {
  emit('update:modelValue', show)
}

watch(
  () => props.modelValue,
  (show) => {
    if (!show) return
    nextTick(() => {
      /* 面板刚挂出可能还取不到 ref，再等一帧 */
      if (!panelRef.value || !yearScrollRef.value) {
        nextTick(openAndInit)
        return
      }
      openAndInit()
    })
  }
)

/** 视口尺寸变化（旋转屏 / 键盘）后按新尺寸重新对位，选择值不变 */
function reseat() {
  if (!props.modelValue) return
  measure()
  const refs = [yearScrollRef, monthScrollRef, dayScrollRef, hourScrollRef, minScrollRef]
  refs.forEach((r) => {
    const el = r.value
    if (el && el._curIdx !== null && el._curIdx !== undefined) scrollToIndex(el, el._curIdx, false)
  })
}

onMounted(() => {
  if (typeof window !== 'undefined') window.addEventListener('resize', reseat)
})

onBeforeUnmount(() => {
  if (typeof window !== 'undefined') window.removeEventListener('resize', reseat)
  const refs = [yearScrollRef, monthScrollRef, dayScrollRef, hourScrollRef, minScrollRef]
  refs.forEach((r) => {
    const el = r.value
    if (!el) return
    if (el._onStart) el.removeEventListener('touchstart', el._onStart)
    if (el._onMove) el.removeEventListener('touchmove', el._onMove)
    if (el._onEnd) el.removeEventListener('touchend', el._onEnd)
    if (el._onEnd) el.removeEventListener('touchcancel', el._onEnd)
    if (el._onMousedown) el.removeEventListener('mousedown', el._onMousedown)
    if (el._onWheel) el.removeEventListener('wheel', el._onWheel)
    if (el._onDocMove && doc) doc.removeEventListener('mousemove', el._onDocMove)
    if (el._onDocUp && doc) doc.removeEventListener('mouseup', el._onDocUp)
    if (el._wheelTimer) clearTimeout(el._wheelTimer)
    if (el._dragTimer) clearTimeout(el._dragTimer)
    if (el.classList) el.classList.remove('is-dragging')
    el.innerHTML = ''
    el._onStart = null
    el._onMove = null
    el._onEnd = null
    el._onMousedown = null
    el._onWheel = null
    el._onDocMove = null
    el._onDocUp = null
    el._wheelTimer = null
    el._dragTimer = null
    el._bound = false
    /* 清掉「已铺过」标记，重新挂载时重建 */
    el._built = false
    el._items = null
  })
})
</script>

<style>
/* 全局样式（非 scoped）：滚轮条目由 script 动态创建，拿不到 data-v 属性，scoped 规则会落空 */

/* 弹层外壳：Vant popup 底透明；van-popup 自身无 z-index 而 van-overlay 为 1，
   故遮罩 2100 / 面板 2101，防止面板被遮罩盖住发灰 */
.van-popup.qm-birth-popup {
  z-index: 2101;
  background: transparent;
  padding: 0;
}

/* 纯半透明遮罩（无毛玻璃）；必须带 .van-overlay. 前缀：与 Vant 默认同为单类选择器，
   多一个类名才能稳定压过，否则遮罩色与层级会被默认值顶掉 */
.van-overlay.qm-birth-overlay {
  z-index: 2100;
  background: rgba(3, 6, 12, 0.62);
}

/* 面板 */
.dp-panel {
  position: relative;
  width: 100%;
  /* 五列轨道权重（唯一来源）：年 / 分 1.5，月 / 日 / 时 1.2，合计 6.6；
     标签栏与滚轮列共用同一算式，保证两行对齐 */
  --dp-track-year: 1.5;
  --dp-track-mid: 1.2;
  --dp-track-sum: 6.6;
  background: var(--dp-bg);
  /* 面板无边框，靠底色与投影分层；底部弹层四角直角 */
  border-radius: 0;
  overflow: hidden;
  /* 投影 / 顶部高光固定，不参与动画 */
  box-shadow:
    0 8px 40px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  user-select: none;
  -webkit-user-select: none;
  padding-bottom: env(safe-area-inset-bottom, 0px);
  /* 全弹层统一思源宋体（--font-songti），子元素继承 */
  font-family: var(--font-songti, 'Noto Serif SC', 'Songti SC', 'SimSun', 'STSong', serif);
  font-weight: 400;
}

/* 主题：gold（默认） */
.dp-panel[data-theme='gold'] {
  --dp-bg: linear-gradient(180deg, #0e131d 0%, #0a0f18 45%, #06080d 100%);
  --dp-label-color: #e3c27e;
  --dp-label-border: rgba(227, 194, 126, 0.12);
  --dp-indicator-bg: rgba(227, 194, 126, 0.07);
  --dp-indicator-border: rgba(227, 194, 126, 0.25);
  --dp-item-color: rgba(239, 231, 214, 0.38);
  --dp-mask-top-grad: #0e131d;
  --dp-mask-bottom-grad: #06080d;
}

/* 亮色主题：近白面板与中性灰阶覆盖 --dp-* 令牌 */
html[data-theme='light'] .dp-panel[data-theme='gold'] {
  --dp-bg: linear-gradient(180deg, #fbfbfc 0%, #f7f7f9 45%, #ececef 100%);
  --dp-label-color: #343437;
  --dp-label-border: rgba(44, 44, 48, 0.09);
  --dp-indicator-bg: rgba(44, 44, 48, 0.05);
  --dp-indicator-border: rgba(44, 44, 48, 0.15);
  --dp-item-color: rgba(26, 26, 26, 0.4);
  --dp-mask-top-grad: #fbfbfc;
  --dp-mask-bottom-grad: #ececef;
}
html[data-theme='light'] .van-overlay.qm-birth-overlay {
  background: rgba(44, 44, 48, 0.28);
}
/* 亮色：选中项 / 标题栏按钮统一中性黑阶（柔和黑，不用纯黑） */
html[data-theme='light'] .dp-item.active {
  color: #2c2c2e;
}
html[data-theme='light'] .dp-btn-cancel {
  background: rgba(44, 44, 48, 0.05);
  border-color: rgba(44, 44, 48, 0.14);
  color: rgba(60, 60, 67, 0.85);
}
html[data-theme='light'] .dp-btn-cancel:active {
  border-color: rgba(44, 44, 48, 0.26);
  color: #4a4a4f;
  background: rgba(44, 44, 48, 0.08);
}
html[data-theme='light'] .dp-btn-done {
  background: linear-gradient(135deg, rgba(44, 44, 48, 0.07), rgba(44, 44, 48, 0.05));
  border-color: rgba(44, 44, 48, 0.26);
  color: #343437;
  box-shadow: 0 0 12px rgba(44, 44, 48, 0.05);
}
html[data-theme='light'] .dp-btn-done:active {
  background: linear-gradient(135deg, rgba(44, 44, 48, 0.12), rgba(44, 44, 48, 0.07));
  border-color: rgba(44, 44, 48, 0.42);
  box-shadow: 0 0 20px rgba(44, 44, 48, 0.09);
}

/* 主题：purple / cyan */
.dp-panel[data-theme='purple'] {
  --dp-bg: linear-gradient(165deg, #02030a 0%, #060812 40%, #0a0c18 75%, #02030a 100%);
  --dp-label-color: #c4b5fd;
  --dp-label-border: rgba(167, 139, 250, 0.12);
  --dp-indicator-bg: rgba(139, 92, 246, 0.07);
  --dp-indicator-border: rgba(167, 139, 250, 0.2);
  --dp-item-color: rgba(196, 181, 253, 0.38);
  --dp-mask-top-grad: #060812;
  --dp-mask-bottom-grad: #02030a;
}

.dp-panel[data-theme='cyan'] {
  --dp-bg: linear-gradient(168deg, rgba(2, 3, 10, 0.97) 0%, rgba(6, 8, 18, 0.98) 50%, rgba(10, 12, 24, 0.97) 100%);
  --dp-label-color: #5eead4;
  --dp-label-border: rgba(94, 234, 212, 0.1);
  --dp-indicator-bg: rgba(94, 234, 212, 0.06);
  --dp-indicator-border: rgba(94, 234, 212, 0.2);
  --dp-item-color: rgba(165, 243, 252, 0.38);
  --dp-mask-top-grad: #02030a;
  --dp-mask-bottom-grad: #060812;
}

/* 标题栏三栏：左右按钮等宽，标题 flex:1 落中轴 */
.dp-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  position: relative;
  z-index: 10;
}

.dp-title {
  flex: 1 1 auto;
  min-width: 0;
  text-align: center;
  font-size: 0.95rem;
  /* 只用实际载入的 400 / 700 两个字重（900 会触发伪粗体，CJK 笔画发糊） */
  font-weight: 700;
  letter-spacing: 0.12em;
  white-space: nowrap;
  background: linear-gradient(135deg, #fbbf24, #f59e0b, #d97706);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dp-label-bar {
  display: flex;
  height: 24px;
  align-items: center;
  border-bottom: 1px solid var(--dp-label-border);
}

/* 标签栏与滚轮列共用 .dp-col 的 flex 规则 */
.dp-label-bar > span {
  text-align: center;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--dp-label-color);
  /* letter-spacing 会让单字整体左偏 0.05em，用 text-indent 补回，字才落在本列中轴 */
  letter-spacing: 0.1em;
  text-indent: 0.05em;
}

.dp-body {
  position: relative;
  /* 内容层 z-index 1（工具栏 10 在其上） */
  z-index: 1;
  /* 240px = 32px 行高的 7.5 倍；postcss 折算为 vw 后非 375 视口是分数，必须量真实值 */
  height: 240px;
  overflow: hidden;
}

/* 指示带：高度必须与 .dp-item 等高才对得上中线；四边完整边框，
   避免只留上下边时呈「开口」状 */
.dp-indicator {
  position: absolute;
  left: 8px;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  height: 32px;
  border: 1px solid var(--dp-indicator-border, rgba(227, 194, 126, 0.2));
  background: var(--dp-indicator-bg);
  border-radius: 5px;
  pointer-events: none;
  z-index: 1;
}

.dp-mask-top,
.dp-mask-bottom {
  position: absolute;
  left: 0;
  right: 0;
  /* 随 .dp-body 等比收窄 */
  height: 56px;
  pointer-events: none;
  z-index: 2;
}

.dp-mask-top {
  top: 0;
  background: linear-gradient(to bottom, var(--dp-mask-top-grad, #060a14), transparent);
}

.dp-mask-bottom {
  bottom: 0;
  background: linear-gradient(to top, var(--dp-mask-bottom-grad, #060a14), transparent);
}

.dp-cols {
  display: flex;
  height: 100%;
  position: relative;
  z-index: 0;
}

/* 列宽：标签栏与滚轮列共用此定义（唯一来源）。flex 用百分比基准而非小数简写
   （部分老 WebKit 会整条丢弃小数简写）；min-width: 0 防止长内容挤走邻列 */
.dp-col,
.dp-label-bar > span {
  flex: 0 0 calc(100% * var(--dp-track-mid) / var(--dp-track-sum));
  min-width: 0;
}

.dp-col {
  height: 100%;
  overflow: hidden;
  position: relative;
}

/* 首末两列（年 / 分）各放宽到 1.5 份 */
.dp-col:first-child,
.dp-col:last-child,
.dp-label-bar > span:first-child,
.dp-label-bar > span:last-child {
  flex-basis: calc(100% * var(--dp-track-year) / var(--dp-track-sum));
}

.dp-col-scroll {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  transition: transform 0.25s cubic-bezier(0.32, 0.72, 0, 1);
}

/* 合成层只在拖动 / 吸附期间存在（JS 加 .is-dragging），常驻 will-change 会导致
   上滑时文字发虚，iOS 上还会脱离 overflow:hidden 裁剪 */
.dp-col-scroll.is-dragging {
  will-change: transform;
}

.dp-item {
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.78rem;
  font-weight: 400;
  color: var(--dp-item-color, rgba(239, 231, 214, 0.38));
  transition: color 0.2s, transform 0.2s, font-weight 0.2s, text-shadow 0.2s;
  white-space: nowrap;
  text-align: center;
  padding: 0 2px;
  /* 等宽数字：避免 '01月' 与 '11月' 宽度不一，滚动时选中项左右晃 */
  font-variant-numeric: tabular-nums;
}

.dp-item.active {
  color: #fff;
  font-weight: 700;
  font-size: 0.8rem;
}

/* 按钮并进标题栏两侧，左右等宽（min-width 同值）使标题落中轴 */
.dp-btn {
  flex: 0 0 auto;
  min-width: 58px;
  height: 30px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;
  border-radius: 2px;
  /* 按钮不继承字体，需显式声明 */
  font-family: inherit;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  cursor: pointer;
  transition: all 0.3s;
  border: 1px solid transparent;
}

.dp-btn-cancel {
  font-weight: 400;
  background: rgba(15, 23, 42, 0.5);
  border-color: rgba(251, 191, 36, 0.35);
  color: rgba(148, 163, 184, 0.75);
}

.dp-btn-cancel:active {
  border-color: rgba(251, 191, 36, 0.6);
  color: #cbd5e1;
  background: rgba(15, 23, 42, 0.7);
}

.dp-btn-done {
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.25), rgba(251, 191, 36, 0.12));
  border-color: rgba(251, 191, 36, 0.5);
  color: #fde68a;
  box-shadow: 0 0 12px rgba(251, 191, 36, 0.1);
}

.dp-btn-done:active {
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.4), rgba(251, 191, 36, 0.2));
  border-color: rgba(251, 191, 36, 0.75);
  box-shadow: 0 0 20px rgba(251, 191, 36, 0.2);
}

/* 减弱动效：滚轮不再缓动 */
@media (prefers-reduced-motion: reduce) {
  .dp-col-scroll,
  .dp-item {
    transition: none;
  }
}
</style>
