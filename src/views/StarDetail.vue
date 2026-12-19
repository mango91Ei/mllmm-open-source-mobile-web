<template>
  <div class="star-page">
    <!-- 暗色太极氛围层：fixed 满屏居中，不挡交互 -->
    <div v-if="themeState.dark.value" class="st-taiji-bg" aria-hidden="true">
      <div class="st-taiji-ring">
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

    <!-- 亮色太极氛围层：同款 SVG 换石墨灰色板 -->
    <div v-else class="st-taiji-bg" aria-hidden="true">
      <div class="st-taiji-ring">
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

    <!-- 通用导航栏：返回触发 page-back 转场；标题随数据就绪显示星曜名 -->
    <AppNav :title="navTitle" :back-route="goBack" />

    <div class="st-body" :style="{ paddingTop: bodyPad }">
      <!-- 加载态由全站 AppLoading 统一承担，此处仅留空占位 -->
      <div v-if="state.status === 'loading' || state.status === 'idle'" class="st-state is-loading"></div>
      <div v-else-if="state.status === 'error'" class="st-state">
        <p class="st-state-text">{{ state.error }}</p>
        <button class="st-retry" type="button" @click="load(true)">重新加载</button>
      </div>
      <div v-else-if="state.status === 'missing'" class="st-state">
        <p class="st-state-text">未在典籍中找到该星曜</p>
      </div>

      <!-- 详情正文 -->
      <template v-else>
        <!-- 信息头卡（ref=headEl）：星徽 + 名称 + 分类；fixed 脱流，占位由 .st-body paddingTop 补回 -->
        <section ref="headEl" class="st-card st-head" :class="'wx-' + wuxingKey(star)">
          <div class="st-head-row">
            <span class="st-glyph" aria-hidden="true">{{ glyphOf(star) }}</span>
            <div class="st-head-main">
              <h1 class="st-name">{{ dotify(star['星曜名称']) }}</h1>
              <div class="st-badges">
                <span v-if="dotify(prettyCat(star['星曜分类']))" class="st-badge">{{ dotify(prettyCat(star['星曜分类'])) }}</span>
                <span v-if="dotify(star['五行属性'])" class="st-badge">{{ dotify(star['五行属性']) }}</span>
                <span
                  v-if="star['数据完整性'] && star['数据完整性'] !== '有实质内容'"
                  class="st-badge is-dim"
                >{{ dotify(star['数据完整性']) }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 稀疏星无正文时补说明卡，避免页面空白像加载失败 -->
        <section v-if="!sections.length && star['数据完整性']" class="st-card st-sparse">
          <span class="st-sparse-seal" aria-hidden="true">阙</span>
          <p class="st-sparse-title">{{ dotify(star['数据完整性']) }}</p>
          <p class="st-sparse-text">
            {{ sparseDetailText(star['数据完整性']) }}
          </p>
        </section>

        <!-- 分节：象征对象 → 核心含义 → 十二宫 → 三方四正 → 存疑 / 来源 -->
        <template v-for="sec in sections" :key="sec.key">
          <section class="st-card st-sec">
            <!-- 十二宫：四列宫格只放宫名，点格开弹窗读全文；空宫压暗，末行补占位格 -->
            <template v-if="sec.key === PALACE_KEY && isObjectArray(sec.value)">
              <button
                class="st-sec-head is-toggle"
                :class="{ 'is-closed': !isOpenSec(sec.key) }"
                type="button"
                @click="toggleSec(sec.key)"
              >
                <svg class="st-sec-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path
                    v-for="(d, di) in iconPaths(sec.key)"
                    :key="di"
                    :d="d"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span class="st-sec-title">{{ secTitle(sec.key) }}</span>
                <span class="st-sec-count">{{ sec.value.length }} 宫</span>
                <svg class="st-arrow" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <div v-show="isOpenSec(sec.key)" class="st-pgwrap">
                <p class="st-core-tip">点宫格查阅宫位释义</p>
                <!-- 少宫按实际列数排布，4 宫及以上走四列并补满末行 -->
                <ul class="st-core-grid" :class="{ 'is-few': sec.value.length < 4 }" :style="{ '--cols': Math.min(4, sec.value.length) }">
                  <li v-for="(p, pi) in sec.value" :key="pi">
                    <button
                      class="st-core-cell"
                      :class="{ 'is-dim': palaceEmpty(pi) }"
                      type="button"
                      :aria-label="itemTitle(p) + '：' + (palaceBrief(pi) || '暂无记载')"
                      @click="openPalace(pi, p)"
                    >
                      <span class="st-core-cell-label">{{ itemTitle(p) }}</span>
                    </button>
                  </li>
                  <!-- 占位格：仅四列模式补满末行；少宫自适应列数时无空格 -->
                  <li
                    v-for="n in sec.value.length >= 4 ? (4 - (sec.value.length % 4)) % 4 : 0"
                    :key="'pad-' + n"
                    class="st-core-cell is-blank"
                    aria-hidden="true"
                  ></li>
                </ul>
              </div>
            </template>

            <!-- 对象数组（仅三方四正）：标题行与牌组同板，点开见扑克牌卡片，左右按钮切牌 -->
            <template v-else-if="isObjectArray(sec.value)">
              <button
                class="st-sec-head is-toggle"
                :class="{ 'is-closed': !isOpenSec(sec.key) }"
                type="button"
                @click="toggleSec(sec.key)"
              >
                <svg class="st-sec-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path
                    v-for="(d, di) in iconPaths(sec.key)"
                    :key="di"
                    :d="d"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span class="st-sec-title">{{ secTitle(sec.key) }}</span>
                <span class="st-sec-count">{{ patternDeck.length }} 张</span>
                <svg class="st-arrow" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <div v-show="isOpenSec(sec.key)" class="st-deck-wrap">
                <div class="st-deck-stage">
                  <!-- 单张牌组：隐藏左右箭头与底部计数 / 进度条 -->
                  <button
                    v-if="patternDeck.length > 1"
                    class="st-deck-arrow"
                    type="button"
                    aria-label="上一张"
                    :disabled="deckIndex === 0"
                    @click="goDeck(-1)"
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </button>
                  <Transition
                    :name="deckDir > 0 ? 'st-card-next' : 'st-card-prev'"
                    mode="out-in"
                    @after-enter="refreshDeckOverflow"
                  >
                    <button
                      :key="patternDeck[deckIndex].key"
                      class="st-play-card"
                      :class="{ 'is-static': !deckOverflow }"
                      type="button"
                      :aria-label="deckOverflow ? patternDeck[deckIndex].title + '，查看完整释义' : patternDeck[deckIndex].title"
                      @click="onDeckCardClick(patternDeck[deckIndex])"
                    >
                      <!-- 牌头：序号圆章 + 标题横向相邻、居中成排；无标题时只留序号 -->
                      <span class="st-play-head">
                        <span class="st-card-corner is-tl" aria-hidden="true">
                          <b>{{ patternDeck[deckIndex].rank }}</b>
                        </span>
                        <span v-if="patternDeck[deckIndex].title" class="st-play-title">{{ patternDeck[deckIndex].title }}</span>
                      </span>
                      <span v-if="patternDeck[deckIndex].sub" class="st-play-sub">{{ patternDeck[deckIndex].sub }}</span>
                      <span
                        :ref="bindDeckBody"
                        class="st-play-body"
                        :class="{ 'is-center': isShortBodyText(patternDeck[deckIndex].body) }"
                      >{{ patternDeck[deckIndex].body }}</span>
                      <!-- 全文：正文被行数截断时才显示（visibility 隐藏保占位，避免影响溢出测量） -->
                      <span class="st-play-foot" :class="{ 'is-hidden': !deckOverflow }">全文 ›</span>
                    </button>
                  </Transition>
                  <button
                    v-if="patternDeck.length > 1"
                    class="st-deck-arrow"
                    type="button"
                    aria-label="下一张"
                    :disabled="deckIndex === patternDeck.length - 1"
                    @click="goDeck(1)"
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </button>
                </div>
                <div v-if="patternDeck.length > 1" class="st-deck-foot">
                  <span class="st-deck-count">{{ deckIndex + 1 }} / {{ patternDeck.length }}</span>
                  <div class="st-deck-progress" aria-hidden="true">
                    <i :style="{ width: ((deckIndex + 1) / patternDeck.length * 100) + '%' }"></i>
                  </div>
                </div>
              </div>
            </template>

            <!-- 字符串数组（存疑 / 来源等）：组默认展开，发丝线行 -->
            <template v-else-if="Array.isArray(sec.value)">
              <button
                class="st-sec-head is-toggle"
                :class="{ 'is-closed': !isOpenSec(sec.key) }"
                type="button"
                @click="toggleSec(sec.key)"
              >
                <svg class="st-sec-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path
                    v-for="(d, di) in iconPaths(sec.key)"
                    :key="di"
                    :d="d"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span class="st-sec-title">{{ secTitle(sec.key) }}</span>
                <span v-if="sec.value.length" class="st-sec-count">{{ sec.value.length }} 条</span>
                <svg class="st-arrow" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <div v-show="isOpenSec(sec.key)" class="st-group-body">
                <p
                  v-for="(t, gi) in sec.value"
                  :key="gi"
                  class="st-para st-row"
                  :class="{ 'is-dim': isDimValue(t) }"
                >
                  {{ dotify(textOf(t)) || '暂无记载' }}
                </p>
                <p v-if="!sec.value.length" class="st-para is-dim">暂无记载</p>
              </div>
            </template>

            <!-- 对象（象征对象与代表事项等）：键作行内小注，值作段落（一行一键，紧凑可扫） -->
            <template v-else-if="sec.value && typeof sec.value === 'object'">
              <header class="st-sec-head">
                <svg class="st-sec-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path
                    v-for="(d, di) in iconPaths(sec.key)"
                    :key="di"
                    :d="d"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span class="st-sec-title">{{ secTitle(sec.key) }}</span>
              </header>
              <div v-for="(v, k) in sec.value" :key="k" class="st-kv">
                <p
                  v-for="(ln, xi) in linesOf(v)"
                  :key="xi"
                  class="st-para"
                  :class="{ 'is-dim': isDimValue(ln) }"
                >
                  <span v-if="xi === 0" class="st-para-label" :class="{ 'is-qi': isQiLine(k, ln) }">{{ k }}</span><span
                    class="st-para-value"
                    :class="{ 'is-qi': isQiLine(k, ln) }"
                  >{{ isBlankText(ln) ? '—' : (dotify(symValue(k, ln)) || '暂无记载') }}</span>
                </p>
              </div>
            </template>

            <!-- 核心含义：标题行 + 含义牌同板，牌面固定高、文字封行，点牌开弹窗读全文 -->
            <template v-else-if="sec.core.length">
              <button
                class="st-sec-head is-toggle"
                :class="{ 'is-closed': !isOpenSec(sec.key) }"
                type="button"
                @click="toggleSec(sec.key)"
              >
                <svg class="st-sec-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path
                    v-for="(d, di) in iconPaths(sec.key)"
                    :key="di"
                    :d="d"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span class="st-sec-title">{{ secTitle(sec.key) }}</span>
                <span class="st-sec-count">{{ coreDeck.length }} 张</span>
                <svg class="st-arrow" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </button>
              <div v-show="isOpenSec(sec.key)" class="st-deck-wrap">
                <div class="st-deck-stage">
                  <!-- 单张牌组：无切换意义，隐藏左右箭头与底部计数/进度条 -->
                  <button
                    v-if="coreDeck.length > 1"
                    class="st-deck-arrow"
                    type="button"
                    aria-label="上一张"
                    :disabled="coreIndex === 0"
                    @click="goCore(-1)"
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </button>
                  <Transition
                    :name="coreDir > 0 ? 'st-card-next' : 'st-card-prev'"
                    mode="out-in"
                    @after-enter="refreshDeckOverflow"
                  >
                    <button
                      :key="coreDeck[coreIndex].key"
                      class="st-play-card is-core"
                      :class="{ 'is-static': !coreOverflow }"
                      type="button"
                      :aria-label="coreOverflow ? (coreDeck[coreIndex].title ? coreDeck[coreIndex].title + '，查看完整释义' : '查看完整释义') : (coreDeck[coreIndex].title || '释义')"
                      @click="onCoreCardClick(coreDeck[coreIndex])"
                    >
                      <!-- 牌头：序号圆章 + 真标题居中成排；无真标题时只留序号 -->
                      <span class="st-play-head">
                        <span class="st-card-corner is-tl" aria-hidden="true">
                          <b>{{ coreDeck[coreIndex].rank }}</b>
                        </span>
                        <span v-if="coreDeck[coreIndex].title" class="st-play-title">{{ coreDeck[coreIndex].title }}</span>
                      </span>
                      <span
                        :ref="bindCoreBody"
                        class="st-play-body"
                        :class="{ 'is-center': isShortBodyText(coreDeck[coreIndex].body) }"
                      >{{ coreDeck[coreIndex].body }}</span>
                      <!-- 全文：正文被行数截断时才显示（visibility 隐藏保占位，避免影响溢出测量） -->
                      <span class="st-play-foot" :class="{ 'is-hidden': !coreOverflow }">全文 ›</span>
                    </button>
                  </Transition>
                  <button
                    v-if="coreDeck.length > 1"
                    class="st-deck-arrow"
                    type="button"
                    aria-label="下一张"
                    :disabled="coreIndex === coreDeck.length - 1"
                    @click="goCore(1)"
                  >
                    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                      <path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </button>
                </div>
                <div v-if="coreDeck.length > 1" class="st-deck-foot">
                  <span class="st-deck-count">{{ coreIndex + 1 }} / {{ coreDeck.length }}</span>
                  <div class="st-deck-progress" aria-hidden="true">
                    <i :style="{ width: ((coreIndex + 1) / coreDeck.length * 100) + '%' }"></i>
                  </div>
                </div>
              </div>
            </template>

            <!-- 字符串（核心含义等）：段落体，句首「外貌：」等标签提为鎏金小注 -->
            <template v-else>
              <header class="st-sec-head">
                <svg class="st-sec-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path
                    v-for="(d, di) in iconPaths(sec.key)"
                    :key="di"
                    :d="d"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.1"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span class="st-sec-title">{{ secTitle(sec.key) }}</span>
                <span v-if="titleCount(sec.clauses) > 1" class="st-sec-count is-end">{{ titleCount(sec.clauses) }} 则</span>
              </header>
              <!-- 长文本（核心含义）：无标签总述作引文段，有标签的按「题 — 文」两层成条 -->
              <div class="st-core">
                <template v-for="(c, ci) in sec.clauses" :key="ci">
                  <div v-if="!c.title" class="st-lead">
                    <p
                      v-for="(pp, xi) in c.paras"
                      :key="xi"
                      class="st-lead-text"
                      :class="{ 'is-dim': pp.dim, 'is-bullet': pp.lines.length > 1 }"
                    >
                      <span v-for="(sn, si) in pp.lines" :key="si" class="st-line">{{ sn }}</span>
                    </p>
                  </div>
                  <section v-else class="st-clause">
                    <header class="st-clause-head">
                      <span class="st-clause-label">{{ c.label }}</span>
                      <i class="st-clause-rule" aria-hidden="true"></i>
                    </header>
                    <p
                      v-for="(pp, xi) in c.paras"
                      :key="xi"
                      class="st-clause-text"
                      :class="{ 'is-dim': pp.dim, 'is-bullet': pp.lines.length > 1 }"
                    >
                      <span v-for="(sn, si) in pp.lines" :key="si" class="st-line">{{ sn }}</span>
                    </p>
                  </section>
                </template>
                <p v-if="!sec.clauses.length" class="st-para is-dim">暂无记载</p>
              </div>
            </template>
          </section>
        </template>
      </template>
    </div>

    <!-- 释义弹窗：三方四正 / 核心含义 / 十二宫共用骨架，高度随内容自适应，正文区独立滚动 -->
    <!-- 遮罩不响应点击，仅底部关闭按钮 / Esc / 返回键可退出 -->
    <Transition name="st-sheet">
      <div v-if="pattern" class="st-sheet-mask">
        <section
          class="st-sheet no-vw"
          role="dialog"
          aria-modal="true"
          :aria-label="pattern.title || '星曜释义'"
        >
          <header v-if="pattern.title || (pattern.aliases && pattern.aliases.length)" class="st-sheet-head">
            <div class="st-sheet-heading">
              <h2 v-if="pattern.title" class="st-sheet-title">{{ pattern.title }}</h2>
              <!-- 同格局的其他叫法并列在「格局名称」的「／」之后，标题只取正名 -->
              <p v-if="pattern.aliases && pattern.aliases.length" class="st-sheet-alias">
                亦名 {{ pattern.aliases.join(' · ') }}
              </p>
            </div>
          </header>
          <div
            ref="sheetBody"
            class="st-sheet-body"
            :class="{ 'is-palace': pattern.kind === 'palace' }"
            @scroll="syncSheetScroll"
          >
            <div v-if="pattern.showCombo" class="st-sheet-block">
              <p class="st-sheet-label">星曜组合</p>
              <div v-if="pattern.chips.length" class="st-sheet-chips">
                <span v-for="(c, ci) in pattern.chips" :key="ci" class="st-sheet-chip">{{ c }}</span>
              </div>
              <p v-else class="st-sheet-text">{{ pattern.combo }}</p>
            </div>
            <!-- 同格多条（数据把同一个格局拆开写过）：分条铺开，每条前给方位线索 -->
            <div v-if="pattern.variants" class="st-sheet-block">
              <p class="st-sheet-label">{{ pattern.bodyLabel }}</p>
              <section
                v-for="(v, vi) in pattern.variants"
                :key="vi"
                class="st-sheet-variant"
              >
                <p v-if="v.label" class="st-sheet-sublabel">{{ v.label }}</p>
                <div v-if="v.chips.length" class="st-sheet-chips">
                  <span v-for="(c, ci) in v.chips" :key="ci" class="st-sheet-chip">{{ c }}</span>
                </div>
                <p v-else-if="v.showCombo" class="st-sheet-text">{{ v.combo }}</p>
                <p
                  v-for="(ln, li) in v.lines"
                  :key="li"
                  class="st-sheet-text"
                  :class="{ 'is-bullet': v.lines.length > 1, 'is-dim': isDimValue(ln) }"
                >
                  <span class="st-line">{{ ln }}</span>
                </p>
              </section>
            </div>
            <div v-else class="st-sheet-block">
              <p v-if="pattern.bodyLabel" class="st-sheet-label">{{ pattern.bodyLabel }}</p>
              <!-- 十二宫：宫位内分题（题 + 渐隐线）→ 段落（句读分行），无题段落直接铺开 -->
              <template v-if="pattern.kind === 'palace'">
                <p v-if="!pattern.groups.length" class="st-sheet-text is-dim">暂无记载</p>
                <section
                  v-for="(g, gi) in pattern.groups"
                  :key="gi"
                  class="st-sheet-clause"
                >
                  <header v-if="g.label" class="st-sheet-clause-head">
                    <span class="st-sheet-sublabel">{{ g.label }}</span>
                  </header>
                  <p
                    v-for="(pp, xi) in g.paras"
                    :key="xi"
                    class="st-sheet-text"
                    :class="{ 'is-bullet': pp.lines.length > 1, 'is-dim': pp.dim }"
                  >
                    <span v-for="(ln, li) in pp.lines" :key="li" class="st-line">{{ ln }}</span>
                  </p>
                </section>
              </template>
              <!-- 核心含义条目：正文按原段落分组，段间 9px、段内行 3px -->
              <template v-else-if="pattern.kind === 'clause'">
                <p
                  v-for="(pp, pi) in pattern.paras"
                  :key="pi"
                  class="st-sheet-text"
                  :class="{ 'is-bullet': pp.lines.length > 1, 'is-dim': pp.dim }"
                >
                  <span v-for="(ln, li) in pp.lines" :key="li" class="st-line">{{ ln }}</span>
                </p>
                <p v-if="!pattern.paras.length" class="st-sheet-text is-dim">暂无记载</p>
              </template>
              <template v-else>
                <p
                  v-for="(ln, li) in pattern.lines"
                  :key="li"
                  class="st-sheet-text"
                  :class="{ 'is-bullet': pattern.lines.length > 1, 'is-dim': isDimValue(ln) }"
                >
                  <span class="st-line">{{ ln }}</span>
                </p>
              </template>
            </div>
          </div>
          <!-- 十二宫正文超屏时才显示的自绘滚动条：常驻面板内右侧留白，不占正文宽度 -->
          <div
            v-if="sheetScrollable"
            class="st-sheet-scrollbar"
            aria-hidden="true"
            :style="sheetRailStyle"
          >
            <span class="st-sheet-scrollbar-thumb" :style="sheetThumbStyle" />
          </div>
          <footer class="st-sheet-foot">
            <button class="st-sheet-btn no-vw" type="button" @click="closePattern">关闭</button>
          </footer>
        </section>
      </div>
    </Transition>
  </div>
</template>

<script setup>
/**
 * 星曜详解 —— 学堂二级页
 *
 * 路由 /xuetang/star/:id?f=<JSON 文件名>&c=<星曜分类>：
 *   :id 即星曜名称；f 缺省时查 星曜索引.json 的「所在文件」；
 *   丙丁戊级星中 小耗 / 病符 / 大耗 各有丙级与戊级两条同名，带 c 时按分类消歧。
 */
import { ref, reactive, computed, onMounted, onBeforeUnmount, onUpdated, watch, nextTick, getCurrentInstance } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppNav from '@/components/AppNav.vue'
import { themeState } from '@/utils/theme.js'
import { showLoading, hideLoading } from '@/utils/loading.js'

defineOptions({ name: 'StarDetailPage' })

const route = useRoute()
const router = useRouter()

/* paintBody 生成的节点不带 scoped 属性，需手动补 scopeId，否则 scoped 样式失效 */
const SCOPE_ID = getCurrentInstance()?.type?.__scopeId || ''

/* 静态资源基路径：必须用 BASE_URL 拼绝对路径，否则二级页相对路径会被解析错位 */
const DATA_DIR = (import.meta.env.BASE_URL || '/') + 'data/academy/'

/** 加载态：idle / loading / ready / error / missing；初始必须是 idle，
 *  否则首次 load(false) 会被「loading 且未强制」的防重入守卫拦掉 */
const state = reactive({ status: 'idle', star: null, error: '' })
/* 三方四正牌组：当前牌下标 + 切换方向（方向驱动过渡左右滑入） */
const deckIndex = ref(0)
const deckDir = ref(1)
/* 核心含义牌组：同一套状态口径（下标 + 方向），牌组见 coreDeck */
const coreIndex = ref(0)
const coreDir = ref(1)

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

/** 引号规范化：方括号 → 「」，去掉成对引号留 U+2009 细空格，并收拢标点前空白；
 *  取数后深遍历整条星曜对象做一次，所有渲染分支共享结果。 */
function normalizeQuotes(v) {
  if (typeof v === 'string') {
    return v
      .replace(/\[([^\]]{1,12})\]/g, '「$1」')
      .replace(/(化气为|带气为)「([^」]{1,4})」/g, '$1$2')
      .replace(/「{2,}/g, '「')
      .replace(/」{2,}/g, '」')
      .replace(/[「」]/g, '\u2009')
      .replace(/\u2009(?=[。，、；：！？）)]{1,2})/g, '')
      .replace(/\s{2,}/g, ' ')
  }
  if (Array.isArray(v)) return v.map(normalizeQuotes)
  if (v && typeof v === 'object') {
    const out = {}
    Object.keys(v).forEach(function (k) { out[k] = normalizeQuotes(v[k]) })
    return out
  }
  return v
}

