<template>
  <van-popup
    :show="modelValue"
    :duration="0.35"
    :close-on-click-overlay="false"
    :safe-area-inset-bottom="false"
    position="bottom"
    class="qm-birth-popup"
    overlay-class="qm-birth-overlay"
    @update:show="onShowChange"
  >
    <div ref="panelRef" class="dp-panel city-panel" data-theme="gold" @click.stop @touchmove.stop>
      <div class="dp-toolbar">
        <button class="dp-btn dp-btn-cancel" type="button" @click="onCancel">取消</button>
        <span class="dp-title">{{ title }}</span>
        <button class="dp-btn dp-btn-done" type="button" @click="onConfirm">确定</button>
      </div>
      <div class="dp-label-bar"><span>省份</span><span>城市</span></div>
      <div ref="bodyRef" class="dp-body">
        <div class="dp-indicator"></div>
        <div class="dp-mask-top"></div>
        <div class="dp-mask-bottom"></div>
        <div class="dp-cols">
          <div class="dp-col">
            <div ref="provScrollRef" class="dp-col-scroll"></div>
          </div>
          <div class="dp-col">
            <div ref="cityScrollRef" class="dp-col-scroll"></div>
          </div>
        </div>
      </div>
    </div>
  </van-popup>
</template>

<script setup>
/**
 * 出生地选择器：省份 / 城市双滚轮，城市与经纬度取自 constants/cityData.js。
 * 确认后 emit('confirm', { province, city, longitude })。
 */
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import { PROVINCE_CITY_MAP, PROVINCE_LIST, getCityLongitude } from '@/constants/cityData.js'

