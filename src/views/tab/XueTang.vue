<template>
  <div class="xuetang-page">
    <!-- 暗色太极氛围层：sticky 满屏居中，负 margin 回收布局空间，不挡交互 -->
    <div v-if="themeState.dark.value" class="xt-taiji-bg" aria-hidden="true">
      <!-- 紫微术语掉落文字：canvas 与太极共用 sticky 满屏层，垫底不挡交互 -->
      <canvas ref="fallCanvasRef" class="xt-fall-canvas"></canvas>
      <div class="xt-taiji-ring">
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <!-- 外环 -->
          <circle cx="200" cy="200" r="196" fill="none" stroke="rgba(251,191,36,.5)" stroke-width=".8" />
          <circle cx="200" cy="200" r="172" fill="none" stroke="rgba(251,191,36,.3)" stroke-width=".5" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="rgba(94,234,212,.25)" stroke-width=".5" stroke-dasharray="3 4" />
          <!-- 太极图 -->
          <g transform="translate(200,200)">
            <path d="M0,-70 A70,70 0 0,1 0,70 A35,35 0 0,1 0,0 A35,35 0 0,0 0,-70 Z" fill="rgba(251,191,36,.55)" />
            <circle cx="0" cy="-35" r="9" fill="rgba(251,191,36,.8)" />
            <circle cx="0" cy="35" r="9" fill="rgba(10,10,10,.9)" />
          </g>
          <!-- 八卦（三爻） -->
          <g stroke="rgba(251,191,36,.6)" stroke-width="3.5" stroke-linecap="round" fill="none">
            <g transform="translate(200,52)"><line x1="-18" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(312,88) rotate(45)"><line x1="-18" y1="-9" x2="-3" y2="-9" /><line x1="3" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(348,200) rotate(90)"><line x1="-18" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="-3" y2="0" /><line x1="3" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(312,312) rotate(135)"><line x1="-18" y1="-9" x2="-3" y2="-9" /><line x1="3" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="-3" y2="0" /><line x1="3" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(200,348) rotate(180)"><line x1="-18" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="-3" y2="9" /><line x1="3" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(88,312) rotate(225)"><line x1="-18" y1="-9" x2="-3" y2="-9" /><line x1="3" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="-3" y2="9" /><line x1="3" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(52,200) rotate(270)"><line x1="-18" y1="-9" x2="-3" y2="-9" /><line x1="3" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="-3" y2="0" /><line x1="3" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(88,88) rotate(315)"><line x1="-18" y1="-9" x2="-3" y2="-9" /><line x1="3" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="-3" y2="0" /><line x1="3" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="-3" y2="9" /><line x1="3" y1="9" x2="18" y2="9" /></g>
          </g>
        </svg>
      </div>
    </div>

    <!-- 亮色太极氛围层（石墨灰） -->
    <div v-else class="xt-taiji-bg" aria-hidden="true">
      <div class="xt-taiji-ring">
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <!-- 外环 -->
          <circle cx="200" cy="200" r="196" fill="none" stroke="rgba(160,124,42,.5)" stroke-width=".8" />
          <circle cx="200" cy="200" r="172" fill="none" stroke="rgba(160,124,42,.3)" stroke-width=".5" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="rgba(122,100,52,.28)" stroke-width=".5" stroke-dasharray="3 4" />
          <!-- 太极图 -->
          <g transform="translate(200,200)">
            <path d="M0,-70 A70,70 0 0,1 0,70 A35,35 0 0,1 0,0 A35,35 0 0,0 0,-70 Z" fill="rgba(160,124,42,.5)" />
            <circle cx="0" cy="-35" r="9" fill="rgba(122,94,26,.8)" />
            <circle cx="0" cy="35" r="9" fill="rgba(255,255,255,.9)" />
          </g>
          <!-- 八卦（三爻） -->
          <g stroke="rgba(160,124,42,.55)" stroke-width="3.5" stroke-linecap="round" fill="none">
            <g transform="translate(200,52)"><line x1="-18" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(312,88) rotate(45)"><line x1="-18" y1="-9" x2="-3" y2="-9" /><line x1="3" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(348,200) rotate(90)"><line x1="-18" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="-3" y2="0" /><line x1="3" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(312,312) rotate(135)"><line x1="-18" y1="-9" x2="-3" y2="-9" /><line x1="3" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="-3" y2="0" /><line x1="3" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(200,348) rotate(180)"><line x1="-18" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="-3" y2="9" /><line x1="3" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(88,312) rotate(225)"><line x1="-18" y1="-9" x2="-3" y2="-9" /><line x1="3" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="-3" y2="9" /><line x1="3" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(52,200) rotate(270)"><line x1="-18" y1="-9" x2="-3" y2="-9" /><line x1="3" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="-3" y2="0" /><line x1="3" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="18" y2="9" /></g>
            <g transform="translate(88,88) rotate(315)"><line x1="-18" y1="-9" x2="-3" y2="-9" /><line x1="3" y1="-9" x2="18" y2="-9" /><line x1="-18" y1="0" x2="-3" y2="0" /><line x1="3" y1="0" x2="18" y2="0" /><line x1="-18" y1="9" x2="-3" y2="9" /><line x1="3" y1="9" x2="18" y2="9" /></g>
          </g>
        </svg>
      </div>
    </div>

    <!-- 顶部导航：吸顶 + 毛玻璃 + 鎏金居中标题 -->
    <PsaCompassHeader title="星象" :show-history="false" />

    <div class="xt-body">
      <!-- 卷首告知：书卷图标 + 节选说明 -->
      <p class="xt-notice">
        <svg class="xt-notice-icon" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 4.2C6.35 3.05 4.18 2.78 2 3.45v8.35c2.18-.67 4.35-.4 6 .75 1.65-1.15 3.82-1.42 6-.75V3.45C11.82 2.78 9.65 3.05 8 4.2Z" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round" />
          <path d="M8 4.2v8.35" fill="none" stroke="currentColor" stroke-width="1.05" />
          <path d="M3.95 6.3c1.1-.2 2.02-.08 2.72.3M9.33 6.6c.7-.38 1.62-.5 2.72-.3" fill="none" stroke="currentColor" stroke-width="0.85" stroke-linecap="round" opacity="0.8" />
        </svg>
        <span>星象所载为星曜简介，仅收录部分释义，并非完整典籍内容。如需深入了解，请参阅紫微斗数相关书籍。</span>
      </p>

      <!-- 加载态由全站 AppLoading 统一承担，此处仅留空占位 -->
      <div v-if="bodyState === 'loading'" class="xt-state is-loading"></div>
      <div v-else-if="bodyState === 'error'" class="xt-state">
        <p class="xt-state-text">{{ firstError }}</p>
        <button class="xt-retry" type="button" @click="reloadAll">重新加载</button>
      </div>
      <p v-else-if="bodyState === 'empty'" class="xt-empty">暂无星曜记载</p>

      <!-- 分组列表：甲级星 / 辅助星 / 乙级星 / 其他星 依序平铺 -->
      <template v-else>
        <section
          v-for="g in groups"
          :key="g.key"
          class="xt-group"
          :class="{ 'is-collapsed': collapsed[g.key] }"
        >
          <!-- 节头即折叠开关：图标 + 标题居左，计数 + 箭头居右 -->
          <button
            class="xt-group-head"
            type="button"
            :aria-expanded="!collapsed[g.key]"
            @click="toggleGroup(g.key)"
          >
            <!-- 圆圈 + 分组首字 -->
            <i class="xt-group-icon" aria-hidden="true">{{ g.label.charAt(0) }}</i>
            <h2 class="xt-group-title">{{ g.label }}</h2>
            <!-- 展开 / 收起：带细框的小牌，数字与箭头分区 -->
            <span class="xt-group-toggle">
              <span class="xt-group-count"><b>{{ g.stars.length }}</b> 颗</span>
              <!-- 折叠指示箭头：展开朝下，折叠转 90° 朝右 -->
              <svg class="xt-group-arrow" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </button>
          <!-- 分组体：grid-rows 1fr/0fr 过渡做展开 / 收起动画 -->
          <div class="xt-group-body" :class="{ 'is-closed': collapsed[g.key] }">
            <div class="xt-group-inner">
              <div class="xt-list">
                <article
                  v-for="(star, idx) in g.stars"
                  :key="starKey(star)"
                  class="xt-card xt-star"
                  :class="'wx-' + wuxingKey(star)"
                  :style="{ '--stagger': Math.min(idx, 12) }"
                >
                  <button class="xt-star-main" type="button" @click="goDetail(star)">
                    <h2 class="xt-star-name">{{ star['星曜名称'] }}</h2>
                  </button>
                </article>
              </div>
            </div>
          </div>
        </section>
      </template>
    </div>
  </div>