async function load(force) {
  if (state.status === 'loading' && !force) return
  state.status = 'loading'
  state.error = ''
  try {
    const id = String(route.params.id || '')
    const cat = String(route.query.c || '')
    let file = String(route.query.f || '')
    /* 兜底：query 未带文件名 → 查索引的「所在文件」（同名时优先分类匹配到的那条） */
    if (!file) {
      const idx = await fetchJson('星曜索引.json')
      const list = idx['星曜列表'] || []
      const byName = list.filter(function (s) { return s['星曜名称'] === id })
      const hit = (cat ? byName.find(function (s) { return s['星曜分类'] === cat }) : null) || byName[0]
      file = hit && hit['所在文件'] ? String(hit['所在文件']) : ''
    }
    if (!id || !file) throw new Error('missing')
    const data = await fetchJson(file)
    const list = (data['星曜'] || []).filter(function (s) { return s['星曜名称'] === id })
    const star = (cat ? list.find(function (s) { return s['星曜分类'] === cat }) : null) || list[0]
    if (!star) throw new Error('missing')
  /* 引号统一（[] → 「」 → ' '）：统一在入口处做，见 normalizeQuotes */
    state.star = normalizeQuotes(star)
    state.status = 'ready'
  } catch (e) {
    if (e && e.message === 'missing') {
      state.status = 'missing'
    } else {
      state.status = 'error'
      state.error = '资料加载失败，请检查网络后重试'
    }
  }
}

onMounted(function () {
  load(false)
  window.addEventListener('resize', syncSheetScroll)
  installSwipeGuard()
})

/* 路由参数 / query 变化时重载：vue-router 复用同一组件实例，不会重走 onMounted */
watch(
  function () { return route.fullPath },
  function (nv, ov) {
    /* 换星先把牌组翻回第一张，否则上一颗星的牌位会落到新牌组上 */
    deckIndex.value = 0
    deckDir.value = 1
    coreIndex.value = 0
    coreDir.value = 1
    if (nv && nv !== ov) load(true)
  }
)

/* 头卡与分节 */
const star = computed(function () {
  return state.star || {}
})