const props = defineProps({
  /** 弹层显隐（v-model） */
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '选择出生地' },
  /** 回填值：{ province, city } */
  defaultValue: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue', 'confirm', 'cancel'])

const provinceList = PROVINCE_LIST

const panelRef = ref(null)
const bodyRef = ref(null)
const provScrollRef = ref(null)
const cityScrollRef = ref(null)

let provCol = null
let cityCol = null
let currentProvince = provinceList[0]
let currentCity = (PROVINCE_CITY_MAP[currentProvince] || [])[0] || ''

/* 兜底尺寸（量不到真实 DOM 时用），须与 CSS 的 .dp-body / .dp-item 一致 */
const FALLBACK_VIEW_H = 240
const FALLBACK_ITEM_H = 32
let itemH = FALLBACK_ITEM_H
let viewH = FALLBACK_VIEW_H

/* 尺寸测量：只用 getBoundingClientRect 的精确值 */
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

function getItemHeight() {
  return itemH
}

function getViewHeight() {
  return viewH
}

function createPickerCol(sel, items, defIdx) {
  sel.innerHTML = ''
  const itemCount = items.length
  if (itemCount <= 1) {
    items.forEach(it => {
      const d = document.createElement('div')
      d.className = 'dp-item'
      d.textContent = it.text
      d.setAttribute('data-value', it.value !== undefined ? it.value : it.text)
      sel.appendChild(d)
    })
    sel._items = items
    sel._itemCount = itemCount
    scrollToIndex(sel, defIdx !== undefined && defIdx !== null ? defIdx : 0, false)
    bindScroll(sel)
    return sel
  }
  // 三副本循环滚动
  for (let copy = 0; copy < 3; copy++) {
    items.forEach(it => {
      const d = document.createElement('div')
      d.className = 'dp-item'
      d.textContent = it.text
      d.setAttribute('data-value', it.value !== undefined ? it.value : it.text)
      sel.appendChild(d)
    })
  }
  sel._items = items
  sel._itemCount = itemCount
  const idx = defIdx !== undefined && defIdx !== null ? defIdx : 0
  scrollToIndex(sel, idx + itemCount, false)
  bindScroll(sel)
  return sel
}

function scrollToIndex(sel, idx, ani) {
  const h = getItemHeight()
  const vh = getViewHeight()
  const mx = sel.children.length - 1
  idx = Math.max(0, Math.min(idx, mx))
  const off = vh / 2 - h / 2 - idx * h
  sel.style.transition = ani !== false ? 'transform .25s cubic-bezier(.32,.72,0,1)' : 'none'
  sel.style.transform = `translateY(${off}px)`
  if (ani === false) {
    sel.offsetHeight // 强制重排，避免后续动画从旧位置开始
  }
  sel._curIdx = idx
  updateActive(sel)
}

/** 把「值」对应条目停到指示带中央（3 副本时就近折到最近副本） */
function positionCol(sel, value, animate) {
  if (!sel || !sel._items) return
  const count = sel._itemCount || sel._items.length
  let idx = sel._items.findIndex((item) => item.value === value)
  if (idx < 0) idx = 0
  const mid = count > 1 ? count : 0
  const curIdx = sel._curIdx
  let target = mid + idx
  if (count > 1 && typeof curIdx === 'number') {
    target = mid + idx + Math.round((curIdx - (mid + idx)) / count) * count
  }
  scrollToIndex(sel, target, animate === true)
}

function updateActive(sel) {
  const rawIdx = sel._curIdx || 0
  const itemCount = sel._itemCount || sel.children.length
  const idx = ((rawIdx % itemCount) + itemCount) % itemCount
  for (let i = 0; i < sel.children.length; i++) {
    const normalized = ((i % itemCount) + itemCount) % itemCount
    sel.children[i].classList.toggle('active', normalized === idx)
  }
}

function bindScroll(sel) {
  if (sel._bound) return
  sel._bound = true
  let startY = 0, baseY = 0, dragging = false, lastY = 0, lastTime = 0, velocity = 0

  function onStart(e) {
    const t = e.touches ? e.touches[0] : e
    startY = t.clientY
    baseY = parseY()
    lastY = t.clientY
    lastTime = Date.now()
    velocity = 0
    dragging = true
    sel.style.transition = 'none'
  }

  function onMove(e) {
    if (!dragging) return
    e.preventDefault()
    const t = e.touches ? e.touches[0] : e
    const dy = t.clientY - startY
    const h = getItemHeight()
    const vh = getViewHeight()
    const y = baseY + dy
    sel.style.transform = `translateY(${y}px)`
    const now = Date.now()
    const dt = now - lastTime
    if (dt > 0) velocity = (t.clientY - lastY) / dt
    lastY = t.clientY
    lastTime = now
    const idx = Math.round((vh / 2 - h / 2 - y) / h)
    const itemCount = sel._itemCount || sel.children.length
    const normalized = ((idx % itemCount) + itemCount) % itemCount
    if (((sel._curIdx % itemCount) + itemCount) % itemCount !== normalized) {
      sel._curIdx = idx
      updateActive(sel)
    }
  }

  function onEnd() {
    if (!dragging) return
    dragging = false
    const h = getItemHeight()
    const vh = getViewHeight()
    const curY = parseY()
    const inertiaY = curY + velocity * 150
    let idx = Math.round((vh / 2 - h / 2 - inertiaY) / h)
    const itemCount = sel._itemCount || sel.children.length
    if (itemCount > 1) {
      const maxIdx = sel.children.length - 1
      idx = Math.max(0, Math.min(idx, maxIdx))
      const curIdx = sel._curIdx || 0
      if (Math.abs(idx - curIdx) > itemCount) {
        const curMod = ((curIdx % itemCount) + itemCount) % itemCount
        scrollToIndex(sel, curMod + itemCount, false)
        const targetMod = ((idx % itemCount) + itemCount) % itemCount
        idx = targetMod + itemCount
      }
      scrollToIndex(sel, idx, true)
    } else {
      idx = Math.max(0, Math.min(idx, sel.children.length - 1))
      scrollToIndex(sel, idx, true)
    }
    if (sel._onChange && sel._items) {
      const normalized = ((idx % itemCount) + itemCount) % itemCount
      const item = sel._items[normalized]
      if (item) sel._onChange(item, normalized)
    }
  }

  // 桌面端滚轮支持
  let wheelAccum = 0
  sel._wheelTimer = null
  function onWheel(e) {
    e.preventDefault()
    if (Math.abs(e.deltaX || 0) > Math.abs(e.deltaY || 0)) return
    const h = getItemHeight()
    wheelAccum += e.deltaY || 0
    if (sel._wheelTimer) clearTimeout(sel._wheelTimer)
    if (Math.abs(wheelAccum) >= h / 2) {
      const direction = wheelAccum > 0 ? 1 : -1
      wheelAccum = 0
      const curIdx = sel._curIdx || 0
      const itemCount = sel._itemCount || sel.children.length
      if (itemCount > 1) {
        const maxIdx = sel.children.length - 1
        let targetIdx = curIdx + direction
        if (targetIdx < 0 || targetIdx > maxIdx) {
          const curMod = ((curIdx % itemCount) + itemCount) % itemCount
          scrollToIndex(sel, curMod + itemCount, false)
          targetIdx = curMod + itemCount + direction
        }
        scrollToIndex(sel, targetIdx, true)
        if (sel._onChange && sel._items) {
          const normalized = ((targetIdx % itemCount) + itemCount) % itemCount
          const item = sel._items[normalized]
          if (item) sel._onChange(item, normalized)
        }
      } else {
        const clampedIdx = Math.max(0, Math.min(curIdx + direction, sel.children.length - 1))
        scrollToIndex(sel, clampedIdx, true)
        if (sel._onChange && sel._items) {
          const item = sel._items[clampedIdx]
          if (item) sel._onChange(item, clampedIdx)
        }
      }
    }
    sel._wheelTimer = setTimeout(function () { wheelAccum = 0 }, 200)
  }

  function parseY() {
    const t = sel.style.transform
    const m = t && t.match(/translateY\((.+?)px\)/)
    return m ? parseFloat(m[1]) : 0
  }

  sel._onStart = onStart
  sel._onMove = onMove
  sel._onEnd = onEnd
  sel._onMousedown = e => {
    e.preventDefault()
    onStart(e)
  }

  sel.addEventListener('touchstart', onStart, { passive: true })
  sel.addEventListener('touchmove', onMove, { passive: false })
  sel.addEventListener('touchend', onEnd, { passive: true })
  sel.addEventListener('touchcancel', onEnd, { passive: true })
  sel.addEventListener('mousedown', sel._onMousedown)
  sel.addEventListener('wheel', onWheel, { passive: false })
  sel._onWheel = onWheel
  const _onDocMove = e => { if (dragging) onMove(e) }
  const _onDocUp = () => { if (dragging) onEnd() }
  sel._onDocMove = _onDocMove
  sel._onDocUp = _onDocUp
  document.addEventListener('mousemove', _onDocMove)
  document.addEventListener('mouseup', _onDocUp)
}

function buildCities(province, defCity) {
  const cities = PROVINCE_CITY_MAP[province] || []
  const items = cities.map(c => ({ text: c, value: c }))
  let cityIdx = 0
  if (defCity) {
    cityIdx = cities.indexOf(defCity)
    if (cityIdx < 0) cityIdx = 0
  }
  cityCol = createPickerCol(cityScrollRef.value, items, cityIdx)
  currentCity = items[cityIdx]?.value || ''
  cityCol._onChange = (item) => {
    currentCity = item.value
  }
  /* 省份切换后重新定位城市列（落到该省首城） */
  positionCol(cityScrollRef.value, currentCity, false)
}

function initPicker() {
  const defProv = props.defaultValue?.province || null
  const defCity = props.defaultValue?.city || null
  let provIdx = 0
  if (defProv) {
    provIdx = provinceList.indexOf(defProv)
    if (provIdx < 0) provIdx = 0
  }
  provCol = createPickerCol(provScrollRef.value, provinceList.map(p => ({ text: p, value: p })), provIdx)
  currentProvince = provinceList[provIdx]
  buildCities(currentProvince, defCity)
  provCol._onChange = (item) => {
    currentProvince = item.value
    buildCities(item.value)
  }
  /* 建列 → 量尺寸 → 落位：先量后落位才不会错行 */
  measure()
  positionCol(provScrollRef.value, currentProvince, false)
  positionCol(cityScrollRef.value, currentCity, false)
}

function destroyPicker() {
  const colRefs = [provScrollRef, cityScrollRef]
  colRefs.forEach(ref => {
    const el = ref.value
    if (!el) return
    if (el._onStart) el.removeEventListener('touchstart', el._onStart)
    if (el._onMove) el.removeEventListener('touchmove', el._onMove)
    if (el._onEnd) el.removeEventListener('touchend', el._onEnd)
    if (el._onEnd) el.removeEventListener('touchcancel', el._onEnd)
    if (el._onMousedown) el.removeEventListener('mousedown', el._onMousedown)
    if (el._onWheel) el.removeEventListener('wheel', el._onWheel)
    if (el._onDocMove) document.removeEventListener('mousemove', el._onDocMove)
    if (el._onDocUp) document.removeEventListener('mouseup', el._onDocUp)
    if (el._wheelTimer) clearTimeout(el._wheelTimer)
    el.innerHTML = ''
    el._bound = false
    el._items = null
    el._onChange = null
  })
  provCol = null
  cityCol = null
}

function onCancel() {
  emit('cancel')
  emit('update:modelValue', false)
}

function onConfirm() {
  function readCol(col) {
    if (!col || !col._items || col._curIdx === undefined || col._curIdx === null) return null
    const itemCount = col._itemCount || col._items.length
    const normalized = ((col._curIdx % itemCount) + itemCount) % itemCount
    const item = col._items[normalized]
    return item ? item.value : null
  }
  const province = readCol(provCol) || currentProvince
  const city = readCol(cityCol) || currentCity
  /* 经度随城市取真实值；查不到返回 undefined，由父级兜底 */
  emit('confirm', { province, city, longitude: getCityLongitude(province, city) })
  emit('update:modelValue', false)
}

function onShowChange(show) {
  emit('update:modelValue', show)
}

watch(() => props.modelValue, async (val) => {
  if (val) {
    await nextTick()
    initPicker()
  } else {
    destroyPicker()
  }
})

onBeforeUnmount(() => {
  destroyPicker()
})
</script>

<style>
/* 复用 PsaBirthPicker 的 dp-* 全局样式，仅按两列覆盖轨道权重（省 / 城各占 50%） */
.dp-panel[data-theme='gold'].city-panel {
  --dp-track-year: 1.5;
  --dp-track-mid: 1.5;
  --dp-track-sum: 3;
}
</style>