</template>

<script setup>
/**
 * 学堂：星曜知识库主页，并行拉取 public/data/academy/ 下四类星曜 JSON 并内存缓存。
 * 星曜无唯一标识，卡片 key / 路由 id 用星曜名称；重名条目用 c（星曜分类）消歧。
 */
import { reactive, computed, onMounted, onBeforeUnmount, ref, watch, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import PsaCompassHeader from '@/components/psa/compass/PsaCompassHeader.vue'
import { themeState } from '@/utils/theme.js'
import { showLoading, hideLoading } from '@/utils/loading.js'
import { PSA_QUOTES, PSA_FALL_COLORS } from '@/constants/psa.js'

defineOptions({ name: 'XueTangPage' })

const props = defineProps({
  /** 是否为当前激活 Tab */
  active: { type: Boolean, default: false },
})

const router = useRouter()
const route = useRoute()

/* 分组定义与数据加载 */
/** 分组顺序即展示顺序：甲级星 → 辅助星 → 乙级星 → 其他星 */
const GROUPS = [
  { key: 'jia', label: '甲级星', file: '甲级星.json' },
  { key: 'jiafu', label: '辅助星', file: '甲级辅主星.json' },
  { key: 'yi', label: '乙级星', file: '乙级星.json' },
  { key: 'other', label: '其他星', file: '丙丁戊级星.json' },
]

/* 静态资源基路径：用 BASE_URL 拼绝对路径，避免部署到子路径时相对解析带偏 */
const DATA_DIR = (import.meta.env.BASE_URL || '/') + 'data/academy/'

/** 每份文件的加载态仓库：key → { status: idle|loading|ready|error, data, error } */
const stores = reactive({})

async function fetchJson(file) {
  /* 典籍请求统一走全局 AppLoading，finally 保证成对收起 */
  showLoading()
  try {
    const res = await fetch(DATA_DIR + file)
    if (!res.ok) throw new Error('HTTP ' + res.status)
    return await res.json()
  } finally {
    hideLoading()
  }
}

/** 拉取某份 JSON：内存缓存命中不重复请求；force = 失败重试 */
async function ensure(key, force) {
  const st = stores[key]
  if (st && (st.status === 'ready' || st.status === 'loading') && !force) return
  const cat = GROUPS.find(function (c) { return c.key === key })
  if (!cat) return
  stores[key] = { status: 'loading', data: null, error: '' }
  try {
    const data = await fetchJson(cat.file)
    stores[key] = { status: 'ready', data: data, error: '' }
  } catch (e) {
    stores[key] = { status: 'error', data: null, error: '资料加载失败，请检查网络后重试' }
  }
}

/** 挂载即并行拉四份分组数据（各自独立缓存，失败互不影响） */
onMounted(function () {
  GROUPS.forEach(function (c) { ensure(c.key) })
  /* 二级页分片预热：后台先 import StarDetail，点卡片时组件已就绪，避免白闪 */
  import('@/views/StarDetail.vue').catch(function () { /* 弱网失败不阻断，点卡片时仍会按需加载 */ })
  nextTick(startFall)
})
onBeforeUnmount(stopFall)

/* 背景掉落文字：canvas 尺寸取父容器（sticky 满屏层）避免纵向溢出，暗色才渲染 */
const fallCanvasRef = ref(null)
let fallAnimId = 0
let fallResizeHandler = null
let fallResizeTimer = 0

/** 单条掉落术语：竖排单字，首次填充散布视口内，回收后从屏上方重新进入 */
function createFallText(W, H, init) {
  const text = PSA_QUOTES[Math.floor(Math.random() * PSA_QUOTES.length)]
  const color = PSA_FALL_COLORS[Math.floor(Math.random() * PSA_FALL_COLORS.length)]
  const maxLen = 6 + Math.floor(Math.random() * 8)
  return {
    x: Math.random() * W,
    y: init ? (Math.random() * H * 1.3 - H * 0.3) : (-80 - Math.random() * 150),
    vy: 0.05 + Math.random() * 0.1,
    size: 9 + Math.floor(Math.random() * 4),
    /* 极淡氛围档：透明度压到 0.07~0.16，透到卡下不干扰阅读 */
    baseO: 0.07 + Math.random() * 0.09,
    phase: Math.random() * Math.PI * 2,
    breathSpeed: 0.7 + Math.random() * 0.8,
    text: text,
    color: color,
    maxLen: maxLen
  }
}

function startFall() {
  /* 暗色容器由 v-if 渲染，主题未就绪时 ref 为空则静默跳过 */
  const canvas = fallCanvasRef.value
  if (!canvas) return
  stopFall()
  const ctx = canvas.getContext('2d')
  const box = canvas.parentElement
  const dpr = window.devicePixelRatio || 1
  let W = 0
  let H = 0
  const texts = []

  function resize() {
    W = Math.round((box && box.offsetWidth) || window.innerWidth)
    H = Math.round((box && box.offsetHeight) || window.innerHeight)
    canvas.width = W * dpr
    canvas.height = H * dpr
    canvas.style.width = W + 'px'
    canvas.style.height = H + 'px'
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }

  function fill() {
    texts.length = 0
    for (let i = 0; i < 6; i++) texts.push(createFallText(W, H, true))
  }

  let t = 0
  function draw() {
    if (!fallAnimId) return
    ctx.clearRect(0, 0, W, H)
    t += 0.016
    for (let i = 0; i < texts.length; i++) {
      const ft = texts[i]
      ft.y += ft.vy
      if (ft.y > H + 100) { texts[i] = createFallText(W, H, false); continue }
      ctx.save()
      ctx.translate(ft.x, ft.y)
      ctx.globalAlpha = ft.baseO * (0.88 + 0.12 * Math.sin(t * ft.breathSpeed + ft.phase))
      const shown = ft.text.length > ft.maxLen ? ft.text.slice(0, ft.maxLen) : ft.text
      ctx.font = 'bold ' + ft.size + 'px STKaiti, KaiTi, "Kaiti SC", serif'
      ctx.fillStyle = 'rgba(' + ft.color.r + ',' + ft.color.g + ',' + ft.color.b + ',1)'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'top'
      const charH = ft.size * 1.2
      const startY = -(shown.length * charH) / 2
      for (let j = 0; j < shown.length; j++) {
        ctx.fillText(shown.charAt(j), 0, startY + j * charH)
      }
      ctx.restore()
    }
    fallAnimId = requestAnimationFrame(draw)
  }

  resize()
  fill()
  fallAnimId = requestAnimationFrame(draw)
  fallResizeHandler = function () {
    clearTimeout(fallResizeTimer)
    fallResizeTimer = setTimeout(function () { resize() }, 200)
  }
  window.addEventListener('resize', fallResizeHandler)
}

function stopFall() {
  if (fallAnimId) { cancelAnimationFrame(fallAnimId); fallAnimId = 0 }
  if (fallResizeHandler) { window.removeEventListener('resize', fallResizeHandler); fallResizeHandler = null }
  clearTimeout(fallResizeTimer)
}

/** 主题切换到暗色时，canvas 由 v-if 新建，下一帧再启动动画 */
watch(function () { return themeState.dark.value }, function (dark) {
  if (dark) nextTick(startFall)
  else stopFall()
})

/** 失败重试：四份全部强制重拉（ready 的会重置，代价可接受） */
function reloadAll() {
  GROUPS.forEach(function (c) { ensure(c.key, true) })
}

/* 从其他 Tab 切回本页时强制重拉四份分组；从二级页返回 active 恒为 true，不触发刷新 */
watch(function () { return props.active }, function (v) {
  if (!v || route.path !== '/') return
  reloadAll()
})

/* 分组折叠 */
/** 各分组折叠态：key → boolean（默认全部展开） */
const collapsed = reactive({})

function toggleGroup(key) {
  collapsed[key] = !collapsed[key]
}

/* 五行展示 */
/** 从五行文本中提取首个 金/木/水/火/土，驱动星名着色；正则无捕获组，须取 m[0] */
function wuxingKey(s) {
  const m = String(s['五行属性'] || '').match(/[金木水火土]/)
  return m ? m[0] : ''
}

/** 列表 key：名称 | 所在文件 | 分类 三段拼唯一键，区分同名条目 */
function starKey(s) {
  return [s['星曜名称'], s._file || s['所在文件'] || '', s['星曜分类']].join('|')
}

/* 分组数据源 */
/** 四个分组的星曜列表（附 _file 供二级页直取对应 JSON），顺序即展示顺序 */
const groups = computed(function () {
  return GROUPS.map(function (cat) {
    const st = stores[cat.key]
    const list = st && st.status === 'ready' && st.data ? st.data['星曜'] || [] : []
    return {
      key: cat.key,
      label: cat.label,
      stars: list.map(function (s) {
        return Object.assign({}, s, { _file: cat.file })
      }),
    }
  })
})

/* 列表体状态机：loading / error / empty / cards（任一份未就绪即 loading，任一份失败即 error） */
const bodyState = computed(function () {
  const sts = GROUPS.map(function (c) { return stores[c.key] })
  if (sts.some(function (st) { return !st || st.status === 'idle' || st.status === 'loading' })) return 'loading'
  if (sts.some(function (st) { return st.status === 'error' })) return 'error'
  return groups.value.some(function (g) { return g.stars.length }) ? 'cards' : 'empty'
})

/** 失败提示文案：取首个失败分组的信息 */
const firstError = computed(function () {
  const bad = GROUPS.map(function (c) { return stores[c.key] }).find(function (st) { return st && st.status === 'error' })
  return (bad && bad.error) || '资料加载失败，请检查网络后重试'
})

/* 二级页跳转 */
/** id = 星曜名称；f = 所在文件；c = 星曜分类（丙丁戊级星内 小耗/病符/大耗 同名两条，靠它消歧） */
function goDetail(s) {
  const file = s._file || s['所在文件'] || ''
  const query = {}
  if (file) query.f = file
  if (s['星曜分类']) query.c = String(s['星曜分类'])
  router.push({
    name: 'XueTangStar',
    params: { id: String(s['星曜名称'] || '') },
    query: query,
  })
}
</script>

<style scoped>
/* 页面骨架：横向呼吸位 14px，导航横贯整屏 */
.xuetang-page {
  --cmp-bleed-top: 0px;
  --cmp-bleed-x: 14px;
  position: relative;
  min-height: 100%;
  padding: 0 14px 28px;
  font-family: 'Noto Serif SC', 'Songti SC', 'SimSun', serif;
  color: var(--qm-text-main, #efe7d6);
}

/* 顶部鎏金光晕：极淡，只给「典藏卷首」一点氛围 */
.xuetang-page::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  width: 300px;
  height: 170px;
  transform: translateX(-50%);
  background: radial-gradient(closest-side, rgba(227, 194, 126, 0.08), transparent 72%);
  pointer-events: none;
}

/* 太极氛围层：sticky 满屏 + 负 margin 回收布局空间；不挡点击 */
.xt-taiji-bg {
  position: sticky;
  top: 0;
  height: 100vh;
  margin-bottom: -100vh; /* 布局空间回收：后续内容紧贴前文，不被 100vh 顶开 */
  z-index: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  pointer-events: none;
}

/* 掉落文字 canvas：绝对铺满 sticky 层，垫在太极图之下，尺寸由 JS 写入 */
.xt-fall-canvas {
  position: absolute;
  inset: 0;
  z-index: 0;
  display: block;
  pointer-events: none;
}

.xt-taiji-ring {
  position: relative;
  z-index: 1;
  width: min(680px, 95vmin);
  height: min(680px, 95vmin);
  opacity: 0.08;
  animation: xtTaijiRotate 90s linear infinite;
  filter: drop-shadow(0 0 20px rgba(251, 191, 36, 0.3));
  will-change: transform;
}

.xt-taiji-ring svg {
  width: 100%;
  height: 100%;
  display: block;
}

@keyframes xtTaijiRotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

/* 分组背景板：节头 + 卡片网格共居一块面板 */
.xt-group {
  background: linear-gradient(180deg, rgba(227, 194, 126, 0.05), rgba(227, 194, 126, 0.022));
  border: 1px solid rgba(227, 194, 126, 0.16);
  border-radius: 5px;
  overflow: hidden;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
}

.xt-group + .xt-group {
  margin-top: 12px;
}

/* 节头（折叠开关）：首字 + 标题居左，计数牌居右，底部渐隐金线 */
.xt-group-head {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 12px 12px 11px;
  font-family: inherit;
  background: linear-gradient(180deg, rgba(227, 194, 126, 0.055), rgba(227, 194, 126, 0));
  border: none;
  color: inherit;
  cursor: pointer;
  text-align: left;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s ease;
}

/* 渐隐金线：左端略实、右端化入底色，比整条实线更轻 */
.xt-group-head::after {
  content: '';
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 0;
  height: 1px;
  background: linear-gradient(
    90deg,
    rgba(227, 194, 126, 0.34),
    rgba(227, 194, 126, 0.14) 55%,
    rgba(227, 194, 126, 0.03)
  );
  pointer-events: none;
}

.xt-group-head:active {
  background: rgba(227, 194, 126, 0.1);
}

/* 圆圈首字徽记：金色细环 + 分组首字，与鎏金标题同语言 */
.xt-group-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
  border: 1px solid var(--qm-gold, #e3c27e);
  border-radius: 50%;
  font-size: 10px;
  font-weight: 700;
  font-style: normal;
  line-height: 1;
  color: var(--qm-gold, #e3c27e);
  opacity: 0.95;
}

.xt-group-title {
  flex: 1;
  min-width: 0;
  margin: 0;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.16em;
  line-height: 1.3;
  background: linear-gradient(180deg, #f2dfae 0%, var(--qm-gold, #e3c27e) 60%, #c9a66c 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  white-space: nowrap;
}

/* 计数牌：细金边框 + 淡金底，数字加重，箭头独立一角 */
.xt-group-toggle {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 7px;
  border: 1px solid rgba(227, 194, 126, 0.26);
  border-radius: 4px;
  background: linear-gradient(180deg, rgba(227, 194, 126, 0.09), rgba(227, 194, 126, 0.025));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
  transition: border-color 0.18s ease, background 0.18s ease;
}

.xt-group-head:active .xt-group-toggle {
  border-color: rgba(227, 194, 126, 0.5);
  background: rgba(227, 194, 126, 0.14);
}

.xt-group-count {
  font-size: 9.5px;
  letter-spacing: 0.04em;
  color: var(--qm-text-label, #655c4c);
  white-space: nowrap;
}

.xt-group-count b {
  font-size: 11px;
  font-weight: 700;
  color: var(--qm-gold, #e3c27e);
}

/* 折叠箭头：展开朝下，折叠转 90° 朝右，克制过渡 */
.xt-group-arrow {
  flex: 0 0 auto;
  width: 10px;
  height: 10px;
  color: var(--qm-gold, #e3c27e);
  opacity: 0.9;
  transition: transform 0.22s ease;
}

.is-collapsed .xt-group-arrow {
  transform: rotate(-90deg);
}

/* 分组体展开 / 收起：grid-rows 1fr ↔ 0fr，高度自适应不量 DOM */
.xt-group-body {
  display: grid;
  grid-template-rows: 1fr;
  transition: grid-template-rows 0.3s ease;
}

.xt-group-body.is-closed {
  grid-template-rows: 0fr;
}

.xt-group-inner {
  min-height: 0;
  overflow: hidden;
  opacity: 1;
  transition: opacity 0.24s ease, visibility 0.3s;
}

.xt-group-body.is-closed .xt-group-inner {
  opacity: 0;
  visibility: hidden;
}

.xt-group .xt-list {
  padding: 11px 10px 12px;
}

.xt-body {
  position: relative;
  z-index: 1;
}

/* 卷首说明：sticky 黏在导航下方，仍占文档流；深玻璃 + 淡金晕染 + 左侧朱砂竖笔 */
.xt-notice {
  position: sticky;
  top: var(--qm-header-h, 54px);
  z-index: 19;
  /* 负外边距吃掉 .xuetang-page 的左右内距，提示背景板横向铺满整屏 */
  margin: 0 calc(-1 * var(--cmp-bleed-x, 14px)) 10px;
  padding: 8px var(--cmp-bleed-x, 14px);
  display: flex;
  align-items: flex-start;
  gap: 7px;
  font-size: 10.5px;
  line-height: 1.65;
  letter-spacing: 0.03em;
  /* 与导航栏标题同令牌，暗/亮主题自动跟随 */
  color: var(--qm-gold, #e3c27e);
  background:
    radial-gradient(ellipse at 12% 50%, rgba(227, 194, 126, 0.14), transparent 62%),
    linear-gradient(180deg, rgba(227, 194, 126, 0.075), rgba(227, 194, 126, 0.02)),
    var(--qm-nav-bg, rgba(14, 19, 29, 0.82));
  backdrop-filter: blur(12px) saturate(150%);
  -webkit-backdrop-filter: blur(12px) saturate(150%);
  border-top: 1px solid rgba(227, 194, 126, 0.28);
  border-bottom: 1px solid rgba(227, 194, 126, 0.28);
  box-shadow:
    0 5px 18px rgba(0, 0, 0, 0.24),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

/* 左侧朱砂竖笔：小面积暖色点睛，与金色书卷图标同处一条视觉轴 */
.xt-notice::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 2px;
  height: 24px;
  transform: translateY(-50%);
  background: linear-gradient(180deg, transparent, rgba(178, 84, 64, 0.95), transparent);
  box-shadow: 0 0 8px rgba(178, 84, 64, 0.4);
  pointer-events: none;
}

/* 书卷图标：线装古籍对开页 + 两道页纹，与文字同色且略带金晕 */
.xt-notice-icon {
  flex: 0 0 auto;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  color: var(--qm-gold, #e3c27e);
  filter: drop-shadow(0 0 4px rgba(227, 194, 126, 0.4));
}

/* 星曜卡片：四列等宽网格，卡片只留星名一行 */
.xt-list {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 7px;
  margin: 0;
  padding: 0;
  list-style: none;
}

/* 卡片：纵向微渐变 + 顶部内高光 + 轻投影 */
.xt-card {
  margin-bottom: 0;
  background: linear-gradient(168deg, rgba(227, 194, 126, 0.1), rgba(227, 194, 126, 0.038) 48%, rgba(227, 194, 126, 0.062));
  border: 1px solid rgba(227, 194, 126, 0.24);
  border-radius: 5px;
  overflow: hidden;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.05),
    inset 0 -1px 0 rgba(227, 194, 126, 0.07),
    0 3px 9px rgba(0, 0, 0, 0.3);
}

/* 卡片入场：逐张错开淡入上浮（--stagger 由模板按下标写入，封顶 12 档防长列表拖尾） */
.xt-list .xt-card {
  animation: xt-card-in 0.26s ease both;
  animation-delay: calc(var(--stagger, 0) * 28ms);
}

@keyframes xt-card-in {
  from {
    opacity: 0;
    transform: translateY(6px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

/* 五行五色变量见 global.scss 的「五行色板」，--wx 驱动星名渐变 */

/* 卡面按钮：星名单行居中，整卡可点 */
.xt-star-main {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 52px;
  padding: 10px 4px;
  font-family: inherit;
  background: transparent;
  border: none;
  color: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s ease;
}

.xt-star-main:active {
  background: var(--qm-cell-bg, rgba(227, 194, 126, 0.09));
}

/* 星曜名（缩小一档）：随五行取三阶渐变（无五行属性时回退鎏金渐变） */
.xt-star-name {
  max-width: 100%;
  margin: 0;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 0.03em;
  line-height: 1.3;
  text-align: center;
  background: linear-gradient(180deg, var(--wx-bright, #f7e7be) 0%, var(--wx, #e3c27e) 52%, var(--wx-deep, #c9a34d) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 加载 / 失败 / 空态 */
.xt-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 64px 0;
}

.xt-state-text {
  margin: 0;
  font-size: 13px;
  letter-spacing: 0.08em;
  color: var(--qm-text-label, #655c4c);
}

.xt-retry {
  min-width: 108px;
  height: 32px;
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

.xt-retry:active {
  background: var(--qm-btn-gold-fill-hover, rgba(227, 194, 126, 0.2));
  border-color: rgba(227, 194, 126, 0.62);
}

.xt-empty {
  padding: 40px 0;
  text-align: center;
  font-size: 13px;
  letter-spacing: 0.08em;
  color: var(--qm-text-label, #655c4c);
}

/* 无障碍：尊重减弱动效偏好 */
@media (prefers-reduced-motion: reduce) {
  .xt-star-main,
  .xt-group-arrow,
  .xt-group-body,
  .xt-group-inner {
    transition: none;
  }
  .xt-list .xt-card {
    animation: none;
  }
  .xt-taiji-ring {
    animation: none;
  }
  /* 掉落文字为 canvas 逐帧绘制，减弱动效偏好下隐藏整层 */
  .xt-fall-canvas {
    display: none;
  }
}
</style>

<!-- 亮色主题：令牌自动翻档，仅补少量非令牌化硬编码色 -->
<style>
html[data-theme='light'] .xt-retry {
  border-color: rgba(96, 92, 86, 0.28);
}

/* 亮色下卡片：半透明浅灰白玻璃 + 毛玻璃，金边加重一档 */
html[data-theme='light'] .xt-card {
  background: linear-gradient(168deg, rgba(251, 251, 252, 0.82), rgba(255, 252, 246, 0.62) 48%, rgba(255, 251, 243, 0.7));
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-color: rgba(96, 92, 86, 0.28);
  box-shadow:
    inset 0 1px 0 rgba(251, 251, 252, 0.9),
    inset 0 -1px 0 rgba(96, 92, 86, 0.07),
    0 3px 9px rgba(44, 44, 48, 0.07);
}

/* 亮色下背景板：半透明浅灰白玻璃 + 毛玻璃，金边略收 */
html[data-theme='light'] .xt-group {
  background: linear-gradient(180deg, rgba(251, 251, 252, 0.68), rgba(255, 252, 246, 0.5));
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-color: rgba(96, 92, 86, 0.22);
  box-shadow:
    inset 0 1px 0 rgba(251, 251, 252, 0.85),
    0 4px 14px rgba(44, 44, 48, 0.06);
}

/* 亮色下鎏金标题换石墨灰渐变：淡鎏金在白底上发虚不清晰 */
html[data-theme='light'] .xt-group-title {
  background: linear-gradient(180deg, #6f6a62 0%, #6f6a62 45%, #4e4b46 100%);
  -webkit-background-clip: text;
  background-clip: text;
}

/* 亮色下抬头底色 / 分割线 / 计数牌同步换深金阶 */
html[data-theme='light'] .xt-group-head {
  background: linear-gradient(180deg, rgba(96, 92, 86, 0.05), rgba(96, 92, 86, 0));
}

html[data-theme='light'] .xt-group-head:active {
  background: rgba(96, 92, 86, 0.08);
}

html[data-theme='light'] .xt-group-head::after {
  background: linear-gradient(
    90deg,
    rgba(96, 92, 86, 0.23),
    rgba(96, 92, 86, 0.1) 55%,
    rgba(96, 92, 86, 0.03)
  );
}

html[data-theme='light'] .xt-group-toggle {
  border-color: rgba(96, 92, 86, 0.22);
  background: linear-gradient(180deg, rgba(96, 92, 86, 0.07), rgba(96, 92, 86, 0.03));
  box-shadow: inset 0 1px 0 rgba(251, 251, 252, 0.55);
}

html[data-theme='light'] .xt-group-head:active .xt-group-toggle {
  border-color: rgba(96, 92, 86, 0.38);
  background: rgba(96, 92, 86, 0.11);
}

html[data-theme='light'] .xt-group-count b,
html[data-theme='light'] .xt-group-arrow {
  color: var(--qm-gold, #6f6a62);
}

/* 亮色下太极环：石墨灰晕替代暗色金晕，透明度略降 */
html[data-theme='light'] .xt-taiji-ring {
  opacity: 0.07;
  filter: drop-shadow(0 0 18px rgba(96, 92, 86, 0.17));
}

/* 亮色下说明条换浅灰白底 + 深金晕染 / 金线，朱砂竖笔保留但略收 */
html[data-theme='light'] .xt-notice {
  background:
    radial-gradient(ellipse at 12% 50%, rgba(96, 92, 86, 0.1), transparent 62%),
    linear-gradient(180deg, rgba(96, 92, 86, 0.06), rgba(96, 92, 86, 0.03)),
    var(--qm-nav-bg, rgba(251, 251, 252, 0.9));
  border-top-color: rgba(96, 92, 86, 0.24);
  border-bottom-color: rgba(96, 92, 86, 0.24);
  box-shadow:
    0 5px 18px rgba(44, 44, 48, 0.06),
    inset 0 1px 0 rgba(251, 251, 252, 0.75);
}

html[data-theme='light'] .xt-notice::before {
  background: linear-gradient(180deg, transparent, rgba(176, 82, 74, 0.85), transparent);
}

html[data-theme='light'] .xt-notice-icon {
  filter: drop-shadow(0 0 3px rgba(96, 92, 86, 0.2));
}

</style>