/* 吸顶头卡：position:fixed 脱离文档流，.st-body 用 paddingTop 按 ResizeObserver 高度补齐占位 */
const headEl = ref(null)
const headH = ref(0)
const bodyPad = computed(function () {
  return headH.value ? headH.value + 12 + 'px' : ''
})

let headRo = null
watch(headEl, function (rawEl) {
  if (headRo) {
    headRo.disconnect()
    headRo = null
  }
  /* 同 asElement：ref 万一是数组 / 非元素，别把非法值喂给 ResizeObserver */
  const el = asElement(rawEl)
  if (!el) {
    headH.value = 0
    return
  }
  headRo = new ResizeObserver(function (entries) {
    const en = entries[0]
    headH.value = Math.round(
      en.borderBoxSize && en.borderBoxSize.length ? en.borderBoxSize[0].blockSize : el.offsetHeight
    )
  })
  headRo.observe(el)
})

const navTitle = computed(function () {
  return state.status === 'ready' && star.value['星曜名称']
    ? String(star.value['星曜名称'])
    : '星曜详解'
})

/** 十二宫含义键名：同时作分节折叠 key 与弹窗眉题前缀；界面标题显示为「落宫含义」 */
const PALACE_KEY = '十二宫含义'

/** 分节标题展示名：只改展示层，数据键名 / 折叠 key / 逻辑判断一律沿用原字段名 */
const SEC_TITLE_ALIAS = {
  象征对象与代表事项: '星象简介',
  十二宫含义: '落宫含义',
}

function secTitle(k) {
  return SEC_TITLE_ALIAS[k] || k
}

/** 核心含义独立渲染成条目列表，键名同时作弹窗眉题 */
const CORE_KEY = '核心含义'

/** 星曜卡标题位字段（已在头卡展示，分节不再重复） */
const STAR_TITLE_KEYS = ['星曜名称', '星曜分类', '五行属性', '数据完整性']

/** 分节前置次序：象征对象与核心含义提到前面，其余字段维持典籍原序 */
const SEC_LEAD = ['象征对象与代表事项', '核心含义']

/** 三方四正：条目按「有无格局正名」分成 named / plain，两路最终合成一副牌（patternDeck） */
const PATTERN_KEY = '三方四正'

/** 稀疏星说明文案：按数据完整性给一句能交代「为什么没正文」的话。 */
function sparseDetailText(q) {
  const t = String(q || '')
  if (t === '仅存安星信息') return '典籍仅载此星的安星之法，未录星性释义。可参看同级别星曜的论述。'
  if (t === '仅存星名') return '典籍仅存星名，未录星性与宫位释义。'
  return '典籍暂无此星的详细记载。'
}

/** 过滤空字符串 / 空数组 / 空对象字段，避免页面出现一排空分节 */
function hasContent(v) {
  if (v === null || v === undefined || v === '') return false
  if (Array.isArray(v)) return v.length > 0
  if (typeof v === 'object') return Object.keys(v).length > 0
  return true
}

const sections = computed(function () {
  const s = star.value
  if (!s || !Object.keys(s).length) return []
  const list = Object.keys(s)
    .filter(function (k) {
      return STAR_TITLE_KEYS.indexOf(k) === -1 && k.charAt(0) !== '_' && hasContent(s[k])
    })
    .map(function (k) {
      const v = s[k]
      const clauses = typeof v === 'string' ? clausesOf(v) : []
      const isPat = k === PATTERN_KEY && Array.isArray(v)
      return {
        key: k,
        value: v,
        /* 条款只在字符串分节预解析一次，模板不再逐次拆行 */
        clauses: clauses,
        /* 核心含义的列表项：有标签按标签归一条，无标签逐段成条（见 coreItemsOf） */
        core: k === CORE_KEY && clauses.length ? coreItemsOf(clauses) : [],
        /* 三方四正分两路：有正名的按格名归并去重，无正名的只留组合题眼与原文；
           两路最终都进同一副牌（patternDeck） */
        /* 保留 patternGroups 作展示层兜底，兼容可能混入的同格异名条目 */
        named: isPat ? patternGroups(v.filter(function (it) { return !!glossOf(it) })) : [],
        plain: isPat ? v.filter(function (it) { return !glossOf(it) }) : [],
      }
    })
  /* 稳定排序：只把 SEC_LEAD 里的两节提到前面，其余字段顺序不动 */
  return list.sort(function (a, b) {
    const ra = SEC_LEAD.indexOf(a.key)
    const rb = SEC_LEAD.indexOf(b.key)
    return (ra === -1 ? SEC_LEAD.length : ra) - (rb === -1 ? SEC_LEAD.length : rb)
  })
})

/* 通用值渲染 */
function textOf(v) {
  if (v === null || v === undefined) return ''
  if (typeof v === 'string') return v
  if (typeof v === 'number' || typeof v === 'boolean') return String(v)
  if (Array.isArray(v)) return v.map(textOf).join('\n')
  return Object.keys(v).map(function (k) { return k + '：' + textOf(v[k]) }).join('\n')
}

/** 标点规范化（仅展示层）：分号统一为句号，「（…）：」残缺组合改为「（…）。」 */
function dotify(s) {
  const t = String(s === null || s === undefined ? '' : s)
    .replace(/[；;]/g, '。')
    .replace(/[）)]\s*[:：]\s*/g, '）。')
    /* 组合句尾已带句号、拼接处再补一个时会出「贪狼。。午为」，压回单个 */
    .replace(/。{2,}/g, '。')
  /* 截断可能留下未闭合开括号，补全成完整括注 */
  return closeBrackets(t)
}

/** 未闭合开括号补全：自右向左逐层处理，兼容嵌套残句 */
function closeBrackets(s) {
  let out = s
  let prev = ''
  while (out !== prev) {
    prev = out
    out = out.replace(/[（(]([^）)]*)$/, '\u2009（$1）')
  }
  return out
}

/** 按 \n 拆行（段落感的最小单元） */
function linesOf(v) {
  return textOf(v).split('\n').map(function (t) { return t.trim() }).filter(Boolean)
}

/** 段落体：拆行 + 提取句首「外貌：」类短标签（≤8 字）为鎏金小注 */
function parasOf(v) {
  return linesOf(v).map(function (line) {
    const m = line.match(/^([^：:]{1,8})[:：]\s*(.*)$/)
    if (m && m[2]) return { label: m[1], text: m[2], dim: isDimValue(line) }
    return { label: '', text: line, dim: isDimValue(line) }
  })
}

function isDimValue(v) {
  return typeof v === 'string' && v.indexOf('文档未提及') !== -1
}

/** 整值为占位（「文档未提及」「无」）时改印破折号；句中含占位词的仍原文显示并压暗 */
function isBlankText(v) {
  const t = String(v === null || v === undefined ? '' : v).trim()
  return t === '文档未提及' || t === '无' || t === ''
}

/** 「化气 / 带气」键值读作「化气为 X」「带气为 X」，故这两行不印冒号而接「为」 */
const QI_PREFIX = { 化气: '化气为', 带气: '带气为' }

/** 该行是否按「键 + 为 + 值」体例排（值为空占位时仍走「键：—」） */
function isQiLine(k, v) {
  return !!QI_PREFIX[k] && !isBlankText(v)
}

/** 值：剥掉补足的「化气为 / 带气为」前缀，只留字面（原本就带前缀的原样剥） */
function symValue(k, v) {
  const pre = QI_PREFIX[k]
  if (!pre) return v
  const t = String(v).trim()
  return t.indexOf(pre) === 0 ? t.slice(pre.length) : t
}

/** 条款整理：同标签聚成一题（题序按首次出现），无标签行单列为引文段；单条款且题名为星曜名时不立题 */
function clausesOf(v) {
  const groups = []
  const seen = []
  parasOf(v).forEach(function (pp) {
    const key = pp.label || ''
    const at = seen.indexOf(key)
    const para = { text: pp.text, dim: pp.dim }
    if (at === -1) {
      seen.push(key)
      groups.push({ label: pp.label, paras: [para] })
    } else {
      groups[at].paras.push(para)
    }
  })
  const selfName = String(star.value['星曜名称'] || '')
  groups.forEach(function (g) {
    g.title = !!g.label && !(groups.length === 1 && g.label === selfName)
    g.paras.forEach(function (para) {
      para.lines = sentencesOf(para.text)
    })
  })
  return groups
}

/** 句读整理：长段按分号（无分号则按句号，≥50 字且 ≥2 句）拆成要点行，行尾补句号 */
function sentencesOf(text) {
  const t = String(text || '').trim()
  if (!t) return ['暂无记载']
  if (/[；;]/.test(t)) {
    if (t.length < 40) return [dotify(t)]
    const parts = t.split(/[；;]/)
    const tail = parts.pop()
    const out = parts.map(function (x) { return x.trim() + '。' }).filter(function (x) { return x !== '。' })
    if (tail.trim()) out.push(dotify(tail.trim()))
    return out.length ? out : [dotify(t)]
  }
  if (t.length < 50) return [dotify(t)]
  const segs = t.split('。').map(function (s) { return s.trim() }).filter(Boolean)
  if (segs.length < 2) return [dotify(t)]
  return segs.map(function (s) { return dotify(s) + '。' })
}

/** 立题的条款数（「N 则」计数；不足两条不标数，避免孤零零一个「1 则」） */
function titleCount(clauses) {
  return clauses.filter(function (c) { return c.title }).length
}

/* 核心含义：数据为「外貌：… / 性格：…」多行字符串，收成「一行一则」；
 * 有标签按标签归并，无标签逐段成则 */
function coreItemsOf(clauses) {
  const out = []
  clauses.forEach(function (g) {
    if (g.label) {
      out.push({
        label: g.label,
        paras: g.paras,
        dim: g.paras.every(function (p) { return p.dim }),
        brief: briefOf(g.paras),
      })
    } else {
      /* 无标签段落不硬凑标题，牌面 / 弹窗只铺正文 */
      g.paras.forEach(function (p) {
        out.push({
          paras: [p],
          dim: p.dim,
          brief: briefOf([p]),
        })
      })
    }
  })
  return out
}

/** 行内摘要：取首段首句，去句末分号后截 34 字 —— 只作扫描线索，全文在弹窗。 */
function briefOf(paras) {
  const line = (paras[0] && paras[0].lines && paras[0].lines[0]) || ''
  const t = String(line).trim().replace(/[；;]$/, '')
  return t.length > 34 ? t.slice(0, 34) + '…' : t
}

/** 五行主属性：取五行属性文案里首个 金/木/水/火/土（驱动星名取色，与主页同口径） */
function wuxingKey(s) {
  const m = String((s && s['五行属性']) || '').match(/[金木水火土]/)
  return m ? m[0] : ''
}

/** 星徽字：星曜名首字（兜底「星」） */
function glyphOf(s) {
  const n = String((s && s['星曜名称']) || '')
  return n.charAt(0) || '星'
}

/** 分节图标：24 网格线稿，按小尺寸可辨挑选形状；字段未收录时回落第一枚 */
const SEC_ICONS = {
  /* 书签 */
  核心含义: [
    'M4.6 3.2h14.8v17.8l-7.4-4.8-7.4 4.8z',
  ],
  /* 六边晶体 */
  象征对象与代表事项: [
    'M12 2.8 20.4 7.8v8.4L12 21.2 3.6 16.2V7.8z',
  ],
  /* 四宫格 */
  十二宫含义: [
    'M3.6 3.6h6.8v6.8H3.6z',
    'M13.6 3.6h6.8v6.8h-6.8z',
    'M13.6 13.6h6.8v6.8h-6.8z',
    'M3.6 13.6h6.8v6.8H3.6z',
  ],
  /* 菱形 + 中心十字：四正方位 */
  三方四正: [
    'M12 2.8 21.2 12 12 21.2 2.8 12z',
    'M12 7v10M7 12h10',
  ],
}

function iconPaths(key) {
  return SEC_ICONS[key] || SEC_ICONS['核心含义']
}

/* 分类文案整备：下划线转空格，压缩连续空白 */
function prettyCat(raw) {
  return String(raw || '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim()
}

function isObjectArray(v) {
  return Array.isArray(v) && v.length > 0 && v[0] !== null && typeof v[0] === 'object'
}

/* 分节折叠状态：默认全部展开（undefined ≠ false），键为字段名 */
const secState = ref({})

function isOpenSec(key) {
  return secState.value[key] !== false
}

function toggleSec(key) {
  secState.value[key] = !isOpenSec(key)
}

/** 十二宫正文分组：按「标签：」拆成「题 + 文」，标签放宽到 14 字；无标签段落各自成段不归并 */
function palaceGroupsOf(v) {
  const groups = []
  const seen = []
  String(v || '')
    .split('\n')
    .map(function (t) { return t.trim() })
    .filter(Boolean)
    .forEach(function (line) {
      const m = line.match(/^([^：:]{1,14})[：:]\s*(.+)$/)
      const label = m ? m[1].trim() : ''
      const body = m ? m[2].trim() : line
      const para = { text: body, lines: sentencesOf(body), dim: isDimValue(body) }
      const at = label ? seen.indexOf(label) : -1
      if (at !== -1) {
        groups[at].paras.push(para)
        return
      }
      seen.push(label)
      groups.push({ label: label, title: !!label, paras: [para] })
    })
  return groups
}

const palaceGroups = computed(function () {
  const list = star.value[PALACE_KEY]
  if (!Array.isArray(list)) return []
  return list.map(function (p) { return palaceGroupsOf(p && p['含义']) })
})

/** 格内无障碍提示：首则的题 + 开头几十字（格面只放宫名，全文在弹窗） */
function palaceBrief(pi) {
  const gs = palaceGroups.value[pi]
  if (!gs || !gs.length) return ''
  const first = gs[0]
  const t = String((first.paras[0] && first.paras[0].text) || '')
  if (!t) return ''
  const head = first.label ? first.label + ' · ' : ''
  return head + (t.length > 28 ? t.slice(0, 28) + '…' : t)
}

function palaceEmpty(pi) {
  return !(palaceGroups.value[pi] || []).length
}

/* 对象数组条目（十二宫宫格标题） */
/** 条目标题键优先级：宫位 → 星曜组合 → 首键 */
const ITEM_TITLE_KEYS = ['宫位', '星曜组合']

function itemTitleKey(item) {
  for (const k of ITEM_TITLE_KEYS) {
    if (k in item) return k
  }
  return Object.keys(item)[0]
}

function itemTitle(item) {
  return textOf(item[itemTitleKey(item)]) || '详情'
}

/* 三方四正：有正名的格局与「其余会照」合成一副牌，牌面固定高、正文封行，点牌开弹窗读全文 */
const pattern = ref(null)

/* 十二宫弹窗自绘滚动条：只在正文真的超屏时出现，随滚动同步滑块位置 */
const sheetBody = ref(null)
const sheetScrollable = ref(false)
const sheetRailStyle = ref({})
const sheetThumbStyle = ref({})

const patternDeck = computed(function () {
  const sec = sections.value.find(function (s) { return s.key === PATTERN_KEY })
  if (!sec) return []
  const out = []
  ;(sec.named || []).forEach(function (g, gi) {
    const title = dotify((g.names || [])[0]) || '格局释义'
    out.push({
      key: 'n' + gi,
      rank: String(out.length + 1).padStart(2, '0'),
      title: title,
      sub: (g.names || []).slice(1).map(dotify).join(' · '),
      body: cardBodyOf(g),
      kind: 'named',
      group: g,
      index: gi,
    })
  })
  ;(sec.plain || []).forEach(function (it, pi) {
    const title = dotify(noteTitle(it) || noteHead(it))
    out.push({
      key: 'p' + pi,
      rank: String(out.length + 1).padStart(2, '0'),
      title: title,
      sub: '',
      body: dotify(noteText(it)),
      kind: 'plain',
      item: it,
      index: pi,
    })
  })
  return out
})

/** 同格多条并成一张牌的正文：去重复段，短组合作题眼补在正文前 */
function cardBodyOf(group) {
  const out = []
  ;(group.items || []).forEach(function (it) {
    const combo = comboText(it)
    const expl = explText(it)
    let t = dotify(expl || combo)
    if (!t) return
    if (combo && combo.length <= 18 && normText(expl).indexOf(normText(combo)) !== 0) {
      /* 拼接后再整体过一遍 dotify：组合句尾常已带句号，直接相加会出「。。」 */
      t = dotify(combo + '。' + expl)
    }
    if (out.some(function (x) { return normText(x) === normText(t) })) return
    out.push(t)
  })
  return out.join('\n')
}

/** 左右切牌：到头即止（不循环），方向写进 deckDir 驱动不同的滑入动画 */
function goDeck(delta) {
  const n = patternDeck.value.length
  if (!n) return
  deckDir.value = delta > 0 ? 1 : -1
  deckIndex.value = Math.max(0, Math.min(n - 1, deckIndex.value + delta))
}

/** 点牌看全文：沿用原格局弹窗 / 其余会照弹窗，牌面省略的原文在弹窗补齐 */
function openDeckCard(card) {
  if (!card) return
  if (card.kind === 'plain') openNote(card.item, card.index)
  else openPattern(PATTERN_KEY, card.index, card.group)
}

/** 仅当正文被截断（「全文」可见）时点牌才开弹窗，避免弹出与牌面一字不差的内容 */
function onDeckCardClick(card) {
  if (!deckOverflow.value) return
  openDeckCard(card)
}

function onCoreCardClick(card) {
  if (!coreOverflow.value) return
  openClause(card.item, card.index)
}

/* 核心含义牌组：单张扑克牌 + 左右切牌，牌面固定高、正文封行，点牌开弹窗读全文 */
const coreDeck = computed(function () {
  const sec = sections.value.find(function (s) { return s.key === CORE_KEY })
  if (!sec || !sec.core.length) return []
  const cards = sec.core.map(function (it, i) {
    return {
      key: 'c' + i,
      rank: '',
      /* 只有数据自带标签才是真标题，无标签条目标题留空 */
      title: it.label ? dotify(it.label) : '',
      body: coreBodyOf(it),
      item: it,
      index: i,
    }
  })
  /* 有标题的排前、无标题的排后，序号按展示顺序重编 */
  const ordered = cards
    .filter(function (c) { return !!c.title })
    .concat(cards.filter(function (c) { return !c.title }))
  ordered.forEach(function (c, i) {
    c.rank = String(i + 1).padStart(2, '0')
  })
  return ordered
})

/** 牌面正文：每两句收成一段，以 \n 分隔供 paintBody 拆分；超长由 .st-play-body 行数钳制 */
function coreBodyOf(it) {
  const paras = []
  ;(it.paras || []).forEach(function (p) {
    const lines = (p.lines || []).filter(Boolean)
    for (let i = 0; i < lines.length; i += 2) {
      paras.push(lines.slice(i, i + 2).join(''))
    }
  })
  return dotify(paras.join('\n'))
}

/** 短正文判定：单行且不超 12 字时牌面正文居中，多段或长文仍两端对齐 */
function isShortBodyText(s) {
  const t = String(s === null || s === undefined ? '' : s).trim()
  return !!t && t.indexOf('\n') === -1 && t.length <= 12
}

/** 左右切含义牌：到头即止（不循环），方向写进 coreDir 驱动滑入方向 */
function goCore(delta) {
  const n = coreDeck.value.length
  if (!n) return
  coreDir.value = delta > 0 ? 1 : -1
  coreIndex.value = Math.max(0, Math.min(n - 1, coreIndex.value + delta))
}

/* 「全文」按是否截断显隐：正文未超可见高度时隐藏，按钮用 visibility 保位避免布局抖动 */
const deckBodyEl = ref(null)
const coreBodyEl = ref(null)
const deckOverflow = ref(false)
const coreOverflow = ref(false)

/** v-for 内的模板 ref 会被赋成数组，这里统一收敛成单个 Element，非元素返回 null */
function asElement(v) {
  const el = Array.isArray(v) ? v[0] : v
  return el && el.nodeType === 1 ? el : null
}

function isClamped(rawEl) {
  const el = asElement(rawEl)
  if (!el) return false
  const cs = getComputedStyle(el)
  /* clientHeight 会被 flex:1 撑大，需临时解除 flex / clamp 量自然高度再还原 */
  const lh = parseFloat(cs.lineHeight) || 16
  const clamp = parseInt(cs.getPropertyValue('-webkit-line-clamp'), 10) || 0
  const limit = clamp > 0 ? lh * clamp : el.clientHeight
  const prev = el.getAttribute('style') || ''
  el.style.setProperty('flex', 'none')
  el.style.setProperty('height', 'auto')
  el.style.setProperty('display', 'block')
  el.style.setProperty('-webkit-line-clamp', 'unset')
  el.style.setProperty('overflow', 'visible')
  const full = el.scrollHeight
  el.setAttribute('style', prev)
  return full > limit + 1
}

/* 不挂 ResizeObserver：isClamped 临时改 style 会触发 RO 回调形成测量重入 */

/** 当前牌的全文（截字的数据源；coreDeck[].body 本身保持全文不动） */
const deckFullBody = computed(function () {
  const c = patternDeck.value[deckIndex.value]
  return c ? c.body : ''
})
const coreFullBody = computed(function () {
  const c = coreDeck.value[coreIndex.value]
  return c ? c.body : ''
})

/** 牌面正文按 \n 拆成独立段落节点；dataset 记录当前全文，避免测量重入时重建 */
function paintBody(el, text) {
  const full = String(text || '')
  if (el.dataset.bodyValue === full) return
  el.dataset.bodyValue = full
  while (el.firstChild) el.removeChild(el.firstChild)
  full.split('\n').forEach(function (seg) {
    const t = seg.trim()
    if (!t) return
    const span = document.createElement('span')
    span.className = 'st-body-para'
    if (SCOPE_ID) span.setAttribute(SCOPE_ID, '')
    span.textContent = t
    el.appendChild(span)
  })
}

/** 按卡牌高度截字：二分找最长可容纳前缀，尾部补「…」；只改当前 DOM 文本 */
function trimBodyToBox(el, kind) {
  if (!el) return
  const full = kind === 'core' ? coreFullBody.value : deckFullBody.value
  if (!full) return
  if (el.scrollHeight <= el.clientHeight + 1) {
    /* 装得下：确保 DOM 是全文（兜底 Vue 未重铺的边缘时序） */
    paintBody(el, full)
    return
  }
  let lo = 1
  let hi = full.length
  let best = 0
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    const cand = full.slice(0, mid).replace(/[\s。；;，,、：:」』）)]+$/, '') + '…'
    paintBody(el, cand)
    if (el.scrollHeight <= el.clientHeight + 1) {
      best = mid
      lo = mid + 1
    } else {
      hi = mid - 1
    }
  }
  const kept = full.slice(0, best).replace(/[\s。；;，,、：:」』）)]+$/, '') + '…'
  paintBody(el, best > 0 ? kept : '…')
}

function observeBody(rawEl, kind) {
  const target = kind === 'core' ? coreOverflow : deckOverflow
  /* 先过 asElement：v-for 内的 ref 是数组，且切牌重建期可能拿到 null */
  const el = asElement(rawEl)
  if (!el) return
  /* 首帧未布局（clientHeight=0）时先藏正文，下一帧量好再截再显示，避免闪全文 */
  if (el.clientHeight <= 1) {
    el.classList.add('is-trim-pending')
    scheduleTrimRetry()
    return
  }
  el.classList.remove('is-trim-pending')
  trimRetryCount = 0
  const full = kind === 'core' ? coreFullBody.value : deckFullBody.value
  /* 量溢前必须复位全文，否则重入时量到截断文本会误判「全文」按钮 */
  paintBody(el, full)
  /* 先在全文状态下判溢出（决定「全文」按钮显隐），再做截字 */
  target.value = isClamped(el)
  trimBodyToBox(el, kind)
}

/* 未布局时用 rAF 重试，最多 60 帧，避免折叠等长期隐藏时无限重试 */
let trimRetryRaf = 0
let trimRetryCount = 0
function scheduleTrimRetry() {
  if (trimRetryRaf || trimRetryCount > 60) return
  trimRetryRaf = requestAnimationFrame(function () {
    trimRetryRaf = 0
    trimRetryCount += 1
    refreshDeckOverflow()
  })
}
/* 函数式 ref：元素挂载同一帧就地测高截字，避免先显示全文再闪成「…」 */
function bindDeckBody(el) {
  deckBodyEl.value = el
  if (el) observeBody(el, 'deck')
}

function bindCoreBody(el) {
  coreBodyEl.value = el
  if (el) observeBody(el, 'core')
}

/* mode="out-in" 下 nextTick 可能量到旧卡，改由 Transition @after-enter 触发重测 */
function refreshDeckOverflow() {
  observeBody(deckBodyEl.value, 'deck')
  observeBody(coreBodyEl.value, 'core')
}

/* 兜底：非过渡路径（首屏渲染 / 折叠展开）也补一次测量 */
watch([deckIndex, coreIndex], function () {
  nextTick(refreshDeckOverflow)
})

/* onUpdated 在绘制前触发，可就地截字，避免进牌动画期间先露全文；observeBody 幂等 */
onUpdated(function () {
  refreshDeckOverflow()
})

/** 格局名（占位值不算，返空由组合文案兜底标题） */
function glossOf(item) {
  const v = item && item['格局名称']
  if (typeof v !== 'string' || !v || v.indexOf('文档未提及') !== -1) return ''
  return v.trim()
}

function comboText(item) {
  const v = item && item['星曜组合']
  return typeof v === 'string' ? v.trim() : ''
}

/** 星曜组合按「＋」拆成小签：≥2 段才拆；单段长句（如「子午卯酉四败桃花宫与桃花犯主」）
 *  仍作正文行铺开，签里塞半句话比不拆更难读。签尾句读抹掉（「七杀。」→「七杀」）。 */
function comboChips(item) {
  const t = comboText(item)
  if (!t) return []
  const parts = t
    .split(/[＋+]/)
    .map(function (s) { return s.trim().replace(/[。；;，,、]+$/, '') })
    .filter(Boolean)
  return parts.length >= 2 ? parts : []
}

/** 格局名别名拆分：兼容「／」与「或」两种连接符；「或」仅在每段都以「格」收尾时才拆 */
function glossSegs(g) {
  const t = String(g || '').trim()
  if (!t) return []
  if (t.indexOf('／') !== -1 || t.indexOf('/') !== -1) {
    return t.split(/[／/]/).map(function (s) { return s.trim() }).filter(Boolean)
  }
  const orSegs = t.split('或').map(function (s) { return s.trim() }).filter(Boolean)
  const allGe = orSegs.length > 1 && orSegs.every(function (s) { return s.charAt(s.length - 1) === '格' })
  return allGe ? orSegs : [t]
}

/** 格局名的比对键：抹标点、去首尾「格」字 —— 「君臣庆会格」与「君臣庆会」是同一个格；
 *  「七杀朝斗」与「七杀朝斗格」同理。只用于判重，不参与展示。 */
function patKey(seg) {
  return normText(seg).replace(/^格+/, '').replace(/格+$/, '')
}

/** 格局归并：按正名归组，别名为子集的组并入宿主；同组多条正文全保留 */
function patternGroups(list) {
  const groups = []
  const primaryMap = new Map()
  list.forEach(function (it) {
    const segs = glossSegs(glossOf(it))
    const keys = segs.map(patKey).filter(Boolean)
    if (!keys.length) return
    let g = primaryMap.get(keys[0])
    if (!g) {
      g = { names: [], seen: {}, keys: {}, items: [] }
      groups.push(g)
      primaryMap.set(keys[0], g)
    }
    /* 别名按比对键去重，避免格面副行出现「同名 · 同名」 */
    segs.forEach(function (s) {
      const k = patKey(s) || s
      if (!g.seen[k]) { g.seen[k] = 1; g.names.push(s) }
    })
    keys.forEach(function (k) { g.keys[k] = 1 })
    g.items.push(it)
  })
  /* ② 子集并入：宿主须排在前面，避免把先出现的格搬进后面的组里 */
  groups.forEach(function (g, gi) {
    if (g.absorbed) return
    const own = Object.keys(g.keys)
    for (let hi = 0; hi < gi; hi++) {
      const host = groups[hi]
      if (host.absorbed) continue
      if (!own.every(function (k) { return host.keys[k] })) continue
      g.names.forEach(function (s) {
        const k = patKey(s) || s
        if (!host.seen[k]) { host.seen[k] = 1; host.names.push(s) }
      })
      own.forEach(function (k) { host.keys[k] = 1 })
      host.items = host.items.concat(g.items)
      g.absorbed = true
      break
    }
  })
  return groups.filter(function (g) { return !g.absorbed })
}

/** 去标点空白的比较键（判重时用，不参与展示） */
function normText(s) {
  return String(s || '').replace(/[\s。；;，,、：:「」『』（）()【】[\]']+/g, '')
}

/** 格局解释：剥掉开头与「星曜组合」重复的题头，按去标点字符逐字比对；剥空则退回原文 */
function explText(item) {
  const raw = String((item && item['格局解释']) || '').trim()
  if (!raw) return ''
  const rest = dropLeadText(raw, comboText(item))
  return rest || raw
}

/** 剥掉正文开头与 lead 重复的题头（去标点逐字比对），返回剩下的正文；不匹配或剥空返 ''。
 *  数据体例是「组合：释义」——「化权：可操权柄…」，组合已单独展示时正文不必再说一遍。 */
function dropLeadText(raw, lead) {
  const key = normText(lead)
  const text = String(raw || '').trim()
  if (!key || normText(text).indexOf(key) !== 0) return ''
  /* 定位切点：按「有效字符」（非标点、非括号）累计到 key 的长度，回到原文下标切 */
  let acc = 0
  let i = 0
  while (i < text.length && acc < key.length) {
    if (normText(text.charAt(i))) acc++
    i++
  }
  /* 切点常落在右括号 / 右引号前，右收尾符一并剥掉；剥完只剩标点则视为无正文 */
  const rest = text.slice(i).replace(/^[）)\]】」』']*[：:，,。；;、\s]+/, '')
  return normText(rest) ? rest : ''
}

/* 其余会照（无格局正名的条目）：只有组合与解释，独立成卡与全文弹窗 */

/** 卡面题：组合够短（≤14 字）才立题，长句不切 */
function noteTitle(item) {
  const t = (comboText(item) || '').replace(/[。；;，,、\s]+$/, '')
  return t.length > 0 && t.length <= 14 ? dotify(t) : ''
}

/** 卡面正文：组合与解释重复时只留一份；解释更长时取解释并剥掉开头重复的题眼 */
function noteText(item) {
  const combo = comboText(item)
  const expl = String((item && item['格局解释']) || '').trim()
  if (!expl) return dotify(combo)
  if (normText(expl) === normText(combo)) return dotify(expl)
  if (expl.length >= combo.length) {
    const rest = dropLeadText(expl, combo)
    return dotify(rest || expl)
  }
  return dotify(combo)
}

/** 弹窗题：组合首句（长句截到 18 字），无组合时兜通用题 */
function noteHead(item) {
  const t = comboText(item)
  if (!t) return '会照要义'
  const head = t.split(/[，,。；;：:]/)[0].trim() || t
  return dotify(head.length > 18 ? head.slice(0, 18) + '…' : head)
}

/** 其余会照全文弹窗：与格局弹窗同骨架，但不列字段名 */
function openNote(item, i) {
  pattern.value = {
    kind: 'note',
    key: PATTERN_KEY,
    index: i,
    title: noteHead(item),
    bodyLabel: '',
    combo: '',
    chips: [],
    showCombo: false,
    lines: sentencesOf(noteText(item)),
    paras: [],
  }
}

/** 一格之内的一条释义；方位题仅当组合是短句时才给，与正文同文或首句过长都不给 */
function variantOf(item, title) {
  const combo = comboText(item)
  const chips = comboChips(item)
  const expl = explText(item)
  const sameText = !!combo && normText(combo) === normText(expl)
  const head = combo.split(/[，,。；;：:、]/)[0].trim()
  const label =
    !chips.length && !sameText && head && head.length <= 12 && normText(head) !== normText(title)
      ? dotify(head)
      : ''
  return {
    label: label,
    combo: dotify(combo),
    chips: chips.map(dotify),
    /* 题已说明方位时不再重复同一句组合（「寅申」+「寅申。」） */
    showCombo:
      chips.length > 0 ||
      (!!combo && !sameText && normText(combo) !== normText(title) && normText(head) !== normText(label)),
    lines: sentencesOf(expl),
  }
}

function openPattern(key, i, group) {
  /* 正名作标题，其余叫法落「亦名」小注；多条时弹窗分条展示 */
  const names = group.names || []
  const title = dotify(names[0] || '格局释义')
  const variants = []
  group.items.forEach(function (it) {
    const v = variantOf(it, title)
    const sign = normText(v.combo) + '|' + normText(v.lines.join(''))
    if (variants.some(function (o) { return o.sign === sign })) return
    v.sign = sign
    variants.push(v)
  })
  const one = variants.length === 1 ? variants[0] : null
  pattern.value = {
    kind: 'pattern',
    key: key,
    index: i,
    title: title,
    aliases: names.length > 1 ? names.slice(1).map(dotify) : [],
    bodyLabel: '格局解释',
    /* 组合与星曜签同走 dotify（源数据标点不变） */
    combo: one ? one.combo : '',
    chips: one ? one.chips : [],
    /* 组合块是否另列：有星曜签必列；与标题或释义同文则省，避免重复 */
    showCombo: one
      ? one.chips.length > 0 ||
        (!!one.combo && normText(one.combo) !== normText(title) && normText(one.combo) !== normText(one.lines.join('')))
      : false,
    lines: one ? one.lines : [],
    /* 多条同格：模板走分条分支 */
    variants: variants.length > 1 ? variants : null,
    paras: [],
  }
}

/** 核心含义条目弹窗：正文按原段落分组（段间 9px、段内行 3px） */
function openClause(item, i) {
  pattern.value = {
    kind: 'clause',
    key: CORE_KEY,
    index: i,
    /* 只有数据自带标签才作弹窗标题；无标签条目不硬凑，正文自明 */
    title: item.label ? dotify(item.label) : '',
    bodyLabel: '释义',
    combo: '',
    chips: [],
    showCombo: false,
    lines: [],
    paras: item.paras,
  }
}

/** 十二宫宫格弹窗：格面只放宫名，点格后按「题—文」铺开该宫全文 */
function openPalace(i, p) {
  pattern.value = {
    kind: 'palace',
    key: PALACE_KEY,
    index: i,
    title: itemTitle(p),
    bodyLabel: '宫位释义',
    combo: '',
    chips: [],
    showCombo: false,
    lines: [],
    paras: [],
    /* 分组体内每段带 lines（句读分行）与 dim（文档未提及一类降调） */
    groups: palaceGroups.value[i] || [],
  }
}

function closePattern() {
  pattern.value = null
}

/** 十二宫弹窗自绘滚动条：量可滚高度，超屏时同步轨道与滑块 */
function syncSheetScroll() {
  const el = sheetBody.value
  if (!el || !pattern.value || pattern.value.kind !== 'palace') {
    sheetScrollable.value = false
    return
  }
  const rest = el.scrollHeight - el.clientHeight
  if (rest <= 1) {
    sheetScrollable.value = false
    return
  }
  sheetScrollable.value = true

  const sheet = el.closest('.st-sheet')
  if (!sheet) return
  const sr = sheet.getBoundingClientRect()
  const br = el.getBoundingClientRect()
  const railH = Math.max(1, Math.round(br.height))
  const thumbH = Math.max(22, Math.round((railH * railH) / el.scrollHeight))
  const y = Math.round((Math.min(Math.max(el.scrollTop, 0), rest) / rest) * (railH - thumbH))
  sheetRailStyle.value = {
    top: Math.round(br.top - sr.top) + 'px',
    height: railH + 'px',
  }
  sheetThumbStyle.value = {
    height: thumbH + 'px',
    transform: 'translateY(' + y + 'px)',
  }
}

/* 背景滚动锁：html + body 双锁 overflow；body 用 fixed + 负 top 钉住视口（兼容 iOS Safari），关闭时按记录的 scrollY 还原 */
let lockedY = 0
let scrollLocked = false

function lockPageScroll() {
  if (scrollLocked) return
  scrollLocked = true
  lockedY = window.scrollY || document.documentElement.scrollTop || 0
  const html = document.documentElement
  const body = document.body
  html.style.overflow = 'hidden'
  body.style.overflow = 'hidden'
  body.style.position = 'fixed'
  body.style.top = -lockedY + 'px'
  body.style.left = '0'
  body.style.right = '0'
  body.style.width = '100%'
}

function unlockPageScroll() {
  if (!scrollLocked) return
  scrollLocked = false
  const html = document.documentElement
  const body = document.body
  html.style.overflow = ''
  body.style.overflow = ''
  body.style.position = ''
  body.style.top = ''
  body.style.left = ''
  body.style.right = ''
  body.style.width = ''
  /* 解锁后回到原位（body 曾被 fixed 顶出流量） */
  window.scrollTo(0, lockedY)
}

/** 弹窗开合：锁页面滚动 + Esc 关闭（内容超屏时只滚弹窗本体） */
function onSheetKey(e) {
  if (e.key === 'Escape') closePattern()
}

watch(pattern, function (val) {
  if (val) lockPageScroll()
  else unlockPageScroll()
  if (val) window.addEventListener('keydown', onSheetKey)
  else window.removeEventListener('keydown', onSheetKey)
  /* 弹窗 DOM 挂载后才有 clientHeight/scrollHeight，下一拍再量滚动条 */
  nextTick(syncSheetScroll)
})

onBeforeUnmount(function () {
  unlockPageScroll()
  window.removeEventListener('keydown', onSheetKey)
  window.removeEventListener('resize', syncSheetScroll)
  uninstallSwipeGuard()
  if (headRo) headRo.disconnect()
})

/* 手势返回拦截：压入哨兵历史记录，手势后退时补回使页面不动；导航返回时开限时放行窗口 */
let swipeGuardOn = false
let swipeGuardPassUntil = 0
let swipeGuardSteps = 0
let swipeGuardPop = null

function installSwipeGuard() {
  if (swipeGuardOn || !('ontouchstart' in window)) return
  swipeGuardOn = true
  history.pushState({ __stGuard: Date.now() }, '')
  swipeGuardPop = function (e) {
    const st = e.state || {}
    /* 落到别的路由即真实导航，放行流程走完须复位，否则后续手势会被误放行 */
    if (st.current && st.current !== route.fullPath) {
      swipeGuardPassUntil = 0
      swipeGuardSteps = 0
      return
    }
    if (swipeGuardOn && Date.now() < swipeGuardPassUntil && swipeGuardSteps < 6) {
      /* 返回按钮放行窗口内：仍是哨兵 / 本页记录 ⇒ 继续后退一步（自适应跳过残留） */
      swipeGuardSteps++
      setTimeout(function () { history.go(-1) }, 0)
      return
    }
    /* 手势 / 浏览器后退（或放行窗口已过期）：补回哨兵，历史栈复原，页面原地不动 */
    swipeGuardPassUntil = 0
    swipeGuardSteps = 0
    history.pushState({ __stGuard: Date.now() }, '')
  }
  window.addEventListener('popstate', swipeGuardPop)
}

function uninstallSwipeGuard() {
  if (!swipeGuardOn) return
  swipeGuardOn = false
  swipeGuardPassUntil = 0
  swipeGuardSteps = 0
  window.removeEventListener('popstate', swipeGuardPop)
  swipeGuardPop = null
}

/* 导航栏返回：开一个限时放行窗口，让守卫放行本页哨兵记录后正常后退 */
function goBack() {
  if (swipeGuardOn) {
    swipeGuardPassUntil = Date.now() + 1200
    swipeGuardSteps = 0
  }
  router.back()
}
</script>

<style scoped>
/* 页面骨架：fixed AppNav 用等高内距补偿 */
.star-page {
  min-height: 100vh;
  padding: calc(var(--qm-header-h, 54px) + env(safe-area-inset-top) + 4px) 14px 28px;
  font-family: 'Noto Serif SC', 'Songti SC', 'SimSun', serif;
  color: var(--qm-text-main, #efe7d6);
}

.st-body {
  position: relative;
  z-index: 1;
  max-width: 520px;
  margin: 0 auto;
}

/* 暗色太极氛围层：fixed 满屏居中，pointer-events:none；卡片半透明可透出 */
.st-taiji-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  display: grid;
  place-items: center;
  overflow: hidden;
  pointer-events: none;
}

.st-taiji-ring {
  width: min(680px, 95vmin);
  height: min(680px, 95vmin);
  opacity: 0.08;
  animation: stTaijiRotate 90s linear infinite;
  filter: drop-shadow(0 0 20px rgba(251, 191, 36, 0.3));
  will-change: transform;
}

.st-taiji-ring svg {
  width: 100%;
  height: 100%;
  display: block;
}

@keyframes stTaijiRotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* 亮色下太极环：石墨灰晕替代暗色金晕，透明度略降 */
html[data-theme='light'] .st-taiji-ring {
  opacity: 0.07;
  filter: drop-shadow(0 0 18px rgba(96, 92, 86, 0.17));
}

/* 通用卡片：半透明毛玻璃背景板，暗色太极层可从板下透出 */
.st-card {
  margin-bottom: 12px;
  padding: 13px 15px 15px;
  background: linear-gradient(
    168deg,
    rgba(227, 194, 126, 0.075),
    rgba(227, 194, 126, 0.03) 48%,
    rgba(227, 194, 126, 0.05)
  );
  border: 1px solid rgba(227, 194, 126, 0.34);
  border-radius: 5px;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.045),
    0 3px 10px rgba(0, 0, 0, 0.28);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  /* 卡片不逐张浮入：页面进出已由全局 page-forward / page-back 转场统一 */
}

/* 稀疏星说明卡：无正文的星用居中的阙文卡收口 */
.st-sparse {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 26px 20px 24px;
  text-align: center;
}

.st-sparse-seal {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  font-size: 16px;
  font-weight: 700;
  color: var(--qm-gold, #e3c27e);
  background: rgba(227, 194, 126, 0.07);
  border: 1px solid rgba(227, 194, 126, 0.4);
  border-radius: 3px;
}

.st-sparse-title {
  margin: 12px 0 0;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-indent: 0.14em;
  color: var(--qm-gold-bright, #f7e7be);
}

.st-sparse-text {
  max-width: 280px;
  margin: 8px 0 0;
  font-size: 11.5px;
  line-height: 1.75;
  color: var(--qm-text-label, #655c4c);
}

html[data-theme='light'] .st-sparse-seal {
  color: var(--qm-gold, #6f6a62);
  background: rgba(96, 92, 86, 0.07);
  border-color: rgba(96, 92, 86, 0.28);
}

/* 信息头卡：fixed 钉在导航下缘、横向通栏；不用 sticky 因 .app-root overflow-x 会使其失效 */
.st-head {
  position: fixed;
  top: calc(var(--qm-header-h, 54px) + env(safe-area-inset-top));
  left: 0;
  right: 0;
  z-index: 10;
  margin: 0;
  /* 标题背景框比卡牌略高一点，金色留白撑出框感 */
  padding: 14px 15px;
  /* 背景框半透明：金色顶部渐变 + 墨底玻璃（透出太极层），blur 保滚动可读性 */
  background:
    linear-gradient(
      180deg,
      rgba(227, 194, 126, 0.15) 0%,
      rgba(227, 194, 126, 0.055) 58%,
      rgba(227, 194, 126, 0) 100%
    ),
    rgba(14, 19, 29, 0.72);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-radius: 0;
  border-top: none;
  border-left: none;
  border-right: none;
  /* 下缘金线是标题框与卡牌板的分界，比卡牌描边略重一档 */
  border-bottom: 1px solid rgba(227, 194, 126, 0.38);
  box-shadow:
    inset 0 1px 0 rgba(227, 194, 126, 0.2),
    0 8px 22px rgba(0, 0, 0, 0.42);
}

/* 信息头卡：星徽 + 名称 */
.st-head-row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.st-glyph {
  position: relative;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  font-family: 'STXinwei', 'Noto Serif SC', serif;
  font-size: 26px;
  font-weight: 700;
  color: var(--wx, #e3c27e);
  background: radial-gradient(circle at 50% 36%, var(--wx-soft, rgba(227, 194, 126, 0.2)), rgba(0, 0, 0, 0.14));
  border: 1px solid var(--wx-soft, rgba(227, 194, 126, 0.4));
  border-radius: 50%;
  /* 与标题背景框同调的柔光，让章在框内浮起一层 */
  box-shadow: 0 0 18px rgba(227, 194, 126, 0.1);
}

/* 内环：双环章 */
.st-glyph::after {
  content: '';
  position: absolute;
  inset: 3px;
  border: 1px solid var(--wx-soft, rgba(227, 194, 126, 0.26));
  border-radius: 50%;
}

.st-head-main {
  flex: 1;
  min-width: 0;
}

.st-name {
  margin: 0;
  font-size: 24px;
  font-weight: 900;
  letter-spacing: 0.08em;
  background: linear-gradient(180deg, var(--wx-bright, #f7e7be) 0%, var(--wx, #e3c27e) 52%, var(--wx-deep, #c9a34d) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.st-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.st-badge {
  padding: 2px 8px;
  font-size: 10px;
  letter-spacing: 0.05em;
  color: var(--qm-gold, #e3c27e);
  border: 1px solid var(--qm-cell-border, rgba(227, 194, 126, 0.2));
  border-radius: 4px;
  white-space: nowrap;
}

/* 分节头：图标 + 标题 + 计数，可折叠时整行是按钮 */
.st-sec-head {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  margin: 0;
  padding: 0 0 9px;
  font-family: inherit;
  text-align: left;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--qm-cell-border, rgba(227, 194, 126, 0.13));
  -webkit-tap-highlight-color: transparent;
}

.st-sec-head.is-toggle {
  cursor: pointer;
}

/* 分节图标：16px 线稿，光学校正到首字视觉中线 */
.st-sec-icon {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  margin-top: -0.5px;
  color: var(--qm-gold, #e3c27e);
  opacity: 1;
}

.st-sec-title {
  flex: 0 1 auto;
  min-width: 0;
  font-size: 13.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--qm-gold-bright, #f7e7be);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.st-sec-count {
  flex: 0 0 auto;
  font-size: 11px;
  letter-spacing: 0.06em;
  color: var(--qm-text-label, #655c4c);
}

/* 无折叠箭头的分节：计数贴右缘取淡金 */
.st-sec-count.is-end {
  margin-left: auto;
  color: rgba(227, 194, 126, 0.52);
}

/* 引文段若排在条款之后（数据首行带题、后有总述），同样需要条间留白 */
.st-clause + .st-lead {
  margin-top: 16px;
}

.st-arrow {
  flex: 0 0 auto;
  margin-left: auto;
  color: var(--qm-text-label, #655c4c);
  transition: transform 0.25s ease;
}

.st-sec-head.is-closed .st-arrow {
  transform: rotate(-90deg);
}

/* 段落体：正文行 + 句首鎏金小注 */
.st-para {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.82;
  letter-spacing: 0.02em;
  color: var(--qm-text-main, #efe7d6);
  text-align: justify;
  overflow-wrap: anywhere;
}

.st-para + .st-para {
  margin-top: 9px;
}

.st-para-label {
  margin-right: 1px;
  font-weight: 700;
  color: var(--qm-gold, #e3c27e);
}

.st-para-label::after {
  content: '：';
  opacity: 0.75;
}

/* 「化气 / 带气」：键名后接「为」，读作「化气为尊」「带气为闷」 */
.st-para-label.is-qi::after {
  content: '为';
}

/* 化气 / 带气整句同色同重，统一鎏金 */
.st-para-value.is-qi {
  color: var(--qm-gold, #e3c27e);
  font-weight: 700;
}

/* 宫格：四列等宽，格内只放条目名，点格开弹窗读全文 */
.st-core-tip {
  margin: 7px 0 0;
  font-size: 10.5px;
  letter-spacing: 0.08em;
  color: var(--qm-text-label, #655c4c);
  opacity: 0.9;
}

/* 每行四格等宽；列数走 --cols 变量，日后要改三列/两列只换变量 */
.st-core-grid {
  display: grid;
  grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr));
  gap: 8px;
  margin: 8px 0 0;
  padding: 0;
  list-style: none;
}

.st-core-grid > li {
  display: flex;
  min-width: 0;
}

/* 少宫自适应：1-3 宫时格子不拉满整行，避免单宫星出现一个超宽大格 */
.st-core-grid.is-few {
  grid-template-columns: repeat(var(--cols, 1), minmax(0, 116px));
  justify-content: start;
}

/* 格子：定高 56px（两行小字装得下、单行时垂直居中），四列格子高矮一律 */
.st-core-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 56px;
  padding: 8px 5px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  line-height: 1.45;
  letter-spacing: 0.04em;
  text-align: center;
  color: var(--qm-gold, #e3c27e);
  background: rgba(227, 194, 126, 0.05);
  border: 1px solid var(--qm-cell-border, rgba(227, 194, 126, 0.2));
  border-radius: 5px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.18s ease, border-color 0.18s ease;
}

/* 条目名最多两行，超长截断不撑破格子 */
.st-core-cell-label {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  overflow-wrap: anywhere;
}

.st-core-cell:active {
  background: rgba(227, 194, 126, 0.12);
  border-color: rgba(227, 194, 126, 0.42);
}

/* 文档未提及一类降调条目 */
.st-core-cell.is-dim {
  color: var(--qm-text-label, #655c4c);
  font-weight: 400;
}

/* 占位格：只留极淡轮廓补满末行，不可点、无文字 */
.st-core-cell.is-blank {
  background: transparent;
  border-color: rgba(227, 194, 126, 0.08);
  cursor: default;
  pointer-events: none;
}

/* 核心含义：引文段 + 条目块，标签升为题 */
.st-core {
  padding-top: 11px;
}

/* 引文段：无标签总述，字号略大一档，正文首行缩进两字 */
.st-lead-text {
  margin: 0;
  font-size: 13px;
  line-height: 1.86;
  letter-spacing: 0.02em;
  color: var(--qm-text-main, #efe7d6);
  text-align: justify;
  text-indent: 2em;
  overflow-wrap: anywhere;
}

.st-lead-text + .st-lead-text {
  margin-top: 12px;
}

.st-lead + .st-clause {
  margin-top: 18px;
}

/* 条目块：题 + 右侧渐隐发丝线；题→文 6px、条→条 16px */
.st-clause {
  margin-top: 16px;
}

.st-core > .st-clause:first-child {
  margin-top: 0;
}

.st-clause-head {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0 0 6px;
}

.st-clause-label {
  flex: 0 1 auto;
  min-width: 0;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
  line-height: 1.5;
  color: var(--qm-gold-bright, #f7e7be);
  overflow-wrap: anywhere;
}

/* 题后细线：由标签右侧延伸并渐隐，断开题与文 */
.st-clause-rule {
  flex: 1 1 auto;
  min-width: 14px;
  height: 1px;
  background: linear-gradient(90deg, rgba(227, 194, 126, 0.34), rgba(227, 194, 126, 0));
}

.st-clause-text {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.84;
  letter-spacing: 0.02em;
  color: var(--qm-text-main, #efe7d6);
  text-align: justify;
  text-indent: 2em;
  overflow-wrap: anywhere;
}

/* 段间 12px、段内要点行 3px，两级间距分开 */
.st-clause-text + .st-clause-text {
  margin-top: 12px;
}

/* 拆出的要点行改左对齐：两端对齐会把不足一行的短句拉成稀疏字距 */
.st-clause-text.is-bullet,
.st-lead-text.is-bullet {
  text-align: left;
}

/* 段内要点行：整行独立成行，行距略紧于段距 */
.st-line {
  display: block;
}

.st-line + .st-line {
  margin-top: 3px;
}

/* 字符串数组行（存疑 / 来源）：行间发丝线 */
.st-row {
  padding: 6px 0;
}

.st-row + .st-row {
  border-top: 1px solid var(--qm-cell-border, rgba(227, 194, 126, 0.1));
}

.st-group-body {
  padding-top: 6px;
}

/* 对象分节：键作行内小注，一键一段 */
.st-kv {
  margin-top: 8px;
}

.st-kv:first-of-type {
  margin-top: 10px;
}

.st-sec-head + .st-para,
.st-sec-head + .st-kv {
  margin-top: 10px;
}

.is-dim {
  opacity: 0.55;
}

/* 十二宫宫格容器（与核心含义共用 .st-core-grid / .st-core-cell） */
.st-pgwrap {
  padding-top: 1px;
}

/* 牌组：标题行 + 牌组同处一张背景板，这里管卡内牌区节奏 */
.st-deck-wrap {
  padding-top: 2px;
}

.st-deck-count {
  flex: 0 0 auto;
  font-size: 10.5px;
  letter-spacing: 0.1em;
  color: var(--qm-text-label, #655c4c);
}

/* 牌组底部：计数在左，进度条占满其余宽度 */
.st-deck-foot {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
}

.st-deck-foot .st-deck-progress {
  flex: 1 1 auto;
  margin: 0;
}

/* 牌台：卡面收窄居中，两枚金圈箭头贴其左右 */
.st-deck-stage {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 8px;
}

/* 切牌按钮：圆形细金线无底色；hover 浮金雾，按下加深，到头降调 */
.st-deck-arrow {
  flex: 0 0 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 0;
  font-family: inherit;
  color: rgba(227, 194, 126, 0.85);
  background: transparent;
  border: 1px solid rgba(227, 194, 126, 0.36);
  border-radius: 50%;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease, opacity 0.18s ease;
}

.st-deck-arrow:not(:disabled):hover {
  color: var(--qm-gold-bright, #f7e7be);
  background: rgba(227, 194, 126, 0.08);
  border-color: rgba(227, 194, 126, 0.55);
}

.st-deck-arrow:disabled {
  opacity: 0.32;
  cursor: default;
}

.st-deck-arrow:not(:disabled):active {
  color: var(--qm-gold-bright, #f7e7be);
  background: rgba(227, 194, 126, 0.16);
  border-color: rgba(227, 194, 126, 0.6);
}

/* 牌面：配色收进 --card-* 变量随主题切换；宽度封顶 240、高 200，两种牌等高 */
.st-play-card {
  /* 暗色（默认）：墨底牌面 */
  --card-title: #f7e7be;
  --card-sub: rgba(227, 194, 126, 0.66);
  --card-body: rgba(233, 224, 206, 0.84);
  --card-foot: rgba(227, 194, 126, 0.72);
  --card-rank: rgba(227, 194, 126, 0.76);
  --card-bg-base: #16130f;
  --card-bg:
    radial-gradient(126% 92% at 50% 0%, rgba(227, 194, 126, 0.1), transparent 62%),
    linear-gradient(168deg, #1b1712, #110f0c);
  --card-border: rgba(227, 194, 126, 0.3);
  --card-shadow:
    0 4px 14px rgba(0, 0, 0, 0.42),
    inset 0 1px 0 rgba(255, 255, 255, 0.045);

  position: relative;
  flex: 0 1 auto;
  width: 100%;
  max-width: 240px;
  min-width: 0;
  box-sizing: border-box;
  height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px 18px 11px;
  font-family: inherit;
  text-align: center;
  color: var(--card-body);
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 6px;
  box-shadow: var(--card-shadow);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: filter 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease;
}

.st-play-card:active {
  filter: brightness(1.12);
}

/* 无「全文」按钮的牌：内容已全文呈现，点牌不弹窗，去掉可点的视觉暗示 */
.st-play-card.is-static {
  cursor: default;
}

.st-play-card.is-static:active {
  filter: none;
}

/* 牌头：序号圆章与标题横向居中成排；无标题时只留圆章 */
.st-play-head {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 8px;
  max-width: 100%;
}

/* 角标只留序号，不画花色图形 */
.st-card-corner {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
  color: var(--card-rank, rgba(227, 194, 126, 0.76));
}

.st-card-corner.is-tl {
  top: 8px;
  left: 8px;
}

.st-card-corner.is-br {
  right: 8px;
  bottom: 8px;
  transform: rotate(180deg);
}

.st-card-corner b {
  font-family: 'Times New Roman', serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

/* 牌头序号圆章：双圈圆形背景，随牌头排版居中 */
.st-play-card .st-card-corner.is-tl {
  position: static;
  flex: 0 0 24px;
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1px solid var(--card-rank, rgba(227, 194, 126, 0.76));
  box-shadow: inset 0 0 0 2px var(--card-bg-base, #17130f), inset 0 0 0 3px rgba(227, 194, 126, 0.42);
  justify-content: center;
}

.st-play-card .st-card-corner.is-tl b {
  font-size: 11px;
  letter-spacing: 0;
}

.st-play-title {
  min-width: 0;
  max-width: 100%;
  font-family: '宋体', STSong, serif;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: 0.05em;
  color: var(--card-title, #f7e7be);
  overflow-wrap: anywhere;
}

.st-play-sub {
  max-width: 100%;
  /* 与正名贴紧，给正文腾出整行余量 */
  margin-top: 2px;
  font-size: 9.5px;
  line-height: 1.45;
  letter-spacing: 0.03em;
  color: var(--card-sub, rgba(227, 194, 126, 0.66));
  overflow-wrap: anywhere;
}

/* 牌面正文：字号 10.5px，牌高 200 内封 6 行，行距 1.6 */
.st-play-body {
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
  margin-top: 14px;
  font-size: 10.5px;
  line-height: 1.6;
  letter-spacing: 0.01em;
  color: var(--card-body, rgba(233, 224, 206, 0.84));
  text-align: justify;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 6;
  line-clamp: 6;
  overflow: hidden;
}

/* 段落层次：正文按 \n 拆成段落节点，首行缩进 + 段间留白 */
.st-body-para {
  display: block;
  text-indent: 2em;
}

.st-body-para + .st-body-para {
  margin-top: 6px;
}

/* 截字完成前先藏正文（visibility 不影响布局），避免首帧闪全文 */
.st-play-body.is-trim-pending {
  visibility: hidden;
}

.st-play-foot {
  flex: 0 0 auto;
  /* 4px，把余量让给正文 */
  margin-top: 4px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-indent: 0.16em;
  color: var(--card-foot, rgba(227, 194, 126, 0.58));
}

/* 正文未截断时「全文」占位但不可见（保留行高，避免溢出判定随按钮显隐抖动） */
.st-play-foot.is-hidden {
  visibility: hidden;
}

/* 进度：一张一进度，比小圆点更适合几十张牌 */
.st-deck-progress {
  height: 2px;
  margin: 10px 3px 0;
  background: rgba(227, 194, 126, 0.12);
  border-radius: 2px;
  overflow: hidden;
}

.st-deck-progress i {
  display: block;
  height: 100%;
  background: linear-gradient(90deg, rgba(227, 194, 126, 0.5), var(--qm-gold, #e3c27e));
  transition: width 0.26s ease;
}

/* 切牌过渡：下一张自右滑入、上一张自左滑入（配合 mode=out-in，先出后进） */
.st-card-next-enter-active,
.st-card-next-leave-active,
.st-card-prev-enter-active,
.st-card-prev-leave-active {
  transition: opacity 0.18s ease, transform 0.22s cubic-bezier(0.33, 0, 0.2, 1);
}

.st-card-next-enter-from {
  opacity: 0;
  transform: translateX(16px);
}

.st-card-next-leave-to {
  opacity: 0;
  transform: translateX(-14px);
}

.st-card-prev-enter-from {
  opacity: 0;
  transform: translateX(-16px);
}

.st-card-prev-leave-to {
  opacity: 0;
  transform: translateX(14px);
}

@media (prefers-reduced-motion: reduce) {
  .st-card-next-enter-active,
  .st-card-next-leave-active,
  .st-card-prev-enter-active,
  .st-card-prev-leave-active {
    transition: none;
  }
}

html[data-theme='light'] .st-deck-arrow {
  color: rgba(111, 106, 98, 0.85);
  border-color: rgba(96, 92, 86, 0.28);
}

html[data-theme='light'] .st-deck-arrow:not(:disabled):hover {
  color: #4e4b46;
  background: rgba(96, 92, 86, 0.07);
  border-color: rgba(96, 92, 86, 0.38);
}

/* 亮色主题：回到米黄纸面 + 墨字（只覆盖 --card-* 变量，结构尺寸与暗色共用） */
html[data-theme='light'] .st-play-card {
  --card-title: #2c2c2e;
  --card-sub: #6e6e73;
  --card-body: #3a3a3c;
  --card-foot: #8e8e93;
  --card-rank: #a8544a;
  --card-bg-base: #fbfbfc;
  --card-bg:
    radial-gradient(126% 92% at 50% 0%, rgba(251, 251, 252, 0.7), transparent 62%),
    linear-gradient(168deg, #fbfbfc, #ececef);
  --card-border: rgba(96, 92, 86, 0.28);
  --card-shadow:
    0 3px 10px rgba(44, 44, 48, 0.11),
    inset 0 1px 0 rgba(251, 251, 252, 0.6);
}

html[data-theme='light'] .st-play-card:active {
  filter: brightness(0.97);
}

/* 含义牌：宽度比格局牌再窄一号，高度与格局牌一致（200） */
.st-play-card.is-core {
  max-width: 226px;
  height: 200px;
}

.st-play-card.is-core .st-play-title {
  font-size: 15px;
}

/* 段间空行分隔（coreBodyOf 以 \n 分段），行数钳制保证固定高度不撑破 */
.st-play-card.is-core .st-play-body {
  font-size: 10px;
  line-height: 1.62;
  white-space: pre-line;
  -webkit-line-clamp: 7;
  line-clamp: 7;
  margin-top: 13px;
}

/* 短正文居中：单行 ≤12 字时横向居中，由 isShortBodyText 判定 */
.st-play-body.is-center {
  text-align: center;
}

/* 居中态撤首行缩进，避免短句右偏错轴 */
.st-play-body.is-center .st-body-para {
  text-indent: 0;
}

@media (prefers-reduced-motion: reduce) {
}

/* 释义弹窗：居中浮层（暗幕 + 面板，圆角 15px） */
.st-sheet-mask {
  position: fixed;
  inset: 0;
  z-index: 2600;
  display: flex;
  align-items: center;
  justify-content: center;
  /* 弹框左右各留 31px 侧距 */
  padding: 0 31px;
  background: rgba(3, 6, 12, 0.62);
}

.st-sheet {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  /* 高度随内容自适应：max-height 74vh 封顶，超出由 .st-sheet-body 内滚；用 vh 因 px 会被 postcss 折成 vw */
  max-height: 74vh;
  padding: 14px 16px 16px;
  /* 底色与页面卡片玻璃一致：金 tint 渐变叠暗底 + backdrop blur */
  background:
    linear-gradient(
      168deg,
      rgba(227, 194, 126, 0.075),
      rgba(227, 194, 126, 0.03) 48%,
      rgba(227, 194, 126, 0.05)
    ),
    rgba(14, 19, 29, 0.9);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(227, 194, 126, 0.34);
  border-radius: 15px;
  box-shadow:
    0 10px 34px rgba(0, 0, 0, 0.55),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

/* 面板宽度上限不参与 vw 折算（同 .st-sheet-btn.no-vw 口径） */
.st-sheet.no-vw {
  max-width: 410px;
}

.st-sheet-head {
  flex: 0 0 auto;
  display: flex;
  align-items: flex-start;
  gap: 11px;
  /* 头与正文之间不画分割线，只留 12px 留白 */
  padding-bottom: 12px;
}

.st-sheet-heading {
  flex: 1;
  min-width: 0;
}

.st-sheet-title {
  margin: 0;
  /* 标题横向居中 */
  text-align: center;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 0.05em;
  line-height: 1.35;
  background: linear-gradient(180deg, var(--qm-gold-bright, #f7e7be) 0%, var(--qm-gold, #e3c27e) 60%, #c9a34d 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  overflow-wrap: anywhere;
}

/* 同格异名（「／」之后的叫法）：小一号淡金，跟在标题下沿，不与正名抢重 */
.st-sheet-alias {
  margin: 5px 0 0;
  /* 别名随正名一起居中 */
  text-align: center;
  font-size: 10.5px;
  line-height: 1.5;
  letter-spacing: 0.06em;
  color: rgba(227, 194, 126, 0.66);
}

/* 正文区：内容多时内部滚动，少时自然结束；刻意不用 flex:1（basis 0）会把正文压成 0 */
.st-sheet-body {
  flex: 0 1 auto;
  min-height: 0;
  padding: 14px 0 2px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  /* 滚到尽头不把滚动传给背景 */
  overscroll-behavior: contain;
}

/* 十二宫正文改用面板内自绘滚动条（见 .st-sheet-scrollbar），隐藏原生覆盖条避免双条 */
.st-sheet-body.is-palace {
  scrollbar-width: none;
}

.st-sheet-body.is-palace::-webkit-scrollbar {
  display: none;
}

/* 自绘滚动条：轨道贴在面板右侧留白，正文超屏才渲染；滑块随滚动同步位移 */
.st-sheet-scrollbar {
  position: absolute;
  right: 7px;
  width: 3px;
  border-radius: 2px;
  background: rgba(227, 194, 126, 0.1);
  pointer-events: none;
  z-index: 2;
}

.st-sheet-scrollbar-thumb {
  display: block;
  width: 100%;
  border-radius: 2px;
  background: linear-gradient(180deg, rgba(227, 194, 126, 0.82), rgba(201, 166, 108, 0.42));
  box-shadow: 0 0 6px rgba(227, 194, 126, 0.26);
  transition: transform 0.08s linear;
}

/* 底部收口：定宽 120 全圆角按钮 */
.st-sheet-foot {
  flex: 0 0 auto;
  display: flex;
  justify-content: center;
  padding-top: 14px;
}

.st-sheet-btn {
  height: 32px;
  padding: 0;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-indent: 0.2em;
  color: var(--qm-gold-bright, #f7e7be);
  background: rgba(227, 194, 126, 0.1);
  border: 1px solid rgba(227, 194, 126, 0.46);
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
  -webkit-tap-highlight-color: transparent;
}

/* 定宽 120：postcss 只对含 .no-vw 的选择器整条不折算，故单独拆一条规则承载宽度 */
.st-sheet-btn.no-vw {
  width: 120px;
}

.st-sheet-btn:hover {
  background: rgba(227, 194, 126, 0.18);
  border-color: rgba(227, 194, 126, 0.62);
}

.st-sheet-btn:active {
  background: rgba(227, 194, 126, 0.24);
}

.st-sheet-btn:focus-visible {
  outline: 2px solid rgba(227, 194, 126, 0.5);
  outline-offset: 2px;
}

.st-sheet-block + .st-sheet-block {
  margin-top: 18px;
}

/* 小节题：只留文字，字号较正文大一档，靠字重与字号差分层 */
.st-sheet-label {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--qm-gold-bright, #f7e7be);
}

/* 块题前竖笔：2px 柔金，靠短竖笔立层次 */
.st-sheet-label::before {
  content: '';
  flex: 0 0 auto;
  width: 2px;
  height: 12px;
  background: linear-gradient(180deg, rgba(227, 194, 126, 0.78), rgba(227, 194, 126, 0.22));
  border-radius: 1px;
}

.st-sheet-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.st-sheet-chip {
  padding: 2px 8px;
  font-size: 11px;
  line-height: 1.6;
  letter-spacing: 0.04em;
  color: rgba(227, 194, 126, 0.92);
  background: rgba(227, 194, 126, 0.08);
  border: 1px solid rgba(227, 194, 126, 0.24);
  border-radius: 4px;
}

/* 正文：统一字色、首行缩进两字、段间留白，层级交给字号与留白 */
.st-sheet-text {
  margin: 0;
  /* 正文比小题小一档，长释义一屏读得下更多行 */
  font-size: 12.5px;
  line-height: 1.84;
  letter-spacing: 0.02em;
  color: var(--qm-text-main, #efe7d6);
  text-align: justify;
  text-indent: 2em;
  overflow-wrap: anywhere;
}

/* 段间 12px、段内句间 3px（.st-line 全局已定），两级留白分开 */
.st-sheet-text + .st-sheet-text {
  margin-top: 12px;
}

/* 并列要点不两端对齐，避免短句被拉散字距 */
.st-sheet-text.is-bullet {
  text-align: left;
}

/* 十二宫弹窗：宫位内分题 → 段落，条间 14px */
.st-sheet-clause + .st-sheet-clause {
  margin-top: 14px;
}

/* 十二宫分题：题名居中，背后垫绝对定位的圆角底板 */
.st-sheet-clause-head {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 0 0 7px;
}

.st-sheet-sublabel {
  flex: 0 1 auto;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  /* 十二宫分题：比节题小一档，仍是正文之上的层级 */
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  line-height: 1.5;
  color: var(--qm-gold-bright, #f7e7be);
  overflow-wrap: anywhere;
}

/* 题前竖笔：2px 柔金，略短一档 */
.st-sheet-sublabel::before {
  content: '';
  flex: 0 0 auto;
  width: 2px;
  height: 10px;
  background: linear-gradient(180deg, rgba(227, 194, 126, 0.78), rgba(227, 194, 126, 0.22));
  border-radius: 1px;
}

/* 十二宫小标题：圆角背景板绝对定位，isolation 锁住负层级伪元素，底板在字后不遮字 */
.st-sheet-clause-head .st-sheet-sublabel {
  position: relative;
  isolation: isolate;
  justify-content: center;
  padding: 3px 12px;
}

.st-sheet-clause-head .st-sheet-sublabel::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  width: auto;
  height: auto;
  border: 1px solid rgba(227, 194, 126, 0.28);
  border-radius: 5px;
  background: linear-gradient(180deg, rgba(227, 194, 126, 0.15), rgba(227, 194, 126, 0.05));
  box-shadow:
    0 2px 10px rgba(0, 0, 0, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
}

/* 同格多条：只靠留白分层，不画发丝线 */
.st-sheet-variant + .st-sheet-variant {
  margin-top: 16px;
}

.st-sheet-variant .st-sheet-sublabel {
  margin-bottom: 5px;
}

.st-sheet-variant .st-sheet-text + .st-sheet-text {
  margin-top: 3px;
}

/* 过渡：暗幕淡入 + 面板轻微放大淡入 */
.st-sheet-enter-active,
.st-sheet-leave-active {
  transition: opacity 0.22s ease;
}

.st-sheet-enter-active .st-sheet,
.st-sheet-leave-active .st-sheet {
  transition: transform 0.24s cubic-bezier(0.33, 0, 0.2, 1), opacity 0.24s ease;
}

.st-sheet-enter-from,
.st-sheet-leave-to {
  opacity: 0;
}

.st-sheet-enter-from .st-sheet,
.st-sheet-leave-to .st-sheet {
  transform: scale(0.96) translateY(6px);
  opacity: 0;
}

/* 加载 / 失败 / 未找到态 */
.st-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 84px 0;
}

.st-state-text {
  margin: 0;
  font-size: 13px;
  letter-spacing: 0.08em;
  color: var(--qm-text-label, #655c4c);
}

.st-retry {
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

.st-retry:active {
  background: var(--qm-btn-gold-fill-hover, rgba(227, 194, 126, 0.2));
  border-color: rgba(227, 194, 126, 0.62);
}

/* 无障碍 */
@media (prefers-reduced-motion: reduce) {
  .st-arrow {
    transition: none;
  }
  .st-sheet-enter-active,
  .st-sheet-leave-active,
  .st-sheet-enter-active .st-sheet,
  .st-sheet-leave-active .st-sheet {
    transition: none;
  }
}
</style>

<!-- 亮色主题：令牌自动翻档，仅补少量非令牌化硬编码色 -->
<style>
html[data-theme='light'] .st-retry {
  border-color: rgba(96, 92, 86, 0.28);
}

/* 亮色下卡片：半透明浅灰白玻璃，金边换深金阶 */
html[data-theme='light'] .st-card {
  background: linear-gradient(
    168deg,
    rgba(251, 251, 252, 0.82),
    rgba(248, 248, 250, 0.6) 48%,
    rgba(246, 246, 248, 0.68)
  );
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-color: rgba(96, 92, 86, 0.26);
  box-shadow:
    inset 0 1px 0 rgba(251, 251, 252, 0.85),
    0 3px 10px rgba(44, 44, 48, 0.07);
}

/* 亮色下吸顶标题框：半透明米白玻璃 + 淡金渐变，仍比卡牌板亮一档 */
html[data-theme='light'] .st-head {
  background:
    linear-gradient(
      180deg,
      rgba(96, 92, 86, 0.09) 0%,
      rgba(96, 92, 86, 0.04) 60%,
      rgba(96, 92, 86, 0) 100%
    ),
    rgba(251, 251, 252, 0.74);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom-color: rgba(96, 92, 86, 0.24);
  box-shadow:
    inset 0 1px 0 rgba(251, 251, 252, 0.8),
    0 5px 16px rgba(44, 44, 48, 0.07);
}

/* 亮色下分节图标：浅金在白底几乎看不见，换深金阶 */
html[data-theme='light'] .st-sec-icon {
  color: rgba(96, 92, 86, 0.95);
}

/* 亮色下核心含义宫格：格子描边与按压底色换深金阶 */
html[data-theme='light'] .st-core-cell {  border-color: rgba(96, 92, 86, 0.18);
}

html[data-theme='light'] .st-core-cell:active {
  background: rgba(96, 92, 86, 0.07);
  border-color: rgba(96, 92, 86, 0.3);
}

html[data-theme='light'] .st-core-cell.is-blank {
  background: transparent;
  border-color: rgba(96, 92, 86, 0.09);
}

/* 亮色下弹窗别名小字压到深金，否则 0.52 的浅金在白底上直接消失 */
html[data-theme='light'] .st-sheet-alias {
  color: rgba(96, 92, 86, 0.82);
}

html[data-theme='light'] .st-sheet-chip {
  color: #4e4b46;
  background: rgba(96, 92, 86, 0.07);
  border-color: rgba(96, 92, 86, 0.19);
}

html[data-theme='light'] .st-sheet-mask {
  background: rgba(30, 22, 8, 0.34);
}

/* 同格多条的条间发丝线：暗底 0.1 的金线在白纸上几乎看不见，压成墨金 */
html[data-theme='light'] .st-sheet-variant + .st-sheet-variant {
  border-top-color: rgba(96, 92, 86, 0.16);
}

html[data-theme='light'] .st-sheet {
  /* 亮色与页卡浅灰白玻璃一致 */
  background: linear-gradient(
    168deg,
    rgba(251, 251, 252, 0.86),
    rgba(248, 248, 250, 0.64) 48%,
    rgba(246, 246, 248, 0.72)
  );
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-color: rgba(96, 92, 86, 0.23);
  box-shadow: 0 10px 34px rgba(44, 44, 48, 0.12);
}

html[data-theme='light'] .st-sheet-title {
  background: linear-gradient(180deg, #878176 0%, #4e4b46 100%);
  -webkit-background-clip: text;
  background-clip: text;
}

html[data-theme='light'] .st-sheet-btn {
  color: #4e4b46;
  background: rgba(96, 92, 86, 0.09);
  border-color: rgba(96, 92, 86, 0.26);
}

html[data-theme='light'] .st-sheet-btn:hover {
  background: rgba(96, 92, 86, 0.13);
  border-color: rgba(96, 92, 86, 0.34);
}

/* 亮色下题前竖笔换深金阶（0.34 浅金在白底上会消失） */
html[data-theme='light'] .st-sheet-sublabel::before {
  background: linear-gradient(180deg, rgba(96, 92, 86, 0.55), rgba(96, 92, 86, 0.22));
}

/* 亮色下十二宫小标题底板：米金纸片 + 深金描边，保证浅底上仍有轮廓 */
html[data-theme='light'] .st-sheet-clause-head .st-sheet-sublabel::before {
  border-color: rgba(96, 92, 86, 0.24);
  background: linear-gradient(180deg, rgba(251, 251, 252, 0.96), rgba(236, 236, 239, 0.92));
  box-shadow: 0 2px 8px rgba(44, 44, 48, 0.07);
}

/* 亮色下自绘滚动条换深金阶，避免浅底上消失 */
html[data-theme='light'] .st-sheet-scrollbar {
  background: rgba(96, 92, 86, 0.1);
}

html[data-theme='light'] .st-sheet-scrollbar-thumb {
  background: linear-gradient(180deg, rgba(96, 92, 86, 0.5), rgba(96, 92, 86, 0.26));
  box-shadow: 0 0 6px rgba(96, 92, 86, 0.14);
}
</style>
