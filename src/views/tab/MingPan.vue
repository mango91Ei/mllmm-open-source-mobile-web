<template>
  <section
    ref="pageRoot"
    class="mingpan-page"
    :class="{
      'hide-liunian': !showLiunian,
      'hide-xiaoxian': !showXiaoxian,
      'hide-main-info': !showMainInfo,
      'hide-sizhu': !showSizhu,
      'hide-ly-row': !showLiunian && !showXiaoxian,
    }"
  >
    <!-- 暗色专属太极背景氛围层，不挡交互，垫在内容下方 -->
    <div v-if="themeState.dark.value" class="mp-taiji-decor" aria-hidden="true">
      <div class="mp-taiji-ring">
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

    <!-- 顶部导航：截屏在左，历史记录在右 -->
    <PsaCompassHeader title="元局紫微" capture @history="onHistory" @capture="onCapture" />

    <!-- 生辰 + 城市 + 性别，切换后进入排盘确认弹窗 -->
    <div class="birth-row">
      <div class="birth-card">
        <button
          class="birth-field"
          type="button"
          aria-haspopup="dialog"
          aria-label="选择生辰"
          @click="showDatePicker = true"
        >
          <span class="birth-label">生辰</span>
          <!-- 命主信息关闭时只把日期打码，按钮仍可选日期 -->
          <span class="birth-value" :class="{ 'is-masked': !showMainInfo }">{{ showMainInfo ? birthText : '******' }}</span>
        </button>
        <div class="birth-divider" aria-hidden="true"></div>
        <button
          class="birth-field birth-field-city"
          type="button"
          aria-haspopup="dialog"
          aria-label="选择出生地"
          @click="showCityPicker = true"
        >
          <span class="birth-label">城市</span>
          <span class="birth-value" :class="{ 'is-masked': !showMainInfo }">{{ showMainInfo ? birthPlaceShort : '******' }}</span>
        </button>
        <div class="birth-divider" aria-hidden="true"></div>
        <div class="gender-group" role="group" aria-label="性别">
          <!-- 分段滑块：高亮片随选中性别滑动 -->
          <span class="gender-thumb" :class="{ 'is-right': currentGender === '女' }" aria-hidden="true"></span>
          <button
            type="button"
            :class="['gender-btn', { 'is-active': currentGender === '男' }]"
            :aria-pressed="currentGender === '男'"
            @click="onGenderChange('男')"
          >
            男
          </button>
          <button
            type="button"
            :class="['gender-btn', { 'is-active': currentGender === '女' }]"
            :aria-pressed="currentGender === '女'"
            @click="onGenderChange('女')"
          >
            女
          </button>
        </div>
      </div>
    </div>

    <!-- 出生地 + 真太阳时行（暂时隐藏） -->
    <div v-if="false" class="place-row">
      <button
        class="place-field"
        type="button"
        aria-haspopup="dialog"
        aria-label="选择出生地"
        @click="showCityPicker = true"
      >
        <span class="birth-label">出生地</span>
        <span class="place-value">{{ birthPlaceShort }}</span>
        <span class="place-solar">真太阳时 {{ currentSolarTime || '--' }}</span>
      </button>
    </div>

    <!-- 本页日期/城市弹窗按钮圆角放宽到 5px -->
    <PsaBirthPicker
      v-model="showDatePicker"
      class="mp-dp"
      title="阳历生辰"
      :default-value="datePickerDefault"
      @confirm="onDatePickerConfirm"
      @cancel="onDatePickerCancel"
    />
    <PsaCityPicker
      v-model="showCityPicker"
      class="mp-dp"
      title="选择出生地"
      :default-value="cityPickerDefault"
      @confirm="onCityPickerConfirm"
      @cancel="onCityPickerCancel"
    />

    <!-- 排盘确认弹窗：点确定才提交排盘 -->
    <PsaArrangeConfirmDialog
      v-model="showArrangeDialog"
      :date="pendingDateText"
      :gender="pendingGenderText"
      :city="pendingCityShort"
      :solar-time="pendingSolarText"
      @confirm="onPendingConfirm"
      @cancel="onPendingCancel"
    />

    <!-- 卦象详解弹窗 -->
    <PsaGuaDetailPopup
      v-model="showGuaDetailMask"
      :img-html="guaImgHtml"
      :title-html="guaTitleHtml"
      :shape-text="guaShapeText"
      :content-html="guaContentHtml"
      @retry="onGuaImgRetry"
    />

    <!-- 四柱卡（暂时隐藏） -->
    <div v-if="false" class="qm9-card qm9-sizhu">
      <div class="sizhu-cols">
        <div v-for="col in sizhuCols" :key="col.label" class="sizhu-col">
          <span class="sizhu-label">{{ col.label }}</span>
          <span class="sizhu-pair">
            <span class="sizhu-char" :style="{ color: gzWuxingHex(col.gan, PAL) }">{{ col.gan }}</span>
            <span class="sizhu-char" :style="{ color: gzWuxingHex(col.zhi, PAL) }">{{ col.zhi }}</span>
          </span>
        </div>
      </div>
    </div>

    <!-- 盘面背景板：卦象双卡 + 12 宫命盘 -->
    <div class="grid-panel">
      <!-- 先天卦 / 后天卦双卡 -->
      <div class="gua-row" role="group" aria-label="卦象排盘">
        <!-- 倪师解卦标题行 -->
        <div class="nishi-head">
          <svg class="nishi-yao" viewBox="0 0 24 24" role="img" aria-label="太极图">
            <!-- 外环：圆心与填充鱼外缘重合（r=10，描边向内外各 0.75），无缝隙 -->
            <circle class="nishi-tj-ring" cx="12" cy="12" r="10" />
            <!-- 阳鱼：右半大弧 + S 曲线（fill-rule=evenodd 让鱼眼成为透底孔洞，随主题背景色变化） -->
            <path
              class="nishi-tj-fish"
              fill-rule="evenodd"
              d="M12 2a10 10 0 0 1 0 20 5 5 0 0 1 0-10 5 5 0 0 0 0-10z M12 15.1a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8z"
            />
            <!-- 阴鱼鱼眼（阳鱼内孔洞透底，阴鱼内实心金点） -->
            <circle class="nishi-tj-dot" cx="12" cy="6.9" r="1.9" />
          </svg>
          <span class="nishi-title">倪师解卦</span>
        </div>
        <button type="button" class="gua-card" @click="onGuaClick('xiantian')">
          <span class="gua-card-label">先天卦</span>
          <span class="gua-card-dash" aria-hidden="true"></span>
          <span class="gua-card-value" :class="{ 'is-empty': !guaText.xiantian }">
            {{ guaText.xiantian || '点击排盘' }}
          </span>
        </button>
        <button type="button" class="gua-card" @click="onGuaClick('houtian')">
          <span class="gua-card-label">后天卦</span>
          <span class="gua-card-dash" aria-hidden="true"></span>
          <span class="gua-card-value" :class="{ 'is-empty': !guaText.houtian }">
            {{ guaText.houtian || '点击排盘' }}
          </span>
        </button>
      </div>

      <!-- 盘面显示控制：纯 CSS class 控制显隐，不重绘盘面 -->
      <div class="display-controls" role="group" aria-label="盘面显示控制">
        <!-- 标题行：设置图标 + 盘局设置 -->
        <div class="dc-head">
          <svg class="dc-head-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
          <span class="dc-head-title">盘局设置</span>
        </div>
        <div class="dc-row">
          <button type="button" class="dc-item" :class="{ 'is-on': showLiunian }" :aria-pressed="showLiunian" @click="toggleDisplayControl('liunian', '流年')">
            <span class="dc-check" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none"><path d="M2.9 6.7 5.5 9.3 9.3 3.6" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" /></svg></span>
            <span class="dc-label">显示流年</span>
          </button>
          <button type="button" class="dc-item" :class="{ 'is-on': showXiaoxian }" :aria-pressed="showXiaoxian" @click="toggleDisplayControl('xiaoxian', '小限')">
            <span class="dc-check" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none"><path d="M2.9 6.7 5.5 9.3 9.3 3.6" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" /></svg></span>
            <span class="dc-label">显示小限</span>
          </button>
          <button type="button" class="dc-item" :class="{ 'is-on': showMainInfo }" :aria-pressed="showMainInfo" @click="toggleDisplayControl('mainInfo', '命主信息')">
            <span class="dc-check" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none"><path d="M2.9 6.7 5.5 9.3 9.3 3.6" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" /></svg></span>
            <span class="dc-label">命主信息</span>
          </button>
          <button type="button" class="dc-item" :class="{ 'is-on': showSizhu }" :aria-pressed="showSizhu" @click="toggleDisplayControl('sizhu', '四柱信息')">
            <span class="dc-check" aria-hidden="true"><svg viewBox="0 0 12 12" fill="none"><path d="M2.9 6.7 5.5 9.3 9.3 3.6" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" /></svg></span>
            <span class="dc-label">四柱信息</span>
          </button>
        </div>
      </div>

      <!-- 12 宫上方长按提示 -->
      <div v-if="ENABLE_CELL_ZOOM" class="chart-hint">长按宫位查看大图</div>

      <!-- 12 宫命盘：4×4 宫格 + 中宫信息区，v-html 注入并补 scoped 属性 -->
      <div class="chart-frame">
        <div id="gridChart1" class="grid-4x4" v-html="gridHtml"></div>
        <div v-if="!currentResult" class="board-empty">暂无盘面数据 · 选择生辰后自动排盘</div>
      </div>

      <!-- 大限平铺区：十二宫按地支顺序一一对应 -->
      <div v-if="currentResult" class="daxian-board" role="group" aria-label="命盘大限">
        <div class="daxian-head">
          <!-- 圆形「大」字图标 -->
          <svg class="daxian-head-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke-width="1.8" />
            <text class="daxian-seal-char" x="12" y="16.7" text-anchor="middle" fill="currentColor" stroke="none">大</text>
          </svg>
          <span class="daxian-head-title">命盘大限</span>
        </div>
        <button
          v-for="item in daxianList"
          :key="item.zhi"
          type="button"
          class="daxian-item"
          :class="{ 'board-selected': boardSel.daxian === item.zhi }"
          :aria-label="item.zhi + '宫 大限 ' + item.daxian + ' ' + item.ganzhi"
          @click="selectBoardItem('daxian', item.zhi, item.zhi)"
        >
          <span class="daxian-value" :style="nayinStyle(item.ganzhi, item.zhi)">{{ item.daxian }}</span>
          <span class="daxian-ganzhi" :style="nayinStyle(item.ganzhi, item.zhi)">{{ item.ganzhi }}</span>
        </button>
      </div>

      <!-- 小限平铺区：1-60 方格，默认两排可展开 -->
      <div v-if="currentResult && showXiaoxian" class="xiaoxian-board" role="group" aria-label="命盘小限">
        <div class="daxian-head">
          <svg class="daxian-head-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke-width="1.8" />
            <text class="daxian-seal-char" x="12" y="16.7" text-anchor="middle" fill="currentColor" stroke="none">小</text>
          </svg>
          <span class="daxian-head-title">命盘小限</span>
          <span class="board-hint">仅展示 1-60</span>
        </div>
        <!-- 每格数字下方补宫位干支 -->
        <button
          v-for="item in baseXiaoxianList"
          :key="item.num"
          type="button"
          class="xiaoxian-item"
          :class="{ 'board-selected': boardSel.xiaoxian === item.num }"
          :aria-label="item.num + '岁 · ' + item.zhi + '宫 · ' + item.ganzhi"
          @click="selectBoardItem('xiaoxian', item.num, item.zhi)"
        >
          <span class="xiaoxian-num" :style="nayinStyle(item.ganzhi, item.zhi)">{{ item.num }}</span>
          <span class="xiaoxian-ganzhi" :style="nayinStyle(item.ganzhi, item.zhi)">{{ item.ganzhi }}</span>
        </button>
        <!-- 展开区：常驻 DOM，随展开状态显隐 -->
        <div class="board-extra" :class="{ 'board-extra-open': xiaoxianExpanded }">
          <div class="board-extra-inner">
            <button
              v-for="item in extraXiaoxianList"
              :key="item.num"
              type="button"
              class="xiaoxian-item"
              :class="{ 'board-selected': boardSel.xiaoxian === item.num }"
              :aria-label="item.num + '岁 · ' + item.zhi + '宫 · ' + item.ganzhi"
              @click="selectBoardItem('xiaoxian', item.num, item.zhi)"
            >
              <span class="xiaoxian-num" :style="nayinStyle(item.ganzhi, item.zhi)">{{ item.num }}</span>
              <span class="xiaoxian-ganzhi" :style="nayinStyle(item.ganzhi, item.zhi)">{{ item.ganzhi }}</span>
            </button>
          </div>
        </div>
        <!-- 展开全部 / 收起：板内最后一行（跨满 10 列），箭头图标随展开状态旋转 -->
        <button
          v-if="showXiaoxian && xiaoxianList.length > FLAT_BOARD_ROW"
          type="button"
          class="board-toggle"
          :aria-expanded="xiaoxianExpanded ? 'true' : 'false'"
          @click="xiaoxianExpanded = !xiaoxianExpanded"
        >
          <svg class="board-toggle-icon" :class="{ 'is-open': xiaoxianExpanded }" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M6 9 L12 15 L18 9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>{{ xiaoxianExpanded ? '收起' : '展开全部' }}</span>
        </button>
      </div>

      <!-- 流年平铺区：逻辑与小限板一致 -->
      <div v-if="currentResult && showLiunian" class="liunian-board" role="group" aria-label="命盘流年">
        <div class="daxian-head">
          <svg class="daxian-head-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke-width="1.8" />
            <text class="daxian-seal-char" x="12" y="16.7" text-anchor="middle" fill="currentColor" stroke="none">流</text>
          </svg>
          <span class="daxian-head-title">命盘流年</span>
          <span class="board-hint">仅展示 1-60</span>
        </div>
        <button
          v-for="item in baseLiunianList"
          :key="item.num"
          type="button"
          class="liunian-item"
          :class="{ 'board-selected': boardSel.liunian === item.num }"
          :aria-label="item.num + '岁 · ' + item.zhi + '宫 · ' + item.ganzhi"
          @click="selectBoardItem('liunian', item.num, item.zhi)"
        >
          <span class="liunian-num" :style="nayinStyle(item.ganzhi, item.zhi)">{{ item.num }}</span>
          <span class="liunian-ganzhi" :style="nayinStyle(item.ganzhi, item.zhi)">{{ item.ganzhi }}</span>
        </button>
        <!-- 展开区：常驻 DOM，随展开状态显隐 -->
        <div class="board-extra" :class="{ 'board-extra-open': liunianExpanded }">
          <div class="board-extra-inner">
            <button
              v-for="item in extraLiunianList"
              :key="item.num"
              type="button"
              class="liunian-item"
              :class="{ 'board-selected': boardSel.liunian === item.num }"
              :aria-label="item.num + '岁 · ' + item.zhi + '宫 · ' + item.ganzhi"
              @click="selectBoardItem('liunian', item.num, item.zhi)"
            >
              <span class="liunian-num" :style="nayinStyle(item.ganzhi, item.zhi)">{{ item.num }}</span>
              <span class="liunian-ganzhi" :style="nayinStyle(item.ganzhi, item.zhi)">{{ item.ganzhi }}</span>
            </button>
          </div>
        </div>
        <!-- 展开全部 / 收起：板内最后一行（跨满 10 列），箭头图标随展开状态旋转 -->
        <button
          v-if="showLiunian && liunianList.length > FLAT_BOARD_ROW"
          type="button"
          class="board-toggle"
          :aria-expanded="liunianExpanded ? 'true' : 'false'"
          @click="liunianExpanded = !liunianExpanded"
        >
          <svg class="board-toggle-icon" :class="{ 'is-open': liunianExpanded }" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M6 9 L12 15 L18 9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>{{ liunianExpanded ? '收起' : '展开全部' }}</span>
        </button>
      </div>
    </div>

    <!-- 长按宫位大图弹层 -->
    <Transition name="zoom-cell">
      <div v-if="ENABLE_CELL_ZOOM && showCellZoom" class="zoom-layer" @touchmove.prevent @wheel.prevent @contextmenu.prevent @selectstart.prevent>
        <!-- iOS 上祖先的 touchmove.prevent 会吞掉 click，补 touchend 兜底 -->
        <div class="zoom-mask" @click="closeCellZoom" @touchend.prevent="closeCellZoom"></div>
        <div class="zoom-panel" role="dialog" aria-modal="true" aria-label="宫位大图">
          <div class="zoom-head">
            <span class="zoom-title">{{ zoomTitle }}</span>
          </div>
          <!-- v-html 复用宫位 HTML，外层 transform 整体放大 -->
          <div class="zoom-stage">
            <div class="zoom-scale" v-html="zoomCellHtml"></div>
          </div>
          <button class="zoom-close" type="button" @click="closeCellZoom" @touchend.prevent.stop="closeCellZoom">关闭</button>
        </div>
      </div>
    </Transition>

    <!-- 截屏预览弹层 -->
    <PsaCapturePreview
      :show="captureShow"
      :data-url="captureUrl"
      :filename="captureFilename"
      @close="captureShow = false"
    />

    <!-- 排盘历史记录弹窗 -->
    <PsaHistoryDialog
      v-model="showHistory"
      :records="historyRecords"
      @select="onHistorySelect"
      @remove="onHistoryRemove"
    />
  </section>
</template>

<script setup>
/**
 * 排盘页（底部 Tab）：参数 → 真太阳时换算 → POST /psa/arrange → 渲染 12 宫。
 * 点按宫位高亮三方四正；表单存 localStorage，结果存 sessionStorage。
 */
import { ref, computed, getCurrentInstance, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import PsaCompassHeader from '@/components/psa/compass/PsaCompassHeader.vue'
import PsaBirthPicker from '@/components/psa/compass/PsaBirthPicker.vue'
import PsaCityPicker from '@/components/psa/PsaCityPicker.vue'
import PsaGuaDetailPopup from '@/components/psa/PsaGuaDetailPopup.vue'
import PsaArrangeConfirmDialog from '@/components/psa/PsaArrangeConfirmDialog.vue'
import PsaCapturePreview from '@/components/psa/PsaCapturePreview.vue'
import PsaHistoryDialog from '@/components/psa/PsaHistoryDialog.vue'
import { psaArrange } from '@/api/psa'
import { getPanHistory, addPanHistory, removePanHistory } from '@/utils/psaHistory.js'
import { captureElement } from '@/utils/capturePage.js'
import { showToast } from '@/utils/toast.js'
import { showLoading, hideLoading } from '@/utils/loading.js'
import {
  extractCityName, calcTrueSolarTime, formatSolarTime,
  starColor, parseStar, buildSubHtml, sortStars, huaClass, gongClass,
  getGuaContentByName,
} from '@/utils/ziweiHelpers.js'
import { formatBirthText } from '@/utils/qmBirth.js'
import { pad2 } from '@/utils/format.js'
import { readJSON, writeJSON } from '@/utils/storage.js'
import { gzWuxingHex, pillarOf, compassPalette } from '@/constants/psaCompass.js'
import { NAYIN } from '@/constants/wuxingData.js'
import { themeState } from '@/utils/theme.js'
import { ganColor, ganShadow, zhiColor, zhiShadow } from '@/data/wuxingColors.js'
import {
  SHENGXIAO_COLOR, SHENGXIAO_SHADOW, ZHI_LIST, ZHI_POSITION, DIR_MAP,
  DEFAULT_BIRTH_PLACE, DEFAULT_LONGITUDE, getGroup4,
} from '@/constants/zhiData.js'
import { getCityLongitude } from '@/constants/cityData.js'
import {
  DEFAULT_DATE_YEAR, DEFAULT_DATE_MONTH, DEFAULT_DATE_DAY, DEFAULT_DATE_HOUR, DEFAULT_DATE_MIN,
  DIRECT_MUNICIPALITIES, PROVINCE_SUFFIXES, CITY_SUFFIX_REGEX,
  GENDER_MALE_COLOR, GENDER_MALE_SHADOW, GENDER_FEMALE_COLOR, GENDER_FEMALE_SHADOW, GENDER_DEFAULT_COLOR, GENDER_DEFAULT_SHADOW,
  TOAST_PAIPAN_SUCCESS, TOAST_PAIPAN_EMPTY, TOAST_PAIPAN_FAIL, TOAST_RATE_LIMIT,
  TOAST_QUEUE_BUSY,
  GRID_ROW1, GRID_ROW4, DEFAULT_MING_ZHI,
  SVG_NS, SF_LINE_SVG_STYLE, GUA_IMG_PATH,
  DATE_TEXT_REGEX, RESIZE_DEBOUNCE, HIGHLIGHT_DELAY,
  PSA_FORM_STATE_KEY, PSA_RESULT_KEY, PSA_GENDER_KEY, PSA_SOLAR_TIME_KEY, PSA_SELECTED_TIME_KEY,
} from '@/constants/psa.js'

defineOptions({ name: 'MingPanPage' })

defineProps({
  /** 是否为当前激活 Tab */
  active: { type: Boolean, default: false },
})

const _pendingTimers = []

/* v-html 注入的 DOM 不带 [data-v]，需手动补 scoped 属性 */
const SCOPE_ID = getCurrentInstance()?.type?.__scopeId || ''
function scopeHtml(html) {
  if (!SCOPE_ID || !html) return html
  return html.replace(/<(?!\/)([a-zA-Z][^\s>/]*)((?:[^<>]*?)?)(\/?)>/g, function (m, tag, attrs, slash) {
    if (attrs.indexOf(SCOPE_ID) !== -1) return m
    return '<' + tag + attrs + ' ' + SCOPE_ID + slash + '>'
  })
}
function applyScope(el) {
  if (SCOPE_ID && el && !el.hasAttribute(SCOPE_ID)) el.setAttribute(SCOPE_ID, '')
}

/** 四柱干支字色随主题切换 */
const PAL = computed(() => compassPalette(themeState.dark.value))

function loadFormState() {
  return readJSON(PSA_FORM_STATE_KEY, null)
}

function saveFormState() {
  writeJSON(PSA_FORM_STATE_KEY, {
    gender: currentGender.value,
    dateText: dateTextStr.value,
    birthPlace: currentBirthPlace.value,
    longitude: currentLongitude.value,
    placeShort: birthPlaceShort.value,
    solarTime: currentSolarTime.value,
    showLiunian: showLiunian.value,
    showXiaoxian: showXiaoxian.value,
    showMainInfo: showMainInfo.value,
    showSizhu: showSizhu.value,
  })
}

const _saved = loadFormState()

const currentGender = ref(_saved ? _saved.gender : '男')
const currentSolarTime = ref(_saved ? _saved.solarTime : '')
const currentLongitude = ref(_saved ? _saved.longitude : DEFAULT_LONGITUDE)
const currentBirthPlace = ref(_saved ? _saved.birthPlace : DEFAULT_BIRTH_PLACE)

/* 盘面显示开关：默认全开，从持久化读取 */
const showLiunian = ref(_saved?.showLiunian !== false)
const showXiaoxian = ref(_saved?.showXiaoxian !== false)
const showMainInfo = ref(_saved?.showMainInfo !== false)
const showSizhu = ref(_saved?.showSizhu !== false)

/* 模板里 ref 会自动解包，事件只传 key，按 key 回查 ref */
const DISPLAY_CONTROL_REFS = {
  liunian: showLiunian,
  xiaoxian: showXiaoxian,
  mainInfo: showMainInfo,
  sizhu: showSizhu,
}

/* 切换开关并 toast 反馈最新状态 */
function toggleDisplayControl(key, label) {
  const stateRef = DISPLAY_CONTROL_REFS[key]
  if (!stateRef) return
  stateRef.value = !stateRef.value
  showToast(label + (stateRef.value ? '已显示' : '已隐藏'))
}

/** 排盘接口原始返回（result 部分） */
const currentResult = ref(null)

const showDatePicker = ref(false)
const showCityPicker = ref(false)

const curDateYear = ref(DEFAULT_DATE_YEAR)
const curDateMonth = ref(DEFAULT_DATE_MONTH)
const curDateDay = ref(DEFAULT_DATE_DAY)
const curDateHour = ref(DEFAULT_DATE_HOUR)
const curDateMin = ref(DEFAULT_DATE_MIN)

/** 12 宫盘面 HTML（buildCell / buildMingCell 生成，scopeHtml 已补属性） */
const gridHtml = ref('')

/** 方位标签默认关闭（全出血平铺会压住星曜文字） */
const SHOW_DIR_LABELS = false

/** 被选中（三方四正高亮）的宫位地支；null = 无高亮 */
let currentZhi = null

/** 长按宫位大图弹层状态 */
const showCellZoom = ref(false)
const zoomCellHtml = ref('')   // 复用 buildCell 生成、scopeHtml 补过属性的宫位 HTML
const zoomTitle = ref('')      // 标题：宫名 · 地支（如「命宫 · 巳」）

const dateTextStr = computed(() =>
  curDateYear.value + '年' + pad2(curDateMonth.value) + '月' + pad2(curDateDay.value) + '日 '
  + pad2(curDateHour.value) + ':' + pad2(curDateMin.value))

/** 生辰展示文案，如 '1990-01-01 子时' */
const birthText = computed(() => formatBirthText({
  year: curDateYear.value,
  month: curDateMonth.value,
  day: curDateDay.value,
  hour: curDateHour.value,
  minute: curDateMin.value,
}))

const datePickerDefault = computed(() =>
  curDateYear.value + '-' + pad2(curDateMonth.value) + '-' + pad2(curDateDay.value) + ' '
  + pad2(curDateHour.value) + ':' + pad2(curDateMin.value))

const birthPlaceShort = computed(() =>
  extractCityName(currentBirthPlace.value).replace(CITY_SUFFIX_REGEX, ''))

/** 出生地 → { province, city }（供 PsaCityPicker 回显） */
function parsePlaceToProvCity(place) {
  if (!place) return null
  const d = DIRECT_MUNICIPALITIES
  for (let i = 0; i < d.length; i++) {
    if (place.indexOf(d[i]) === 0) return { province: d[i], city: d[i] }
  }
  const provList = PROVINCE_SUFFIXES
  for (let j = 0; j < provList.length; j++) {
    const idx = place.indexOf(provList[j])
    if (idx > 0) {
      const province = place.substring(0, idx + provList[j].length)
      return { province: province, city: place.substring(idx + provList[j].length) }
    }
  }
  return null
}

const cityPickerDefault = computed(() => parsePlaceToProvCity(currentBirthPlace.value))

/* 排盘确认闸门：选完先挂起，点确定才落地并排盘 */
/** 挂起项：尚未确认的排盘入参，null 表示无 */
const pendingPan = ref(null)
/** 排盘确认窗显隐 */
const showArrangeDialog = ref(false)

/** 生辰 → 北京时间串 'YYYY-MM-DD HH:mm:00' */
function birthToArrangeDate(p) {
  return p.year + '-' + pad2(p.month) + '-' + pad2(p.day) + ' ' + pad2(p.hour) + ':' + pad2(p.minute) + ':00'
}

/** 把本次选择挂进确认闸门并弹窗，真太阳时按挂起参数即时换算 */
function openArrangeDialog(over) {
  const p = {
    year: over.year !== undefined && over.year !== null ? over.year : curDateYear.value,
    month: over.month !== undefined && over.month !== null ? over.month : curDateMonth.value,
    day: over.day !== undefined && over.day !== null ? over.day : curDateDay.value,
    hour: over.hour !== undefined && over.hour !== null ? over.hour : curDateHour.value,
    minute: over.minute !== undefined && over.minute !== null ? over.minute : curDateMin.value,
    gender: over.gender !== undefined && over.gender !== null ? over.gender : currentGender.value,
    birthPlace: over.birthPlace !== undefined && over.birthPlace !== null ? over.birthPlace : currentBirthPlace.value,
    longitude: over.longitude !== undefined && over.longitude !== null ? over.longitude : currentLongitude.value,
  }
  const solarDate = calcTrueSolarTime(birthToArrangeDate(p), p.longitude)
  p.solarText = formatSolarTime(solarDate)
  pendingPan.value = p
  showArrangeDialog.value = true
}

/* 确认窗四行展示值（取挂起项；无挂起回落当前生效值，保证首帧不空） */
const pendingDateText = computed(() => {
  const p = pendingPan.value
  return p
    ? pad2(p.year) + '-' + pad2(p.month) + '-' + pad2(p.day) + ' ' + pad2(p.hour) + ':' + pad2(p.minute)
    : dateTextStr.value
})
const pendingGenderText = computed(() => (pendingPan.value ? pendingPan.value.gender : currentGender.value))
const pendingCityShort = computed(() =>
  extractCityName(pendingPan.value ? pendingPan.value.birthPlace : currentBirthPlace.value)
    .replace(CITY_SUFFIX_REGEX, ''))
const pendingSolarText = computed(() => (pendingPan.value ? pendingPan.value.solarText : currentSolarTime.value))

/** 确认：落地选择并发起排盘 */
function onPendingConfirm() {
  const p = pendingPan.value
  pendingPan.value = null
  showArrangeDialog.value = false
  if (!p) return
  curDateYear.value = p.year
  curDateMonth.value = p.month
  curDateDay.value = p.day
  curDateHour.value = p.hour
  curDateMin.value = p.minute
  currentGender.value = p.gender
  currentBirthPlace.value = p.birthPlace
  currentLongitude.value = p.longitude
  currentSolarTime.value = p.solarText
  saveFormState()
  doPaiPan(false)
}

/** 取消：丢弃挂起项，不发请求 */
function onPendingCancel() {
  pendingPan.value = null
  showArrangeDialog.value = false
}

/** 先天卦 / 后天卦文案 */
const guaText = computed(() => ({
  xiantian: String(currentResult.value?.先天卦 || ''),
  houtian: String(currentResult.value?.后天卦 || ''),
}))

/** 大限平铺数据：按「大限」起始数字升序 */
const daxianList = computed(() => {
  const result = currentResult.value
  if (!result) return []
  const list = ZHI_LIST.map(function (zhi) {
    const d = result[zhi] || {}
    return { zhi: zhi, daxian: String(d.大限 || ''), ganzhi: String(d.天干 || '') + zhi }
  })
  /* 取区间起始数字：'4-13' → 4；'114-123' → 114；无匹配 → Infinity（排末尾） */
  function startNum(item) {
    const m = /^\s*\d+/.exec(item.daxian)
    return m ? Number(m[0]) : Infinity
  }
  return list.sort(function (a, b) { return startNum(a) - startNum(b) })
})

/** 把某字段（小限/流年）拆成 1-60 年龄格 */
function buildFlatAgeList(field) {
  const result = currentResult.value
  if (!result) return []
  const items = []
  ZHI_LIST.forEach(function (zhi) {
    const d = result[zhi] || {}
    const nums = String(d[field] || '').match(/\d+/g) || []
    nums.forEach(function (n) {
      const num = Number(n)
      if (num >= 1 && num <= 60) items.push({ num: num, zhi: zhi, ganzhi: String(d.天干 || '') + zhi })
    })
  })
  return items.sort(function (a, b) { return a.num - b.num })
}

/** 命盘小限板数据（1-60 方格，取各宫「小限」字段） */
const xiaoxianList = computed(() => buildFlatAgeList('小限'))

/** 流年板数据 */
const liunianList = computed(() => buildFlatAgeList('流年'))

/** 折叠展示：默认前两排 20 格 */
const FLAT_BOARD_ROW = 20
const xiaoxianExpanded = ref(false)
const liunianExpanded = ref(false)
/* 基础两排（恒显示）与展开区（21 格起，随展开状态动画显隐） */
const baseXiaoxianList = computed(() => xiaoxianList.value.slice(0, FLAT_BOARD_ROW))
const extraXiaoxianList = computed(() => xiaoxianList.value.slice(FLAT_BOARD_ROW))
const baseLiunianList = computed(() => liunianList.value.slice(0, FLAT_BOARD_ROW))
const extraLiunianList = computed(() => liunianList.value.slice(FLAT_BOARD_ROW))

const SIZHU_LABELS = ['年柱', '月柱', '日柱', '时柱']
/** 初始示例，排盘返回后替换 */
const SIZHU_SAMPLE = [
  { gan: '丙', zhi: '午' },
  { gan: '辛', zhi: '卯' },
  { gan: '庚', zhi: '辰' },
  { gan: '甲', zhi: '子' },
]
const sizhuCols = ref(
  SIZHU_SAMPLE.map((p, i) => ({ label: SIZHU_LABELS[i], gan: p.gan, zhi: p.zhi })),
)

/** 回填四柱：优先 四柱年/月/日/时，缺键回退干支 */
function applySizhu(r) {
  const raws = [r.四柱年, r.四柱月, r.四柱日, r.四柱时]
  const fallback = [r.年干支, r.月干支, r.日干支, r.时干支]
  const pick = raws.every((v) => v) ? raws : fallback
  const pillars = pick.map(pillarOf)
  if (pillars.every((p) => p.gan && p.zhi)) {
    sizhuCols.value = pillars.map((p, i) => ({ label: SIZHU_LABELS[i], gan: p.gan, zhi: p.zhi }))
  }
}

/* 亮色主题：按系数压深星曜色，白底可读 */
function darkenHex(hex, factor) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex || '')
  if (!m) return hex
  const n = parseInt(m[1], 16)
  const r = Math.round(((n >> 16) & 255) * factor),
    g = Math.round(((n >> 8) & 255) * factor),
    b = Math.round((n & 255) * factor)
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')
}
/** 盘面文字色：亮色下压深到白底可读 */
function gridInk(hex) {
  return themeState.dark.value ? hex : darkenHex(hex, 0.58)
}
/** 盘面发光：暗色给 text-shadow，亮色归零 */
function gridGlow(shadow) {
  return themeState.dark.value ? 'text-shadow:' + shadow : 'text-shadow:none'
}

/** 平铺板整格配色：按干支纳音五行取色 */
const NAYIN_WUXING_COLOR = {
  木: '#34d399', 火: '#f87171', 土: '#fbbf24', 金: '#e2e8f0', 水: '#60a5fa',
}
const NAYIN_WUXING_SHADOW = {
  木: 'rgba(52,211,153,.4)', 火: 'rgba(248,113,113,.4)', 土: 'rgba(251,191,36,.4)', 金: 'rgba(226,232,240,.3)', 水: 'rgba(96,165,250,.4)',
}
function nayinStyle(ganzhi, zhi) {
  const name = NAYIN[ganzhi] || ''
  let colorHex, shadow
  if (name) {
    const wx = name.charAt(name.length - 1) /* 纳音名末字 = 金木水火土 */
    colorHex = NAYIN_WUXING_COLOR[wx] || '#fde68a'
    shadow = NAYIN_WUXING_SHADOW[wx] || 'rgba(251,191,36,.3)'
  } else {
    colorHex = zhiColor[zhi] || '#67e8f9'
    shadow = zhiShadow[zhi] || 'rgba(34,211,238,.3)'
  }
  return { color: gridInk(colorHex), textShadow: themeState.dark.value ? '0 0 6px ' + shadow + ', 0 0 14px ' + shadow : 'none' }
}
/** 暗色下提亮偏暗的星曜色 */
function brightenForInk(hex, minLum) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex || '')
  if (!m) return hex
  const n = parseInt(m[1], 16)
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255
  const lum = 0.299 * r + 0.587 * g + 0.114 * b
  if (lum >= minLum) return hex
  const t = (minLum - lum) / (255 - lum)
  const nr = Math.round(r + (255 - r) * t),
    ng = Math.round(g + (255 - g) * t),
    nb = Math.round(b + (255 - b) * t)
  return '#' + ((nr << 16) | (ng << 8) | nb).toString(16).padStart(6, '0')
}

function buildCell(zhi, data) {
  let starsHtml = ''
  if (data.诸星 && data.诸星.length) {
    /* 星曜排序：四化星最前，其次主星，其余按原序 */
    starsHtml = sortStars(data.诸星).map(function (s) {
      const p = parseStar(s), subHtml = buildSubHtml(p.sub, p.huaType)
      let cls = p.huaType ? ' ' + huaClass(p.huaType) : ''
      if (!p.sub) cls += ' st-plain'
      if (p.main === '紫微') cls += ' ziwei-star'
      /* 发光只留极淡一层，避免糊字形 */
      /* 主星色：暗色提亮、亮色压深 */
      const raw = starColor(p.main), sc = themeState.dark.value ? brightenForInk(raw, 150) : gridInk(raw),
        style = 'color:' + sc + ';' + gridGlow('0 0 3px ' + raw + '2e')
      /* 星名逐字成块（.st-c）：配合 .star-item 的纵向 flex 堆叠（见 CSS 注释） */
      const mainHtml = Array.from(p.main).map(function (ch) {
        return '<span class="st-c">' + ch + '</span>'
      }).join('')
      return '<span class="star-item' + cls + '"><span class="st-main" style="' + style + '">' + mainHtml + '</span>' + subHtml + '</span>'
    }).join('')
  }
  const liunian = data.流年 || '', xiaoxian = data.小限 || '', tianganSub = data.十二长生星 || '',
    tiangan = data.天干 || '', gongName = data.宫名 || '', daxian = data.大限 || '', cls = gongClass(gongName)
  const shenGongHtml = data.是否身宫 ? '<span class="shen-gong-tag"><span>身</span><span>宫</span></span>' : ''
  const cornerTags = []
  /* 三类左下角小星分色 */
  if (data.流年岁前星) cornerTags.push({ text: data.流年岁前星, cls: 'ct-suiqian' })
  if (data.流年将前星) cornerTags.push({ text: data.流年将前星, cls: 'ct-jiangqian' })
  if (data.十二博士星) cornerTags.push({ text: data.十二博士星, cls: 'ct-boshi' })
  const cornerHtml = cornerTags.length ? '<div class="corner-tag">' + cornerTags.map(function (t) {
    return '<span class="' + t.cls + '">' + t.text + '</span>'
  }).join('') + '</div>' : ''
  /* 流年/小限行内联布局，保证两列对齐 */
  const lyRowStyle = 'display:grid;grid-template-columns:auto auto;justify-content:start;align-items:baseline;'
    + 'row-gap:2px;column-gap:3px;margin-top:auto;margin-bottom:8px;padding-top:3px;padding-left:1px;flex-shrink:0;width:100%;box-sizing:border-box'
  return '<div class="cell" data-zhi="' + zhi + '"><div class="star-list">' + starsHtml + '</div>'
    + '<div class="ly-row" style="' + lyRowStyle + '"><span class="ly-label ly-liunian">流年</span><span class="ly-value ly-liunian">' + liunian + '</span>'
    + '<span class="ly-label ly-xiaoxian">小限</span><span class="ly-value ly-xiaoxian">' + xiaoxian + '</span></div>'
    + '<div class="daxian-row">' + daxian + '</div>'
    + '<div class="dizhi-wrap"><span class="tiangan-sub">' + tianganSub + '</span><span class="tiangan">' + tiangan + '</span><span class="dizhi">' + zhi + '</span></div>'
    + cornerHtml + shenGongHtml
    + '<span class="gong-name ' + cls + '">' + gongName + '</span></div>'
}

/** 中宫信息区 */
function buildMingCell(result) {
  const wuxing = result.五行局 || '', yinyang = result.阴阳 || ''
  let yyColor, yyShadow
  if (yinyang.indexOf('男') > -1) {
    yyColor = GENDER_MALE_COLOR
    yyShadow = GENDER_MALE_SHADOW
  } else if (yinyang.indexOf('女') > -1) {
    yyColor = GENDER_FEMALE_COLOR
    yyShadow = GENDER_FEMALE_SHADOW
  } else {
    yyColor = GENDER_DEFAULT_COLOR
    yyShadow = GENDER_DEFAULT_SHADOW
  }
  const nongli = result.农历日期 || '', mingZhu = result.命主 || '', shenZhu = result.身主 || '',
    shengXiao = result.生肖 || '', runYue = result.闰月 || '否'
  const sxC = gridInk(SHENGXIAO_COLOR[shengXiao] || '#e3c27e'), sxS = SHENGXIAO_SHADOW[shengXiao] || 'rgba(227,194,126,.3)'
  /* 起运时间对象（后端 FortuneInfos） */
  const qiyun = result.起运时间 || {}
  const qiYunInfo = qiyun.起运信息 || ''
  const jieQiQuJian = qiyun.节气区间 || ''
  let dayunHtml = ''
  if (result.节气大运表 && result.节气大运表.length) {
    /* 大运起始年：优先接口值，缺失时用出生年 + 起运岁数推算 */
    let startYear = parseInt(qiyun.起运年 || qiyun.起运时间 || '', 10) || 0
    if (!startYear) {
      let birthYear = 0
      if (currentSolarTime.value) birthYear = parseInt(currentSolarTime.value.substring(0, 4)) || 0
      let qiYunAge = 0
      if (qiYunInfo) {
        const ageMatch = qiYunInfo.match(/(\d+)/)
        if (ageMatch) qiYunAge = parseInt(ageMatch[1]) || 0
      }
      startYear = birthYear + qiYunAge
    }
    dayunHtml = result.节气大运表.map(function (gz, idx) {
      const gan = gz.charAt(0), zhi = gz.charAt(1)
      const gc = gridInk(ganColor[gan] || '#fde68a'), gs = ganShadow[gan] || 'rgba(251,191,36,.3)'
      const zc = gridInk(zhiColor[zhi] || '#67e8f9'), zs = zhiShadow[zhi] || 'rgba(34,211,238,.3)'
      const yr = startYear + idx * 10
      return '<div class="gz-pair"><span class="gz-c gan" style="color:' + gc + ';' + gridGlow('0 0 6px ' + gs + ',0 0 14px ' + gs) + '">' + gan + '</span><span class="gz-c zhi" style="color:' + zc + ';' + gridGlow('0 0 6px ' + zs + ',0 0 14px ' + zs) + '">' + zhi + '</span><span class="gz-yr">' + yr + '</span></div>'
    }).join('')
  }
  let szHtml = ''
  const szFields = [result.四柱年, result.四柱月, result.四柱日, result.四柱时]
  if (szFields[0]) {
    szHtml = szFields.map(function (gz) {
      if (!gz) return ''
      const gan = gz.charAt(0), zhi = gz.charAt(1)
      const gc = gridInk(ganColor[gan] || '#fde68a'), gs = ganShadow[gan] || 'rgba(251,191,36,.3)'
      const zc = gridInk(zhiColor[zhi] || '#67e8f9'), zs = zhiShadow[zhi] || 'rgba(34,211,238,.3)'
      return '<span class="sz-pair"><span class="szc g" style="color:' + gc + ';' + gridGlow('0 0 6px ' + gs + ',0 0 14px ' + gs) + '">' + gan + '</span><span class="szc z" style="color:' + zc + ';' + gridGlow('0 0 6px ' + zs + ',0 0 14px ' + zs) + '">' + zhi + '</span></span>'
    }).join('')
  }
  const solarText = currentSolarTime.value || '--'
  /* 中宫十二宫方位标签 */
  const dirTag = function (key, pos) {
    return '<span class="ming-dir md-' + pos + '" data-zhi="' + key + '">' + (DIR_MAP[key] ? DIR_MAP[key].text : '') + '</span>'
  }
  /* 按 4×4 盘面顺时针排列 12 宫方位 */
  const dirHtml = dirTag('巳', 'tl') + dirTag('午', 'n') + dirTag('未', 'nt') + dirTag('申', 'tr')
    + dirTag('辰', 'et') + dirTag('卯', 'e') + dirTag('酉', 'w') + dirTag('戌', 'wb')
    + dirTag('寅', 'bl') + dirTag('丑', 'sb') + dirTag('子', 's') + dirTag('亥', 'br')
  /* 四边中点订书钉装饰 */
  const stapleHtml = '<i class="staple st-t"></i><i class="staple st-b"></i><i class="staple st-l"></i><i class="staple st-r"></i>'
  /* 中宫内容装进细边框，四周留白 */
  const html = '<div class="cell ming-cell">' + dirHtml + '<div class="ming-inner">' + stapleHtml + '<div class="ming-title">'
    + '<span class="mt-wx">' + wuxing + '</span><span class="mt-dash">—</span>'
    + '<span class="mt-yy" style="color:' + gridInk(yyColor) + ';' + gridGlow('0 0 8px ' + yyShadow + ',0 0 16px ' + yyShadow) + '">' + yinyang + '</span></div>'
    + '<div class="mi-row-2"><div class="mi-item"><span class="mi-l">农历日期</span><span class="mi-v">' + nongli + '</span></div><div class="mi-item"><span class="mi-l">真太阳时</span><span class="mi-v">' + solarText + '</span></div></div>'
    + '<div class="mi-grid"><div class="mi-cell"><span class="ms-label">命主</span><span class="ms-value" style="color:' + gridInk(starColor(mingZhu) || '#fde68a') + '">' + mingZhu + '</span></div><div class="mi-cell"><span class="ms-label">身主</span><span class="ms-value" style="color:' + gridInk(starColor(shenZhu) || '#fde68a') + '">' + shenZhu + '</span></div><div class="mi-cell"><span class="ms-label">生肖</span><span class="ms-value" style="color:' + sxC + ';' + gridGlow('0 0 6px ' + sxS) + '">' + shengXiao + '</span></div><div class="mi-cell"><span class="ms-label">闰月</span><span class="ms-value">' + runYue + '</span></div></div>'
    + (qiYunInfo ? '<div class="ming-note">' + qiYunInfo + '</div>' : '')
    /* 节气区间（后端已拼好「前节气 ~ 后节气」） */
    + (jieQiQuJian ? '<div class="ming-note"><span class="mn-label">节气</span><span class="mn-value">' + jieQiQuJian + '</span></div>' : '')
    + (dayunHtml ? '<div class="gz-bar">' + dayunHtml + '</div>' : '')
    + (szHtml ? '<div class="sz-section"><div class="sz-gz">' + szHtml + '</div></div>' : '')
    + '</div></div>'
  return html
}

/** 渲染 12 宫并补方位标签、绑定交互、高亮命宫 */
function renderChart(result) {
  let html = ''
  GRID_ROW1.forEach(function (zhi) {
    html += buildCell(zhi, result[zhi] || {})
  })
  html += buildCell('辰', result['辰'] || {})
  html += buildMingCell(result)
  html += buildCell('酉', result['酉'] || {})
  html += buildCell('卯', result['卯'] || {})
  html += buildCell('戌', result['戌'] || {})
  GRID_ROW4.forEach(function (zhi) {
    html += buildCell(zhi, result[zhi] || {})
  })
  gridHtml.value = scopeHtml(html)
  nextTick(function () {
    addDirLabels()
    requestAnimationFrame(function () {
      fitStars()
      fitLyRows()
    })
    bindCellClick()
    const mingZhi = result.命宫 || DEFAULT_MING_ZHI
    setHighlight(null, false)
    currentZhi = null
    _pendingTimers.push(setTimeout(function () {
      setHighlight(mingZhi, true)
      currentZhi = mingZhi
    }, HIGHLIGHT_DELAY))
  })
}

/* 亮/暗主题切换后重绘盘面 —— JS 直出的文字色按主题取值，纯 CSS 盖不住 */
watch(function () { return themeState.dark.value }, function () {
  if (currentResult.value) renderChart(currentResult.value)
})

/* 显示开关变化后持久化（纯 CSS 显隐，无需重绘盘面） */
watch([showLiunian, showXiaoxian, showMainInfo, showSizhu], saveFormState)

/* 星行超宽时整体缩小字号（--fit 1 → 0.6） */
const STAR_FIT_MIN = 0.6, STAR_FIT_STEP = 0.05
/* 流年/小限行超宽时按 --lyfit 缩小字号 */
const LY_FIT_MIN = 0.7, LY_FIT_STEP = 0.05
function fitLyRows() {
  const grid = document.getElementById('gridChart1')
  if (!grid) return
  grid.querySelectorAll('.cell .ly-row').forEach(function (row) {
    row.style.setProperty('--lyfit', 1)
    function overflow() {
      return row.scrollWidth - row.clientWidth
    }
    if (overflow() <= 1) return
    for (let f = 1 - LY_FIT_STEP; f >= LY_FIT_MIN - 1e-9; f = +(f - LY_FIT_STEP).toFixed(2)) {
      row.style.setProperty('--lyfit', f)
      if (overflow() <= 1) break
    }
  })
}
function fitStars() {
  const grid = document.getElementById('gridChart1')
  if (!grid) return
  grid.querySelectorAll('.cell .star-list').forEach(function (list) {
    list.style.setProperty('--fit', 1)
    const kids = list.children
    if (!kids.length) return
    function overflow() {
      const last = kids[kids.length - 1]
      return last.offsetLeft - list.offsetLeft + last.offsetWidth - list.clientWidth
    }
    if (overflow() <= 1) return
    for (let f = 1 - STAR_FIT_STEP; f >= STAR_FIT_MIN - 1e-9; f = +(f - STAR_FIT_STEP).toFixed(2)) {
      list.style.setProperty('--fit', f)
      if (overflow() <= 1) break
    }
  })
}

/* 方位标签（SHOW_DIR_LABELS 关闭时只清理旧标签） */
function addDirLabels() {
  const grid = document.getElementById('gridChart1')
  if (!grid) return
  const frame = grid.closest('.chart-frame')
  if (!frame) return
  frame.querySelectorAll('.dir-label').forEach(function (e) { e.remove() })
  if (!SHOW_DIR_LABELS) return

  function place() {
    const fr = frame.getBoundingClientRect(), gr = grid.getBoundingClientRect()
    if (gr.width === 0) {
      requestAnimationFrame(place)
      return
    }
    grid.querySelectorAll('.cell[data-zhi]').forEach(function (cell) {
      const zh = cell.getAttribute('data-zhi'), dr = DIR_MAP[zh]
      if (!dr) return
      const cr = cell.getBoundingClientRect()
      const cx = cr.left + cr.width / 2 - fr.left
      const cy = cr.top + cr.height / 2 - fr.top
      const px = (cx / fr.width * 100).toFixed(1)
      const py = (cy / fr.height * 100).toFixed(1)
      const lb = document.createElement('span')
      lb.className = 'dir-label dir-' + dr.pos
      applyScope(lb)
      lb.setAttribute('data-zhi', zh)
      lb.textContent = dr.text
      if (dr.pos === 'top') {
        lb.style.top = '1px'; lb.style.left = px + '%'; lb.style.transform = 'translateX(-50%)'
      } else if (dr.pos === 'bottom') {
        lb.style.bottom = '1px'; lb.style.left = px + '%'; lb.style.transform = 'translateX(-50%)'
      } else if (dr.pos === 'left') {
        lb.style.left = '1px'; lb.style.top = py + '%'; lb.style.transform = 'translateY(-50%)'
      } else {
        lb.style.right = '1px'; lb.style.top = py + '%'; lb.style.transform = 'translateY(-50%)'
      }
      frame.appendChild(lb)
    })
  }

  requestAnimationFrame(place)
}

/** 平铺板选中状态，三板互斥 */
const boardSel = ref({ daxian: null, xiaoxian: null, liunian: null })

/** 宫位点选统一入口 */
function selectPalace(zhi) {
  if (zhi === currentZhi) {
    setHighlight(null, false)
    currentZhi = null
  } else {
    setHighlight(zhi, true)
    currentZhi = zhi
  }
  boardSel.value = { daxian: null, xiaoxian: null, liunian: null }
}

/** 平铺板格子点击 */
function selectBoardItem(board, key, zhi) {
  if (boardSel.value[board] === key) {
    boardSel.value = { daxian: null, xiaoxian: null, liunian: null }
    setHighlight(null, false)
    currentZhi = null
    return
  }
  boardSel.value = { daxian: null, xiaoxian: null, liunian: null, [board]: key }
  setHighlight(zhi, true)
  currentZhi = zhi
  /* 选中后提示三方四正已变更 */
  showToast('当前命盘三方四正已更改请查看')
}

function setHighlight(zhi, isA) {
  const cells = document.querySelectorAll('#gridChart1 .cell[data-zhi]')
  /* 宫名播放一次动画，重复点击也能重播 */
  cells.forEach(function (c) {
    c.classList.remove('hl-border', 'hl-active')
    const gn = c.querySelector('.gong-name')
    if (gn) gn.classList.remove('name-pulse')
  })
  const frame = document.querySelector('.mingpan-page .chart-frame')
  if (frame) frame.querySelectorAll('.dir-label').forEach(function (e) { e.classList.remove('dir-hl') })
  /* 中宫四边方位字同步清高亮（夜光蓝 .dir-glow） */
  document.querySelectorAll('#gridChart1 .ming-dir').forEach(function (e) { e.classList.remove('dir-glow') })
  if (!zhi) {
    const old = document.getElementById('sfLinesSvg_1')
    if (old) old.remove()
    return
  }
  const list = getGroup4(zhi)
  list.forEach(function (z) {
    cells.forEach(function (c) {
      if (c.getAttribute('data-zhi') === z) {
        c.classList.add(isA ? 'hl-active' : 'hl-border')
        const gn = c.querySelector('.gong-name')
        if (gn) {
          /* 触发重排让同一宫名重复点击也能重播动画 */
          void gn.offsetWidth
          gn.classList.add('name-pulse')
        }
      }
    })
    if (frame) {
      const el = frame.querySelector('.dir-label[data-zhi="' + z + '"]')
      if (el && isA) el.classList.add('dir-hl')
    }
    /* 中宫方位字高亮：选中组里含四正宫（午/子/卯/酉）时，对应方位字点亮夜光蓝 */
    if (isA) {
      const dir = document.querySelector('#gridChart1 .ming-dir[data-zhi="' + z + '"]')
      if (dir) dir.classList.add('dir-glow')
    }
  })
  _pendingTimers.push(setTimeout(function () { drawSanFangLines(zhi) }, 30))
}

function drawSanFangLines(zhi) {
  const old = document.getElementById('sfLinesSvg_1')
  if (old) old.remove()
  if (!zhi) return
  const grid = document.getElementById('gridChart1')
  if (!grid) return
  const gridRect = grid.getBoundingClientRect(), gridW = gridRect.width, gridH = gridRect.height
  if (gridW < 1 || gridH < 1) return
  const mainIdx = ZHI_LIST.indexOf(zhi), opposite = ZHI_LIST[(mainIdx + 6) % 12],
    cw5 = ZHI_LIST[(mainIdx + 4) % 12], ccw5 = ZHI_LIST[(mainIdx - 4 + 12) % 12]
  const colW = gridW / 4, rowH = gridH / 4

  function getCellCenter(z) {
    const p = ZHI_POSITION[z]
    return p ? { x: p.col * colW + colW / 2, y: p.row * rowH + rowH / 2 } : null
  }

  function getCellRect(z) {
    const p = ZHI_POSITION[z]
    return p ? { l: p.col * colW, t: p.row * rowH, r: (p.col + 1) * colW, b: (p.row + 1) * rowH } : null
  }

  const cStart = getCellCenter(zhi), cOpp = getCellCenter(opposite), cCw5 = getCellCenter(cw5),
    cCcw5 = getCellCenter(ccw5)
  if (!cStart || !cOpp || !cCw5 || !cCcw5) return
  const startRect = getCellRect(zhi)
  const cxCenter = gridW / 2, cyCenter = gridH / 2

  function rayRectIntersect(fromX, fromY, dirX, dirY, rectL, rectT, rectR, rectB) {
    let tMin = -1e9, tMax = 1e9
    if (dirX !== 0) {
      let t1 = (rectL - fromX) / dirX, t2 = (rectR - fromX) / dirX
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp }
      tMin = Math.max(tMin, t1); tMax = Math.min(tMax, t2)
    } else {
      if (fromX < rectL || fromX > rectR) return null
    }
    if (dirY !== 0) {
      let t1 = (rectT - fromY) / dirY, t2 = (rectB - fromY) / dirY
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp }
      tMin = Math.max(tMin, t1); tMax = Math.min(tMax, t2)
    } else {
      if (fromY < rectT || fromY > rectB) return null
    }
    if (tMin > tMax || tMax < 0) return null
    const t = tMin > 1e-9 ? tMin : 0
    return { x: fromX + dirX * t, y: fromY + dirY * t }
  }

  const dirToStartX = cStart.x - cxCenter, dirToStartY = cStart.y - cyCenter
  let converge = rayRectIntersect(cxCenter, cyCenter, dirToStartX, dirToStartY, startRect.l, startRect.t, startRect.r, startRect.b)
  if (!converge) converge = { x: cStart.x, y: cStart.y }

  function getEdgePoint(z) {
    const rect = getCellRect(z)
    if (!rect) return getCellCenter(z)
    const midX = (rect.l + rect.r) / 2, midY = (rect.t + rect.b) / 2
    const pos = ZHI_POSITION[z]
    if (!pos) return { x: midX, y: midY }
    if (pos.row === 0 && pos.col === 0) return { x: rect.r, y: rect.b }
    if (pos.row === 0 && pos.col === 3) return { x: rect.l, y: rect.b }
    if (pos.row === 3 && pos.col === 0) return { x: rect.r, y: rect.t }
    if (pos.row === 3 && pos.col === 3) return { x: rect.l, y: rect.t }
    if (pos.row === 0) return { x: midX, y: rect.b }
    if (pos.row === 3) return { x: midX, y: rect.t }
    if (pos.col === 0) return { x: rect.r, y: midY }
    if (pos.col === 3) return { x: rect.l, y: midY }
    return { x: midX, y: midY }
  }

  const endOpp = getEdgePoint(opposite), endCw5 = getEdgePoint(cw5), endCcw5 = getEdgePoint(ccw5)
  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('id', 'sfLinesSvg_1')
  svg.setAttribute('width', gridW)
  svg.setAttribute('height', gridH)
  svg.style.cssText = SF_LINE_SVG_STYLE

  function addLine(parent, from, to) {
    const line = document.createElementNS(SVG_NS, 'line')
    line.setAttribute('x1', from.x)
    line.setAttribute('y1', from.y)
    line.setAttribute('x2', to.x)
    line.setAttribute('y2', to.y)
    line.setAttribute('class', 'sf-line')
    applyScope(line)
    parent.appendChild(line)
  }

  addLine(svg, converge, endOpp)
  addLine(svg, converge, endCw5)
  addLine(svg, converge, endCcw5)
  addLine(svg, endCw5, endCcw5)
  grid.style.position = 'relative'
  grid.appendChild(svg)
}

/** 长按宫位查看大图总开关 */
const ENABLE_CELL_ZOOM = false

/** 长按阈值（毫秒）与移动取消阈值（px） */
const LONG_PRESS_MS = 500, LONG_PRESS_MOVE_TOL = 10
/** 活跃的长按定时器集合（组件卸载时统一清理，避免悬空回调） */
const longPressTimers = new Set()

/** 长按宫位弹出大图 */
function openCellZoom(zhi) {
  if (!currentResult.value) return
  const data = currentResult.value[zhi] || {}
  const gong = data.宫名 || ''
  zoomTitle.value = (gong ? gong + ' · ' : '') + zhi
  zoomCellHtml.value = scopeHtml(buildCell(zhi, data))
  showCellZoom.value = true
}
function closeCellZoom() {
  showCellZoom.value = false
}

function bindCellClick() {
  const cells = document.querySelectorAll('#gridChart1 .cell[data-zhi]')
  cells.forEach(function (c) {
    let touchStartPos = null
    let longPressTimer = null
    let longPressFired = false   // 长按已触发 ⇒ 抑制随后的 touchend/click 选中
    const z = c.getAttribute('data-zhi')

    function startPress(x, y) {
      longPressFired = false
      touchStartPos = { x: x, y: y }
      /* 大图功能暂时隐藏：不启动长按定时器。touchStartPos 仍设置 ⇒ 点选高亮照常 */
      if (!ENABLE_CELL_ZOOM) return
      if (longPressTimer) clearTimeout(longPressTimer)
      longPressTimer = setTimeout(function () {
        longPressTimers.delete(longPressTimer)
        longPressTimer = null
        longPressFired = true
        openCellZoom(z)
      }, LONG_PRESS_MS)
      longPressTimers.add(longPressTimer)
    }
    function movePress(x, y) {
      if (!touchStartPos) return
      if (Math.abs(x - touchStartPos.x) > LONG_PRESS_MOVE_TOL
        || Math.abs(y - touchStartPos.y) > LONG_PRESS_MOVE_TOL) cancelPress()
    }
    function cancelPress() {
      touchStartPos = null
      if (longPressTimer) {
        clearTimeout(longPressTimer)
        longPressTimers.delete(longPressTimer)
        longPressTimer = null
      }
    }
    /* 点选逻辑与平铺板共用 selectPalace */
    function toggleSelect() { selectPalace(z) }

    c.addEventListener('touchstart', function (e) {
      startPress(e.touches[0].clientX, e.touches[0].clientY)
    }, { passive: true })
    c.addEventListener('touchmove', function (e) {
      movePress(e.touches[0].clientX, e.touches[0].clientY)
    }, { passive: true })
    c.addEventListener('touchend', function (e) {
      const start = touchStartPos
      const fired = longPressFired
      cancelPress()
      if (fired || !start) return          // 长按已弹出 ⇒ 不触发点选
      const dx = e.changedTouches[0].clientX - start.x, dy = e.changedTouches[0].clientY - start.y
      if (Math.abs(dx) > 10 || Math.abs(dy) > 10) return
      toggleSelect()
    }, { passive: true })
    c.addEventListener('touchcancel', cancelPress, { passive: true })
    c.addEventListener('mousedown', function (e) { startPress(e.clientX, e.clientY) })
    c.addEventListener('mousemove', function (e) { if (touchStartPos) movePress(e.clientX, e.clientY) })
    c.addEventListener('mouseup', function () {
      const fired = longPressFired
      cancelPress()
      if (fired) longPressFired = false    // 交给随后的 click 消费并清除
    })
    c.addEventListener('mouseleave', cancelPress)
    c.addEventListener('click', function () {
      if ('ontouchstart' in window) return
      if (longPressFired) { longPressFired = false; return }  // 长按后的 click 不再点选
      toggleSelect()
    })
    c.style.cursor = 'pointer'
  })
}

/* 排盘历史：本地存储，最新在前 */
const showHistory = ref(false)
const historyRecords = ref([])

/** 导航「历史记录」按钮：开弹窗前重读一遍存储 */
function onHistory() {
  historyRecords.value = getPanHistory()
  showHistory.value = true
}

/** 弹窗删除单条：整表替换（removePanHistory 内部落盘），列表实时收窄 */
function onHistoryRemove(id) {
  historyRecords.value = removePanHistory(id)
}

/** 点选历史条目：回填状态并重新排盘 */
function onHistorySelect(record) {
  if (!record || !record.birth || !Number.isFinite(record.birth.year)) return
  const b = record.birth
  curDateYear.value = b.year
  curDateMonth.value = b.month
  curDateDay.value = b.day
  curDateHour.value = b.hour
  curDateMin.value = b.minute
  currentGender.value = record.gender === '女' ? '女' : '男'
  currentBirthPlace.value = record.birthPlace || currentBirthPlace.value
  currentLongitude.value = Number.isFinite(record.longitude) ? record.longitude : currentLongitude.value
  showHistory.value = false
  saveFormState()
  doPaiPan(false)
}

/** 应用排盘结果：回填四柱 + 渲染 12 宫 */
function applyResult(result) {
  currentResult.value = result
  applySizhu(result)
  renderChart(result)
}

/** 按后端限流文案映射提示 */
function rateLimitToastOf(err) {
  const msg = String((err && (err.message || err.response?.data?.message)) || '')
  if (msg.includes('排队人数较多')) return TOAST_QUEUE_BUSY
  if (err && err.response && err.response.status === 429) return TOAST_RATE_LIMIT
  if (/限流|频繁|rate\s*limit|too\s*many|(^|[^0-9])429([^0-9]|$)/i.test(msg)) return TOAST_RATE_LIMIT
  return ''
}

async function doPaiPan(isAuto) {
  /* 排盘发起时刻（历史排序口径） */
  const startedAt = Date.now()

  /* 入参传真太阳时，原始北京时间仅用于展示与存档 */
  const selectedDate = birthToArrangeDate({
    year: curDateYear.value, month: curDateMonth.value, day: curDateDay.value,
    hour: curDateHour.value, minute: curDateMin.value,
  })
  const solarDate = calcTrueSolarTime(selectedDate, currentLongitude.value)
  const solarText = formatSolarTime(solarDate)
  currentSolarTime.value = solarText

  /* 先亮起 loading，至少播 1s 再发请求 */
  showLoading()
  try {
    await new Promise(function (resolve) { setTimeout(resolve, 1000) })
    const json = await psaArrange(currentGender.value, solarText)
    if (json && json.code === 200 && json.result) {
      applyResult(json.result)
      saveFormState()
      /* 后台预加载先天 / 后天卦两张图：点开卦象弹窗即点即显（详情见 preloadGuaImages） */
      preloadGuaImages(json.result)
      /* 记入排盘历史（utils/psaHistory.js：同参数去重刷时间戳、按发起时间倒序、持久化） */
      historyRecords.value = addPanHistory(
        currentGender.value,
        {
          year: curDateYear.value, month: curDateMonth.value, day: curDateDay.value,
          hour: curDateHour.value, minute: curDateMin.value,
        },
        currentBirthPlace.value,
        currentLongitude.value,
        startedAt
      )
      try {
        sessionStorage.setItem(PSA_RESULT_KEY, JSON.stringify(json.result))
        sessionStorage.setItem(PSA_GENDER_KEY, currentGender.value)
        sessionStorage.setItem(PSA_SOLAR_TIME_KEY, currentSolarTime.value)
        sessionStorage.setItem(PSA_SELECTED_TIME_KEY, selectedDate)
      } catch (e) { /* empty */ }
      if (!isAuto) showToast(TOAST_PAIPAN_SUCCESS)
    } else {
      currentResult.value = null
      gridHtml.value = ''
      if (!isAuto) showToast(json && json.result ? TOAST_PAIPAN_EMPTY : TOAST_PAIPAN_FAIL)
    }
  } catch (err) {
    console.error('[排盘] 请求异常：', err?.message || err)
    /* 限流类异常恒弹 toast */
    const limitToast = rateLimitToastOf(err)
    if (limitToast) showToast(limitToast)
    else if (!isAuto) showToast(TOAST_PAIPAN_FAIL)
  } finally {
    hideLoading()
  }
}

function onGenderChange(g) {
  /* 切性别不立即排盘，先进确认弹窗 */
  if (currentGender.value === g) return
  openArrangeDialog({ gender: g })
}

function onDatePickerConfirm(payload) {
  /* 直接取五件套并挂进确认闸门 */
  if (payload && payload.year) {
    openArrangeDialog({
      year: payload.year, month: payload.month, day: payload.day,
      hour: payload.hour, minute: payload.minute,
    })
  }
}

function onCityPickerConfirm(data) {
  /* 城市确认同样先走确认闸门 */
  if (data && data.province && data.city) {
    openArrangeDialog({
      birthPlace: data.province + data.city,
      /* 城市真实经度，缺失回退默认 */
      longitude: Number.isFinite(data.longitude)
        ? data.longitude
        : getCityLongitude(data.province, data.city, DEFAULT_LONGITUDE),
    })
  }
  showCityPicker.value = false
}

function onDatePickerCancel() { showDatePicker.value = false }
function onCityPickerCancel() { showCityPicker.value = false }

const showGuaDetailMask = ref(false), guaImgHtml = ref(''), guaTitleHtml = ref(''),
  guaShapeText = ref(''), guaContentHtml = ref('')
/** 当前弹窗展示的卦（名 + 先天/后天），供加载失败「重新加载」复用 */
const guaCur = ref({ name: '', type: '' })

/* 卦图加载状态缓存，避免重复请求 */
const guaImgState = new Map()

function guaImgSrcOf(data) {
  return GUA_IMG_PATH + data.img + '.png'
}

/** 后台探测一张卦图并记录结果（不弹任何 UI） */
function probeGuaImg(src) {
  if (guaImgState.has(src)) return
  guaImgState.set(src, 'loading')
  const probe = new Image()
  probe.onload = function () { guaImgState.set(src, 'loaded') }
  probe.onerror = function () { guaImgState.set(src, 'failed') }
  probe.src = src
}

/** 排盘成功后调用：后台预加载先天 / 后天卦两张图，弹窗点击即开即显 */
function preloadGuaImages(result) {
  if (!result) return
  ;[result.先天卦, result.后天卦].forEach(function (name) {
    if (!name) return
    const data = getGuaContentByName(String(name))
    if (data) probeGuaImg(guaImgSrcOf(data))
  })
}

/* 弹窗图片区三态 HTML */
const GUA_IMG_LOADING_HTML =
  '<div class="gua-img-loading">' +
    '<div class="gua-img-spinner"></div>' +
    '<p class="gua-img-text">卦象加载中…</p>' +
  '</div>'
const GUA_IMG_ERROR_HTML =
  '<div class="gua-img-error">' +
    '<p class="gua-img-error-text">图片加载失败，请检查网络后重试</p>' +
    '<button class="gua-img-retry" type="button">重新加载</button>' +
  '</div>'

function showGuaDetailFn(guaName, type) {
  const data = getGuaContentByName(guaName)
  if (!data) {
    console.warn('[卦象] 未找到:', guaName)
    return
  }
  guaCur.value = { name: guaName, type: type }
  guaTitleHtml.value = '<span class="gua-type">' + type + '</span><span class="gua-name">' + guaName + '</span>'
  guaShapeText.value = data.ybShape || ''
  const html = '<div class="gua-section"><div class="gua-section-text" style="white-space:pre-line">' + (type === '先天卦' ? (data.innateGua || '--') : (data.postnatalGua || '--')) + '</div></div>'
  guaContentHtml.value = html
  showGuaDetailMask.value = true
  /* 三态取图：缓存命中直接渲染（秒开），否则微光占位 + 预加载淡入 */
  const imgSrc = guaImgSrcOf(data)
  const cached = guaImgState.get(imgSrc)
  if (cached === 'loaded') {
    guaImgHtml.value = '<img class="gua-img-fadein" src="' + imgSrc + '" alt="' + guaName + '">'
    return
  }
  if (cached === 'failed') {
    guaImgHtml.value = GUA_IMG_ERROR_HTML
    return
  }
  guaImgHtml.value = GUA_IMG_LOADING_HTML
  guaImgState.set(imgSrc, 'loading')
  let done = false
  const preload = new Image()
  preload.onload = function () {
    if (done) return
    done = true
    guaImgState.set(imgSrc, 'loaded')
    /* 弹窗已被关掉就只记账不出图，下次打开走缓存秒开 */
    if (!showGuaDetailMask.value) return
    guaImgHtml.value = '<img class="gua-img-fadein" src="' + imgSrc + '" alt="' + guaName + '">'
  }
  preload.onerror = function () {
    if (done) return
    done = true
    guaImgState.set(imgSrc, 'failed')
    if (!showGuaDetailMask.value) return
    guaImgHtml.value = GUA_IMG_ERROR_HTML
  }
  preload.src = imgSrc
}

/** 失败态点「重新加载」：清掉 failed 缓存再走一遍（弹窗组件委托点击派发 retry） */
function onGuaImgRetry() {
  const cur = guaCur.value
  if (!cur.name) return
  const data = getGuaContentByName(cur.name)
  if (data) guaImgState.delete(guaImgSrcOf(data))
  showGuaDetailFn(cur.name, cur.type)
}

function onGuaClick(type) {
  const name = type === 'xiantian' ? guaText.value.xiantian : guaText.value.houtian
  if (!name || name === '--' || name === 'null') {
    /* 无卦名（未排盘 / 旧数据缺键）⇒ 补发一次排盘 */
    doPaiPan(false)
    return
  }
  showGuaDetailFn(name, type === 'xiantian' ? '先天卦' : '后天卦')
}

/* 截屏：整页截图后预览保存 */
const pageRoot = ref(null)
const captureShow = ref(false)
const captureUrl = ref('')
const captureFilename = ref('元局紫微命盘.png')

async function onCapture() {
  if (!pageRoot.value) return
  showLoading()
  /* 截屏期间把渐变字降为实色（html2canvas 不支持 background-clip） */
  pageRoot.value.classList.add('is-capturing')
  try {
    /* 文件名带时间戳，多次截屏互不覆盖（YYYYMMDD-HHmmss） */
    const d = new Date()
    captureFilename.value =
      '元局紫微命盘-' +
      d.getFullYear() +
      pad2(d.getMonth() + 1) +
      pad2(d.getDate()) +
      '-' +
      pad2(d.getHours()) +
      pad2(d.getMinutes()) +
      pad2(d.getSeconds()) +
      '.png'
    captureUrl.value = await captureElement(pageRoot.value)
    captureShow.value = true
  } catch (e) {
    showToast('截屏失败，请重试')
  } finally {
    hideLoading()
    pageRoot.value.classList.remove('is-capturing')
  }
}

/* 窗口尺寸变化：重算方位标签与线段 */
let resizeTimer = null
function onResize() {
  if (resizeTimer) clearTimeout(resizeTimer)
  resizeTimer = setTimeout(function () {
    if (!currentResult.value) return
    fitStars()
    addDirLabels()
    if (currentZhi) drawSanFangLines(currentZhi)
  }, RESIZE_DEBOUNCE)
}

onMounted(function () {
  // 恢复表单里的生辰
  if (_saved && _saved.dateText) {
    const dm = _saved.dateText.match(DATE_TEXT_REGEX)
    if (dm) {
      curDateYear.value = parseInt(dm[1])
      curDateMonth.value = parseInt(dm[2])
      curDateDay.value = parseInt(dm[3])
      curDateHour.value = parseInt(dm[4])
      curDateMin.value = parseInt(dm[5])
    }
  }
  // 优先复用缓存的排盘结果；否则自动请求一次
  let cached = null
  try {
    cached = JSON.parse(sessionStorage.getItem(PSA_RESULT_KEY))
  } catch (e) { /* empty */ }
  if (cached) {
    currentResult.value = cached
    const g = sessionStorage.getItem(PSA_GENDER_KEY)
    if (g) currentGender.value = g
    const s = sessionStorage.getItem(PSA_SOLAR_TIME_KEY)
    if (s) currentSolarTime.value = s
    applySizhu(cached)
    renderChart(cached)
  } else {
    doPaiPan(true)
  }
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(function () {
  window.removeEventListener('resize', onResize)
  if (resizeTimer) clearTimeout(resizeTimer)
  _pendingTimers.forEach(function (t) { clearTimeout(t) })
  longPressTimers.forEach(function (t) { clearTimeout(t) })
  longPressTimers.clear()
})
</script>

<style scoped>
/* 页面外壳 */
.mingpan-page {
  /* 导航出血量 = 本页内边距 */
  --cmp-bleed-top: 6px;
  --cmp-bleed-x: 2px;
  /* 12 宫字体 */
  --font-t: var(--font-songti, 'Noto Serif SC', serif);
  --font-s: var(--font-songti, 'Noto Serif SC', serif);
  /* 宫位行高（4 行 × 126px + 发丝线） */
  --cell-h: 126px;
  --gap: 1px;
  /* 盘面主题变量：恒用暗色值，亮色只切外围 */
  --mp-hairline: rgba(227, 194, 126, 0.16);        /* 网格发丝线 */
  --mp-frame-bg: radial-gradient(ellipse at 50% 0%, rgba(227, 194, 126, 0.04) 0%, transparent 50%),
    linear-gradient(145deg, rgba(14, 19, 29, 0.6), rgba(6, 8, 13, 0.7));
  --mp-frame-border: rgba(227, 194, 126, 0.13);
  /* 板面半透明，让背景太极隐约透出 */
  --mp-cell-bg: linear-gradient(168deg, rgba(19, 24, 36, 0.74) 0%, rgba(8, 10, 16, 0.82) 100%);
  --mp-ink-strong: rgba(239, 231, 214, 0.88);      /* 天干 / 地支 */
  --mp-ink-name: rgba(233, 210, 156, 0.95);        /* 宫位名 */
  --mp-ink-sub: rgba(201, 179, 126, 0.85);         /* 十二长生 / 角标 / 流年小限标签 */
  --mp-ink-sub-faint: rgba(201, 179, 126, 0.7);    /* 博士将前岁前 / 大运年份 */
  /* 左下角三类小星分色 */
  --mp-corner-suiqian: #e9c979;                    /* 流年岁前星（如 官符）—— 暖金 */
  --mp-corner-jiangqian: #7fd6c4;                  /* 流年将前星（如 将星）—— 青碧 */
  --mp-corner-boshi: #d7a6e8;                      /* 十二博士星（如 大耗）—— 粉紫 */
  --mp-name-shadow: 0 1px 3px rgba(0, 0, 0, 0.65);
  --mp-center-bg: var(--mp-cell-bg);               /* 中宫背景 = 12 宫同底 */
  --mp-center-ink: #c9b37e;                        /* 中宫标签 / 值 */
  --mp-center-ink-hi: #f7e7be;                     /* 中宫五行局 / 命主身主 */
  --mp-center-dir: rgba(201, 179, 126, 0.5);       /* 中宫四边方位字（正南/正北/正东/正西）：辅助信息，弱于字段标签 */
  --mp-center-inner-border: rgba(227, 194, 126, 0.22); /* 中宫内容背景框：只画边框不要底色 */
  --mp-chip-bg: rgba(227, 194, 126, 0.05);         /* 命主身主 / 生肖闰月 / 四柱小盒 */
  --mp-chip-border: rgba(255, 255, 255, 0.06);
  --mp-chip-border-gold: rgba(227, 194, 126, 0.12);
  --mp-divider: rgba(227, 194, 126, 0.16);         /* 中宫内分隔线 */
  --mp-divider-faint: rgba(227, 194, 126, 0.1);
  --mp-sf-line: rgba(227, 194, 126, 0.58);         /* 三方四正连线 */

  /* 柔彩层次令牌：墨盘档 */
  --mp-accent: #d9bc82;                            /* 关键宫名 / 五行局 / 选中标记 */
  --mp-accent-strong: #e3c27e;                     /* 滑块高亮片 */
  --mp-accent-on: #1b1508;                         /* 强调底上的文字 */
  --mp-label-ink: rgba(205, 183, 139, 0.78);       /* 流年/小限/命主等标签 */
  --mp-value-ink: rgba(243, 235, 218, 0.9);        /* 流年/小限等数值 */
  --mp-meta-ink: rgba(127, 214, 196, 0.82);        /* 次要数据（青碧系） */
  --mp-daxian-ink: rgba(226, 138, 175, 0.82);      /* 大限/小限/流年 */
  --mp-gan-ink: rgba(212, 181, 122, 0.82);         /* 天干（轻） */
  --mp-track-bg: rgba(6, 8, 13, 0.5);              /* 分段控件轨道 */
  --mp-track-border: rgba(227, 194, 126, 0.16);
  --mp-thumb-bg: linear-gradient(180deg, #d9bc82 0%, #b18c4e 100%);
  --mp-selected-bg: rgba(227, 194, 126, 0.13);     /* 平铺板选中格 */
  --mp-selected-border: rgba(227, 194, 126, 0.4);

  /* 字体令牌：宫名/星曜用宋体，小号数值用黑体 */
  --font-t: 'Noto Serif SC', 'Source Han Serif SC', 'Source Han Serif CN', 'Songti SC', 'STSong', 'Microsoft YaHei', sans-serif;
  --font-s: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'Hiragino Sans GB', 'Heiti SC', sans-serif;
  /* 三块板标题字号 */
  --mp-sec-title-fs: 0.68rem;

  min-height: 100%;
  /* 左右 2px 与 --cmp-bleed-x 等值 */
  padding: 6px 2px calc(28px + env(safe-area-inset-bottom));
  font-family: var(--font-songti, 'Noto Serif SC', serif);
  /* 禁止合成粗体/斜体，避免笔画发糊 */
  font-synthesis: none;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: geometricPrecision;
  color: var(--qm-text-main, #efe7d6);
  background: var(--qm-page-gradient, linear-gradient(180deg, #0e131d 0%, #06080d 100%));
  box-sizing: border-box;
}

/* 通用面板：左右不留边，只保留上下发丝线 */
.qm9-card {
  border-radius: 0;
  background: var(--qm-panel-bg, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--qm-card-border, rgba(227, 194, 126, 0.18));
  border-left: 0;
  border-right: 0;
}

/* 生辰 + 性别：吸顶常驻，毛玻璃底横贯整屏 */
.birth-row {
  position: sticky;
  top: var(--qm-header-h, 54px);
  z-index: 15;
  display: flex;
  align-items: stretch;
  gap: 8px;
  margin: 0 calc(-1 * var(--cmp-bleed-x, 2px));
  padding: 0 var(--cmp-bleed-x, 2px) 8px;
  background: var(--qm-nav-bg, rgba(14, 19, 29, 0.72));
  /* 不用 color-mix，html2canvas 解析不了会截屏失败 */
  backdrop-filter: blur(12px) saturate(140%);
  -webkit-backdrop-filter: blur(12px) saturate(140%);
}
.birth-card {
  /* 城市字段与性别组同宽 84px */
  --form-side-w: 84px;
  flex: 1 1 auto;
  display: flex;
  align-items: stretch;
  gap: 8px;
  min-width: 0;
  padding: 3px;
  border-radius: 0;
  background: var(--qm-panel-bg, rgba(255, 255, 255, 0.03));
  /* 只保留下边框，分割线由导航发丝线承担 */
  border-bottom: 1px solid var(--qm-card-border, rgba(227, 194, 126, 0.18));
}
.birth-divider {
  width: 1px;
  /* 竖线固定 18px 并垂直居中 */
  height: 18px;
  align-self: center;
  background: var(--qm-card-border, rgba(227, 194, 126, 0.18));
}
.birth-field {
  flex: 1 1 auto;
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  height: 40px;
  padding: 0 9px;
  border: 0;
  border-radius: 2px;
  background: transparent;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: background 0.2s ease;
}
.birth-field:active {
  background: rgba(227, 194, 126, 0.1);
}
/* 城市字段与性别组严格等宽（--form-side-w），生辰字段 flex:1 吃掉剩余空间 */
.birth-field-city {
  flex: 0 0 var(--form-side-w);
  width: var(--form-side-w);
}
.birth-label {
  flex-shrink: 0;
  font-size: 11px;
  letter-spacing: 0.04em;
  color: var(--qm-text-label, #655c4c);
}
.birth-value {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: var(--qm-gold, #e3c27e);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* 打码态：星号与标题同档、竖向居中 */
.birth-value.is-masked {
  font-family: var(--font-s);
  font-size: 11px;
  letter-spacing: 0;
  line-height: 1;
  transform: translateY(1px);
}
/* 性别分段滑块：轨道 + 高亮片 + 浮层按钮 */
.gender-group {
  flex: 0 0 var(--form-side-w);
  width: var(--form-side-w);
  display: flex;
  gap: 0;
  position: relative;
  padding: 3px;
  border-radius: 5px;
  background: var(--mp-track-bg);
  border: 1px solid var(--mp-track-border);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.18);
}
.gender-thumb {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 3px;
  /* 等宽双档：片宽 = (轨宽 - 左右内衬 6px) / 2；右档位移 = 自身宽 */
  width: calc(50% - 3px);
  border-radius: 3px;
  background: var(--mp-thumb-bg);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
  transform: translateX(0);
  transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
}
.gender-thumb.is-right {
  transform: translateX(100%);
}
.gender-btn {
  position: relative;
  z-index: 1;
  flex: 1 1 0;
  width: auto;
  height: 34px;
  padding: 0;
  border: 0;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  color: var(--mp-label-ink);
  background: transparent;
  cursor: pointer;
  transition: color 0.22s ease;
  -webkit-tap-highlight-color: transparent;
}
.gender-btn.is-active {
  color: var(--mp-accent-on);
}
.gender-btn:active {
  color: var(--mp-accent-on);
}
@media (prefers-reduced-motion: reduce) {
  .gender-thumb,
  .gender-btn {
    transition: none;
  }
}

/* 出生地 + 真太阳时细条 */
.place-row {
  margin-top: 6px;
}
.place-field {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 9px;
  border-radius: 0;
  background: var(--qm-panel-bg, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--qm-card-border, rgba(227, 194, 126, 0.18));
  border-left: 0;
  border-right: 0;
  font-family: inherit;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease;
}
.place-field:active {
  border-color: var(--qm-highlight-border, rgba(227, 194, 126, 0.55));
  background: rgba(227, 194, 126, 0.06);
}
.place-value {
  flex-shrink: 0;
  font-size: 12px;
  font-weight: 700;
  color: var(--qm-gold, #e3c27e);
  white-space: nowrap;
}
.place-solar {
  margin-left: auto;
  min-width: 0;
  font-size: 10.5px;
  letter-spacing: 0.02em;
  color: var(--qm-warm-gray, #9c9078);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 倪师解卦标题行 */
.nishi-head {
  flex: 0 0 100%; /* 独占板内首行，把两张 gua-card 挤到下一行 */
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px; /* px-to-viewport-ignore：与 .dc-head 同值 */
  margin-bottom: 8px; /* px-to-viewport-ignore：与下方双卡拉开间距 */
}
.nishi-yao {
  display: block; /* 去 inline SVG 基线间隙 */
  width: 13px; /* px-to-viewport-ignore：与 .dc-head-icon 同尺寸 */
  height: 13px; /* px-to-viewport-ignore：六爻等比缩放可见（每爻约 1px） */
  flex-shrink: 0;
  filter: drop-shadow(0 0 3px rgba(227, 194, 126, 0.35));
}
.nishi-tj-ring {
  fill: none;
  stroke: var(--qm-gold, #e3c27e);
  stroke-width: 1.5;
}
.nishi-tj-fish {
  fill: var(--qm-gold, #e3c27e);
}
.nishi-tj-dot {
  fill: var(--qm-gold, #e3c27e);
}
.nishi-title {
  display: flex; /* 与图标等高 + flex 居中 ⇒ 文字盒垂直中心严格对齐图标中心 */
  align-items: center;
  height: 13px; /* px-to-viewport-ignore：与 .nishi-yao 同高 */
  font-family: var(--font-t);
  font-size: 12px; /* px-to-viewport-ignore：比默认增大一档 */
  font-weight: 700;
  line-height: 1; /* 锁行高：默认 normal（宋体约 1.3）会撑高文字盒致视觉偏移 */
  letter-spacing: 0.12em;
  color: var(--qm-gold, #e3c27e);
  text-indent: 0.12em; /* 抵消末字右字距，使整行视觉居中 */
}

/* 先天卦 / 后天卦双卡 */
.gua-row {
  display: flex;
  flex-wrap: wrap; /* 标题行独占首行，两卡换行等分 */
  align-items: stretch;
  justify-content: center;
  gap: 10px;
  margin-top: 0;
  /* 卦卡整体背景板，与命盘同款令牌 */
  padding: 6px; /* px-to-viewport-ignore */
  border: 1px solid var(--mp-frame-border);
  border-radius: 2px; /* px-to-viewport-ignore */
  background: var(--mp-frame-bg);
}

/* 盘面显示控制条：4 组勾选项 */
.display-controls {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  /* 标题行与按钮行的垂直间距 */
  gap: 18px; /* px-to-viewport-ignore */
  margin-top: 8px; /* px-to-viewport-ignore */
  /* 开关整体背景板，与命盘同款令牌 */
  padding: 6px; /* px-to-viewport-ignore */
  border: 1px solid var(--mp-frame-border);
  border-radius: 2px; /* px-to-viewport-ignore */
  background: var(--mp-frame-bg);
}
/* 标题行：设置图标 + 「盘局设置」，横向居中于按钮上方 */
.dc-head {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px; /* px-to-viewport-ignore */
}
.dc-head-icon {
  display: block; /* 去掉 inline SVG 的基线间隙，与文字严格同轴居中 */
  width: 13px; /* px-to-viewport-ignore */
  height: 13px; /* px-to-viewport-ignore */
  flex-shrink: 0;
  color: var(--qm-gold, #e3c27e);
}
.dc-head-title {
  display: flex; /* 与图标等高 + flex 居中 */
  align-items: center;
  height: 13px; /* px-to-viewport-ignore：与 .dc-head-icon 同高 */
  font-family: var(--font-t);
  font-size: 12px; /* px-to-viewport-ignore：比默认增大一档 */
  font-weight: 700;
  line-height: 1; /* 锁行高，消除默认 normal 的行盒撑高偏移 */
  letter-spacing: 0.12em;
  color: var(--qm-gold, #e3c27e);
  text-indent: 0.12em; /* 抵消末字右字距，使「图标+文字」整块视觉居中（同 .nishi-title 方案） */
}
/* 按钮行：四个勾选项等分横排（flex:1 平分背景板内宽） */
.dc-row {
  display: flex;
  align-items: center;
  gap: 6px; /* px-to-viewport-ignore */
}
.dc-item {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px; /* px-to-viewport-ignore */
  /* 与 .gua-card 同口径，高度自然一致 */
  padding: 6px 2px; /* px-to-viewport-ignore */
  border: 1px solid var(--qm-cell-border, rgba(227, 194, 126, 0.13));
  border-radius: 4px; /* px-to-viewport-ignore：苹果风小圆角 */
  background: var(--qm-gua-card-bg, rgba(255, 255, 255, 0.03));
  font-family: var(--font-t);
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s, box-shadow 0.2s;
  -webkit-tap-highlight-color: transparent;
}
.dc-item:active {
  background: var(--mp-selected-bg);
}
.dc-item.is-on {
  border-color: var(--mp-selected-border);
  background: var(--mp-selected-bg);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}
/* 勾选框：透明底方框，勾选时金色对勾 */
.dc-check {
  position: relative;
  flex-shrink: 0;
  width: 13px; /* px-to-viewport-ignore */
  height: 13px; /* px-to-viewport-ignore */
  border-radius: 3px; /* px-to-viewport-ignore：与按钮圆角同族 */
  border: 1.5px solid var(--mp-label-ink);
  background: transparent;
  transition: border-color 0.2s, background 0.2s;
}
.dc-check svg {
  position: absolute;
  inset: 0; /* 铺满内容区（border 内），对勾绝不超出方框 */
  display: block;
  stroke: var(--mp-accent-on); /* 选中底上的对勾：暗盘深墨 / 亮盘近白 */
  opacity: 0;
  transform: scale(0.4);
  transform-origin: 50% 50%;
  transition: opacity 0.2s, transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.dc-item.is-on .dc-check {
  border-color: var(--mp-accent-strong);
  background: var(--mp-accent-strong);
}
.dc-item.is-on .dc-check svg {
  opacity: 1;
  transform: scale(1);
}
.dc-label {
  font-size: 10px; /* px-to-viewport-ignore */
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
  color: var(--mp-label-ink);
  transition: color 0.2s;
}
.dc-item.is-on .dc-label {
  color: var(--mp-accent);
}

/* 显隐规则：用 visibility 保占位，隐藏时盘面不重排 */
.mingpan-page .cell .ly-liunian,
.mingpan-page .cell .ly-xiaoxian,
.mingpan-page .cell .ly-row,
.mingpan-page .ming-inner .mi-row-2,
.mingpan-page .ming-inner .sz-section {
  transition: opacity 0.6s ease, visibility 0.6s ease;
}
.mingpan-page.hide-liunian .cell .ly-liunian,
.mingpan-page.hide-xiaoxian .cell .ly-xiaoxian {
  visibility: hidden !important;
  opacity: 0 !important;
}
/* 流年 + 小限都关：整行不可见但保留行占位（不再 collapse） */
.mingpan-page.hide-ly-row .cell .ly-row {
  visibility: hidden !important;
  opacity: 0 !important;
}
.mingpan-page.hide-main-info .ming-inner .mi-row-2 {
  visibility: hidden !important;
  opacity: 0 !important;
}
.mingpan-page.hide-sizhu .ming-inner .sz-section {
  visibility: hidden !important;
  opacity: 0 !important;
}
.gua-card {
  flex: 1 1 0;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  /* 高度由内容撑起（标签/卦名 11px 字），上下各 6px padding 即可包裹，不再固定 44px */
  padding: 6px 16px; /* px-to-viewport-ignore */
  /* 小圆角矩形，px-to-viewport-ignore 保持绝对 2px */
  border-radius: 2px; /* px-to-viewport-ignore */
  font-family: inherit;
  background: var(--qm-gua-card-bg, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--qm-cell-border, rgba(227, 194, 126, 0.13));
  cursor: pointer;
  transition: background 0.2s ease, opacity 0.2s ease;
}
.gua-card:active {
  background: rgba(227, 194, 126, 0.08);
}
.gua-card-label {
  flex-shrink: 0;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.12em;
  background: linear-gradient(135deg, var(--qm-gold-deep, #c9a34d), var(--qm-gold, #e3c27e));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}
.gua-card-dash {
  flex-shrink: 0;
  width: 18px;
  height: 2px;
  border-radius: 1px;
  background: var(--qm-underline, linear-gradient(90deg, transparent 0%, #e3c27e 50%, transparent 100%));
}
.gua-card-value {
  min-width: 0;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  background: var(--qm-gold-text-gradient, linear-gradient(180deg, #f7e7be 0%, #e3c27e 45%, #c9a34d 100%));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
}
/* 截屏时渐变字改纯金实色 */
.mingpan-page.is-capturing .gua-card-label,
.mingpan-page.is-capturing .gua-card-value {
  background: none;
  -webkit-text-fill-color: var(--qm-gold, #e3c27e);
  color: var(--qm-gold, #e3c27e);
}
.gua-card-value.is-empty {
  font-size: 10px;
  font-weight: 400;  letter-spacing: 0.04em;
  background: none;
  -webkit-text-fill-color: currentcolor;
  color: var(--qm-warm-gray, #9c9078);
}

/* 四柱卡：竖向干支随五行着色 */
.qm9-sizhu {
  margin-top: 8px;
  padding: 9px 0;
}
.sizhu-cols {
  display: flex;
}
.sizhu-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.sizhu-label {
  font-size: 10px;
  line-height: 1;
  letter-spacing: 0.14em;
  text-indent: 0.14em;
  color: var(--qm-gold, #e3c27e);
}
.sizhu-pair {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  font-size: 12px;
  line-height: 1;
  font-weight: 700;
}
.sizhu-char {
  font-size: 12px;
}

/* 盘面背景板：与生辰行的间距由 birth-row padding 承担 */
.grid-panel {
  margin-top: 0;
  padding: 8px 0;
  border-radius: 0;
  background: var(--qm-panel-bg, rgba(255, 255, 255, 0.03));
  border: 1px solid var(--qm-card-border, rgba(227, 194, 126, 0.18));
  border-left: 0;
  border-right: 0;
  /* 抬到太极氛围层之上 */
  position: relative;
  z-index: 1;
}

/* 暗色专属太极氛围层：sticky 满屏居中，不挡交互 */
.mp-taiji-decor {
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

.mp-taiji-ring {
  width: min(680px, 95vmin);
  height: min(680px, 95vmin);
  opacity: 0.08;
  animation: mpTaijiRotate 90s linear infinite;
  filter: drop-shadow(0 0 20px rgba(251, 191, 36, 0.3));
  will-change: transform;
}

.mp-taiji-ring svg {
  width: 100%;
  height: 100%;
  display: block;
}

@keyframes mpTaijiRotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

/* 减弱动效：太极停转（仍显示但静止，装饰不抢戏） */
@media (prefers-reduced-motion: reduce) {
  .mp-taiji-ring {
    animation: none;
  }
}

/* 长按提示小字 */
.chart-hint {
  margin: 6px 0 0;
  padding: 0;
  text-align: center;
  font-size: 0.6rem; /* 缩小一档 */
  font-weight: 700; /* 加粗 */
  line-height: 1.4;
  letter-spacing: 0.08em;
  /* 跟随主题强调金 */
  color: var(--qm-gold, #e3c27e);
}

/* 12 宫外层背景板：细边框 + 2px 圆角 */
.chart-frame {
  margin-top: 8px;
  border: 1px solid var(--mp-frame-border);
  border-radius: 2px;
  padding: 0;
  background: var(--mp-frame-bg);
  position: relative;
  box-shadow: inset 0 1px 0 rgba(247, 231, 190, 0.05);
}

/* 大限平铺区：6 列 × 2 行，同款发丝线网格 */
.daxian-board {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: auto repeat(2, auto); /* 标题行 + 2 行大限项 */
  gap: var(--gap);
  margin-top: 8px;
  border: 1px solid var(--mp-frame-border);
  border-radius: 2px;
  background: var(--mp-hairline);
  overflow: hidden;
}
/* 标题行左对齐，三块板起点统一 */
.daxian-board .daxian-head,
.xiaoxian-board .daxian-head,
.liunian-board .daxian-head {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 5px;
  padding: 0 8px; /* 左内距即三块板标题的统一起点 */
  min-height: 30px;
  background: var(--mp-cell-bg);
  color: var(--qm-gold, #e3c27e);
}
.daxian-board .daxian-head-icon,
.xiaoxian-board .daxian-head-icon,
.liunian-board .daxian-head-icon {
  display: block; /* 去 inline SVG 基线间隙 */
  width: 18px; /* 印章带字，略放大保证可辨 */
  height: 18px;
  flex-shrink: 0;
}
/* 印章中心「大 / 小 / 流」字：SVG text 需显式给字体/字号（不继承 stroke 组属性） */
.daxian-board .daxian-seal-char,
.xiaoxian-board .daxian-seal-char,
.liunian-board .daxian-seal-char {
  font-family: var(--font-t);
  font-size: 11px;
  font-weight: 700;
}
.daxian-board .daxian-head-title,
.xiaoxian-board .daxian-head-title,
.liunian-board .daxian-head-title {
  display: flex; /* 与图标等高 + flex 居中 ⇒ 文字盒严格对齐图标中心 */
  align-items: center;
  height: 18px; /* 与 .daxian-head-icon 同高 */
  font-family: var(--font-t);
  font-size: var(--mp-sec-title-fs, 0.68rem); /* 三块板标题专用令牌 */
  font-weight: 700;
  letter-spacing: 0.1em;
  text-indent: 0; /* 左对齐无需居中补偿 */
  line-height: 1;
}
/* 标题行提示文字，紧跟标题右侧 */
.xiaoxian-board .board-hint,
.liunian-board .board-hint {
  margin-left: 5px; /* px-to-viewport-ignore：与 .daxian-head 的 gap:5px 合计 10px */
  font-family: var(--font-s);
  font-size: 0.5rem;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: var(--qm-text-dim, #8b8271);
  line-height: 1;
}
.daxian-board .daxian-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 0;
  min-height: 42px;
  padding: 5px 2px;
  border: 0;
  border-radius: 0;
  background: var(--mp-cell-bg);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s ease;
}
.daxian-board .daxian-item:active {
  background: var(--mp-selected-bg); /* 按压态背景 */
}
.daxian-board .daxian-value {
  font-family: var(--font-s);
  font-size: 0.5rem; /* 与宫内大限行同字号 */
  font-weight: 600;
  color: var(--mp-daxian-ink); /* 与宫内大限行同色系（亮色主题下方另有覆盖） */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.daxian-board .daxian-ganzhi {
  font-family: var(--font-s);
  font-size: 0.46rem;
  font-weight: 600;
  color: var(--mp-ink-strong);
  white-space: nowrap;
}

/* 小限 / 流年平铺区：10 列 × 6 行 */
.xiaoxian-board,
.liunian-board {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  /* 行高 auto，折叠时不残留空轨道 */
  grid-auto-rows: auto;
  gap: var(--gap);
  margin-top: 8px;
  border: 1px solid var(--mp-frame-border);
  border-radius: 2px;
  background: var(--mp-hairline);
  overflow: hidden;
}
.xiaoxian-board .xiaoxian-item,
.liunian-board .liunian-item {
  display: flex;
  flex-direction: column; /* 数字 + 干支两行 */
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-width: 0;
  min-height: 34px; /* 双行高度 */
  padding: 3px 0;
  border: 0;
  border-radius: 0;
  background: var(--mp-cell-bg);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background 0.15s ease;
}
.xiaoxian-board .xiaoxian-item:active,
.liunian-board .liunian-item:active {
  background: var(--mp-selected-bg); /* 按压态背景 */
}
/* 选中态：柔金底 + 发丝内描边 */
.daxian-board .daxian-item.board-selected,
.xiaoxian-board .xiaoxian-item.board-selected,
.liunian-board .liunian-item.board-selected {
  background: var(--mp-selected-bg);
  box-shadow: inset 0 0 0 1px var(--mp-selected-border);
}
.xiaoxian-board .xiaoxian-num,
.liunian-board .liunian-num {
  font-family: var(--font-s);
  font-size: 0.5rem; /* 与大限值同字号 */
  font-weight: 600;
  color: var(--mp-daxian-ink); /* 与大限值同色系（亮色主题下方另有覆盖） */
  line-height: 1;
}
.xiaoxian-board .xiaoxian-ganzhi,
.liunian-board .liunian-ganzhi {
  font-family: var(--font-s);
  font-size: 0.42rem; /* 比大限干支（0.46rem）再小一档，10 列窄格容得下 */
  font-weight: 600;
  color: var(--mp-ink-strong); /* 与宫位右下角干支同令牌，暗/亮主题自动适配（字色由五行内联样式接管） */
  white-space: nowrap;
}

/* 展开区：常驻 DOM，display 切换显隐 */
.board-extra {
  grid-column: 1 / -1;
  display: none;
  background: transparent;
}
.board-extra-open {
  display: block;
}
.board-extra-inner {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: var(--gap);
  background: transparent;
}

/* 展开全部 / 收起按钮 */
.xiaoxian-board .board-toggle,
.liunian-board .board-toggle {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-height: 26px;
  padding: 4px 0;
  border: 0;
  border-radius: 0;
  background: var(--mp-cell-bg);
  color: var(--mp-accent); /* 展开按钮与关键宫同一强调色 */
  font-family: var(--font-s);
  font-size: 0.56rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-indent: 0.12em; /* 抵消末字右字距，整块视觉居中 */
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: color 0.15s ease;
}
/* 按下只变文字颜色 */
.xiaoxian-board .board-toggle:active,
.liunian-board .board-toggle:active {
  color: rgba(227, 194, 126, 0.55);
}
html[data-theme='light'] .mingpan-page .xiaoxian-board .board-toggle:active,
html[data-theme='light'] .mingpan-page .liunian-board .board-toggle:active {
  color: var(--mp-label-ink); /* 按下态次级灰 */
}
.board-toggle-icon {
  display: block;
  width: 10px;
  height: 10px;
  flex-shrink: 0;
  /* 箭头旋转带回弹 */
  transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.board-toggle-icon.is-open {
  transform: rotate(180deg) scale(1.12);
}

.board-empty {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  letter-spacing: 0.08em;
  color: var(--mp-label-ink); /* 空态文字色 */
  pointer-events: none;
}

.sf-line {
  stroke: var(--mp-sf-line, rgba(227, 194, 126, 0.58));
  stroke-width: 0.6; /* 细线，避免压过宫内文字 */
  stroke-dasharray: 7 5; /* 三方四正连线为虚线 */
  fill: none;
  pointer-events: none;
}

/* 长按宫位大图弹层 */
.zoom-layer {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 15px;
  /* 禁用文本选中与 iOS 长按 callout */
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
}
.zoom-mask {
  position: absolute;
  inset: 0;
  /* 半透明暗色压底 */
  background: rgba(3, 6, 12, 0.66);
}
.zoom-panel {
  /* 弹窗内统一宋体，覆盖 --font-s */
  --font-s: var(--font-t);
  font-family: var(--font-t);
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 300px;
  max-height: 86vh;
  padding: 14px 14px 4px;
  border-radius: 12px;
  background: rgba(14, 19, 29, 0.94);
  border: 1px solid rgba(227, 194, 126, 0.38);
  box-shadow: 0 12px 34px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
.zoom-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  margin-bottom: 12px;
}
.zoom-title {
  font-family: var(--font-t);
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--qm-gold-bright, #f7e7be);
}
/* 2.32 倍整体放大 */
.zoom-stage {
  width: 214px;   /* 92 * 2.32 */
  height: 292px;  /* 126 * 2.32 */
  position: relative;
  overflow: hidden;
  border: 1px solid var(--mp-hairline);
  background: var(--mp-frame-bg);
}
.zoom-scale {
  position: absolute;
  top: 0;
  left: 0;
  width: 92px;
  height: 126px;
  transform: scale(2.32); /* px-to-viewport-ignore */
  transform-origin: top left;
}
/* 弹层内宫位沿用盘面样式，仅覆盖尺寸 */
.zoom-scale .cell {
  width: 100%;
  height: 100%;
}
/* 弹窗内小字缩小一档；带 .cell 提高权重 */
.zoom-scale .cell .ly-row .ly-label { font-size: 0.42rem; }
.zoom-scale .cell .ly-row .ly-value { font-size: 0.4rem; }
.zoom-scale .cell .corner-tag span { font-size: 0.4rem; }
.zoom-scale .cell .tiangan-sub { font-size: 0.42rem; }
.zoom-scale .cell .tiangan,
.zoom-scale .cell .dizhi { font-size: 0.44rem; }
.zoom-close {
  flex: 0 0 auto;
  width: 120px;
  height: 34px;
  margin: 14px auto 6px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-indent: 0.2em;
  color: var(--qm-gold, #e3c27e);
  background: var(--qm-btn-gold-fill, rgba(227, 194, 126, 0.1));
  border: 1px solid rgba(227, 194, 126, 0.42);
  border-radius: 999px; /* px-to-viewport-ignore */
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.zoom-close:active {
  background: var(--qm-btn-gold-fill-hover, rgba(227, 194, 126, 0.2));
}
/* 过渡 */
.zoom-cell-enter-active,
.zoom-cell-leave-active { transition: opacity 0.24s ease; }
.zoom-cell-enter-active .zoom-panel,
.zoom-cell-leave-active .zoom-panel { transition: transform 0.24s cubic-bezier(0.33, 0, 0.2, 1), opacity 0.24s ease; }
.zoom-cell-enter-from,
.zoom-cell-leave-to { opacity: 0; }
.zoom-cell-enter-from .zoom-panel,
.zoom-cell-leave-to .zoom-panel { transform: scale(0.95) translateY(8px); opacity: 0; }

.grid-4x4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(4, var(--cell-h));
  gap: var(--gap);
  width: 100%;
  position: relative;
  /* 网格底色透出即分隔线 */
  background: var(--mp-hairline);
  border-radius: 0;
  overflow: hidden;
}

/* 宫位：墨蓝渐变底 + 发丝分隔线 */
.cell {
  background: var(--mp-cell-bg);
  border: 0;
  border-radius: 0;
  padding: 4px 4px 38px;
  display: flex;
  flex-direction: column;
  transition: none;
  position: relative;
  overflow: hidden;
  cursor: default;
  /* 宫位不做 transform 动画，反馈交给宫名 */
}

/* 选中态只由虚线连线和宫名脉冲表达 */

/* 地支/天干（贴右下角：地支在下、天干在上、长生更上）—— 纯文字，无底框 */
.cell .dizhi-wrap {
  position: absolute;
  right: 3px;
  bottom: 2px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0;
  z-index: 2;
  pointer-events: none;
}

.cell .tiangan {
  font-family: var(--font-t);
  font-size: 0.5rem;
  font-weight: 700;
  color: var(--mp-gan-ink); /* 天干轻 / 地支重的层次 */
  line-height: 1.15;
  margin-top: 3px; /* 与上方十二长生（帝旺等）拉开上下间距 */
}

.cell .dizhi {
  font-family: var(--font-t);
  font-size: 0.5rem;
  font-weight: 700;
  color: var(--mp-ink-strong);
  line-height: 1.15;
}

.cell .tiangan-sub {
  font-family: var(--font-t);
  font-size: 0.48rem;
  font-weight: 600;
  color: var(--mp-ink-sub);
  line-height: 1.2;
}

/* 宫位名（贴底、横向居中）：纯文字，无椭圆底 / 无边框 / 无下划线 */
.cell .gong-name {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 3px;
  transform: none;
  width: auto;
  max-width: none;
  text-align: center;
  font-family: var(--font-t);
  font-size: 0.55rem;
  font-weight: 700;
  line-height: 1;
  color: var(--mp-ink-name);
  padding: 0;
  text-shadow: var(--mp-name-shadow);
  z-index: 1;
  pointer-events: none;
  white-space: nowrap;
}

/* 关键宫：静态柔金强调 */
.cell .gong-name.hl {
  color: var(--mp-accent);
  font-weight: 700;
  text-shadow: none;
  animation: none;
}

/* 点击反馈：宫名果冻弹弹 + 红光脉冲 */
.cell .gong-name.name-pulse {
  color: var(--mp-daxian-ink); /* 柔玫瑰，选中态不刺眼 */
  font-weight: 900;
  text-shadow: 0 0 4px rgba(226, 138, 175, 0.28);
  animation: namePulse 0.95s ease-in-out 1 forwards;
  transform-origin: center center;
  z-index: 6;
}

/* 果冻弹弹关键帧；非 scoped 块另有同名副本 */
@keyframes namePulse {
  0%   { transform: scale(1, 1); }
  20%  { transform: scale(1.26, 0.78); }
  35%  { transform: scale(0.82, 1.24); }
  50%  { transform: scale(1.16, 0.88); }
  65%  { transform: scale(0.92, 1.1); }
  80%  { transform: scale(1.06, 0.96); }
  100% { transform: scale(1.12, 1.12); }
}

/* 次要宫名：暖灰标签色、字重 600 */
.cell .gong-name.sc {
  color: var(--mp-label-ink);
  font-weight: 600;
  text-shadow: none;
}

/* 流年/小限：两行两列 grid，布局属性与 buildCell 内联同步 */
.cell .ly-row {
  display: grid;
  grid-template-columns: auto auto;
  justify-content: start; /* 整组贴左 */
  padding-left: 1px; /* px-to-viewport-ignore：距宫位左边 1px */
  align-items: baseline; /* 宋体标签 / 黑体数值共享基线 */
  row-gap: 2px; /* 两行之间的窄间距 */
  column-gap: 3px; /* 标签与数值的间距 */
  margin-top: auto; /* 星曜区吃掉剩余高度后，本行组紧贴其下 */
  margin-bottom: 8px; /* 与下方大限/干支区拉开一段距离 */
  padding-top: 3px;
  flex-shrink: 0;
}

.cell .ly-row .ly-label {
  font-family: var(--font-t);
  font-size: calc(0.48rem * var(--lyfit, 1)); /* ×--lyfit 运行时自适应 */
  font-weight: 700;
  line-height: 1;     /* 锁定行高：默认 normal 因字体而异，是错位的另一半来源 */
  color: var(--mp-label-ink); /* 标签统一暖灰 */
  white-space: nowrap;
  text-align: right;  /* 标签列右对齐 */
}

.cell .ly-row .ly-value {
  font-family: var(--font-s);
  font-size: calc(0.46rem * var(--lyfit, 1)); /* ×--lyfit 运行时自适应 */
  font-weight: 700; /* 数值比标签更实 */
  line-height: 1;
  color: var(--mp-value-ink);
  white-space: nowrap;
  text-align: left;   /* 数值列左对齐 */
}
/* 两行数值分色 */
.cell .ly-row .ly-liunian.ly-value {
  color: var(--mp-meta-ink);
}
.cell .ly-row .ly-xiaoxian.ly-value {
  color: var(--mp-value-ink);
}

.cell .ly-row .ly-sep {
  font-size: 0.44rem;
  color: var(--mp-ink-sub-faint);
}

/* 大限区间：贴在宫名正上方、同轴居中 */
.cell .daxian-row {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 17px;
  text-align: center;
  font-family: var(--font-s);
  font-size: 0.5rem;
  font-weight: 600;
  color: var(--mp-daxian-ink); /* 柔玫瑰，无光晕 */
  text-shadow: none;
  letter-spacing: 0.02em;
  pointer-events: none;
  z-index: 1;
}

/* 左下角小星紧凑堆叠 */
.cell .corner-tag {
  position: absolute;
  left: 3px;
  bottom: 3px;
  display: flex;
  flex-direction: column;
  gap: 0;
  z-index: 2;
  pointer-events: none;
}

.cell .corner-tag span {
  display: block;
  font-family: var(--font-s);
  font-size: 0.46rem;
  font-weight: 600;
  line-height: 1.15;
  color: var(--mp-ink-sub-faint);
  white-space: nowrap;
}
/* 三类小星按类别分色，色相差异明显、不必依赖位置顺序即可对号入座 */
.cell .corner-tag span.ct-suiqian { color: var(--mp-corner-suiqian); }
.cell .corner-tag span.ct-jiangqian { color: var(--mp-corner-jiangqian); }
.cell .corner-tag span.ct-boshi { color: var(--mp-corner-boshi); }

/* 身宫标识：红底白字，两字纵向排列 */
.cell .shen-gong-tag {
  --sg-red: #ff3b3b;
  position: absolute;
  right: 3px;
  bottom: 72px;
  font-family: var(--font-t);
  font-size: 0.38rem;
  font-weight: 1000; /* 超出字库时由 font-synthesis 合成加粗 */
  font-synthesis: weight;
  -webkit-text-stroke: 0.15px currentColor; /* 白字补一点笔画厚度，小字号下更清楚 */
  color: #fbfbfc;               /* 红底白字 */
  z-index: 3;
  pointer-events: none;
  border-radius: 2px;           /* 稍加圆角 */
  width: auto;
  height: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0;
  border: none;                 /* 红底即色块，无需描边 */
  background: var(--sg-red);
  /* 盒体横向加宽、纵向收窄 */
  padding: 1px 3px;
  line-height: 1;
}

/* text-box 修剪行盒，让 ink 上下留白对称 */
.cell .shen-gong-tag > span {
  display: block;
  line-height: 1;
  text-align: center;
  text-box: trim-both text text;
}

/* 星曜列表（纵排成列、随星曜着色） */
.cell .star-list {
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  flex-wrap: nowrap;
  width: 100%;
  overflow: visible;
  padding-left: 1px;
  padding-top: 4px;
  margin-bottom: 1px;
  gap: 0;
  flex-shrink: 0;
}

.cell .star-item {
  /* 横排逐字成块，列宽恒为 1em，跨字体一致 */
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: var(--font-t);
  margin-right: 2px;
  flex-shrink: 0;
  /* 统一列高，消除参差 */
  min-height: calc(1.12rem + 0.46rem + 2px);
}

.cell .star-item:last-child {
  margin-right: 0;
}

/* 星名容器 + 逐字块：纵向堆叠、横向居中 */
.cell .star-item .st-main {
  display: flex;
  flex-direction: column;
  align-items: center;
  /* 字号由 --fit 统一控制 */
  font-size: calc(0.52rem * var(--fit, 1));
  font-weight: 700;
  color: #e3c27e;
  /* 小字号下不要额外字距，避免笔画之间被拉出空隙显得散 */
  letter-spacing: 0;
}

.cell .star-item .st-c {
  display: block;
  line-height: 1.15;
}

.cell .star-item.ziwei-star .st-main,
.cell .star-item .ziwei-star .st-main {
  color: #f7e7be !important;
  text-shadow: none;
  animation: none;
}

.cell .star-item .st-sub {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: calc(0.46rem * var(--fit, 1));
  font-weight: 600;
  color: #c9b37e;
  margin-top: 2px;
  letter-spacing: 0;
}

/* 四化字：红底白字方形印章 */
.cell .sihua-char {
  --sihua-red: #ff3b3b;
  display: inline-flex !important;
  align-items: center;              /* 垂直居中（交叉轴） */
  justify-content: center;          /* 水平居中（主轴） */
  box-sizing: border-box;
  width: 0.6rem;
  height: 0.6rem;                   /* 正方形：宽 = 高 */
  font-weight: 900 !important;
  font-size: 0.4rem !important;
  font-family: var(--font-t) !important;
  letter-spacing: 0;
  color: #fbfbfc !important;        /* 红底白字 */
  background: var(--sihua-red);
  border: none;                     /* 红底即色块，无需同色描边 */
  border-radius: 2px;               /* 稍加圆角 */
  box-shadow: none;
  padding: 0;
  margin-left: 0;
  line-height: 1 !important;        /* 加 !important 覆盖 .st-c 的行高 */
  text-align: center;
  text-shadow: none;
  vertical-align: middle;
  transform: translateY(2px);       /* 下移 2px：与上方亮度字留间距、不重叠 */
}

/* 中宫 ming-cell */
.ming-cell {
  grid-column: 2 / span 2;
  grid-row: 2 / span 2;
  background: var(--mp-center-bg) !important;
  user-select: none;
  -webkit-user-select: none;
  /* 四周 padding 给方位标签留出贴边空间 */
  padding: 15px 15px 13px !important;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  text-align: center !important;
  /* 块间留白由 flex 均匀分配：上不挤、下不空，字号与文字样式不变 */
  justify-content: space-evenly !important;
  position: relative;
  transition: none !important;
  pointer-events: none;
}

/* 中宫十二宫方位标签 */
.ming-cell .ming-dir {
  position: absolute;
  font-family: var(--font-t);
  font-size: 0.44rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  line-height: 1;
  color: var(--mp-center-dir);
  white-space: nowrap;
  pointer-events: none;
  transition: color 0.2s, text-shadow 0.2s;
}
.ming-cell .md-n { top: calc((15px - 0.44rem) / 2); left: 25%; transform: translateX(-50%); }
.ming-cell .md-s { bottom: calc((13px - 0.44rem) / 2); left: 75%; transform: translateX(-50%); }
.ming-cell .md-e {
  left: calc((15px - 0.44rem) / 2); top: 75%; transform: translateY(-50%);
  writing-mode: vertical-rl; text-orientation: mixed; letter-spacing: 0.16em;
}
.ming-cell .md-w {
  right: calc((15px - 0.44rem) / 2); top: 25%; transform: translateY(-50%);
  writing-mode: vertical-rl; text-orientation: mixed; letter-spacing: 0.16em;
}

/* 八隅宫方位标签 */
.ming-cell .md-tl { top: calc((15px - 0.44rem) / 2); left: 3px; }
.ming-cell .md-tr { top: calc((15px - 0.44rem) / 2); right: 3px; }
.ming-cell .md-bl { bottom: calc((13px - 0.44rem) / 2); left: 3px; }
.ming-cell .md-br { bottom: calc((13px - 0.44rem) / 2); right: 3px; }
.ming-cell .md-nt { top: calc((15px - 0.44rem) / 2); left: 75%; transform: translateX(-50%); }
.ming-cell .md-sb { bottom: calc((13px - 0.44rem) / 2); left: 25%; transform: translateX(-50%); }
.ming-cell .md-et {
  left: calc((15px - 0.44rem) / 2); top: 25%; transform: translateY(-50%);
  writing-mode: vertical-rl; text-orientation: mixed; letter-spacing: 0.16em;
}
.ming-cell .md-wb {
  right: calc((15px - 0.44rem) / 2); top: 75%; transform: translateY(-50%);
  writing-mode: vertical-rl; text-orientation: mixed; letter-spacing: 0.16em;
}

/* 选中方位字走柔青碧 */
.ming-cell .ming-dir.dir-glow {
  color: var(--mp-meta-ink);
  text-shadow: none;
  font-weight: 700;
}

/* 中宫内容背景框：只画细边框 */
.ming-cell .ming-inner {
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  border: 0.5px solid var(--mp-center-inner-border);
  border-radius: 2px;
  background: none;
  position: relative; /* 订书钉定位上下文 */
}

/* 订书钉装饰：四边中点各一枚 */
.ming-cell .staple {
  position: absolute;
  width: 14px;
  height: 4px;
  border-radius: 1px;
  background: linear-gradient(180deg, #f7e7be 0%, #d8b56c 50%, #9c7838 100%);
  box-shadow: 0 0 0 0.5px rgba(90, 66, 26, 0.35), 0 1px 2px rgba(0, 0, 0, 0.28);
  z-index: 2;
  pointer-events: none;
}
/* 钉身两端向下的「脚」：两枚小竖块，压进边框内侧，形成 ⊓ 形订书钉轮廓 */
.ming-cell .staple::before,
.ming-cell .staple::after {
  content: '';
  position: absolute;
  top: 70%;
  width: 3px;
  height: 4px;
  border-radius: 0 0 1px 1px;
  background: linear-gradient(180deg, #b8904d, #7c5c28);
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.2);
}
.ming-cell .staple::before { left: 1px; }
.ming-cell .staple::after { right: 1px; }
/* 上 / 下边中点：横条贴边，脚朝内（下方）；下边整体翻转 180° 使脚朝上 */
.ming-cell .staple.st-t { top: 0; left: 50%; transform: translate(-50%, -50%); }
.ming-cell .staple.st-b { bottom: 0; left: 50%; transform: translate(-50%, 50%) rotate(180deg); }
/* 左 / 右边中点：横条旋转 90° 竖置，脚朝内（右侧 / 左侧） */
.ming-cell .staple.st-l { left: 0; top: 50%; transform: translate(-50%, -50%) rotate(-90deg); }
.ming-cell .staple.st-r { right: 0; top: 50%; transform: translate(50%, -50%) rotate(90deg); }

/* 亮色纸盘：订书钉金属色压深一档、投影收紧，避免白底上反光过曝显脏 */
html[data-theme='light'] .mingpan-page .ming-cell .staple {
  background: linear-gradient(180deg, #6f6a62 0%, #6f6a62 50%, #4e4b46 100%);
  box-shadow: 0 0 0 0.5px rgba(96, 92, 86, 0.22), 0 1px 1.5px rgba(44, 44, 48, 0.15);
}
html[data-theme='light'] .mingpan-page .ming-cell .staple::before,
html[data-theme='light'] .mingpan-page .ming-cell .staple::after {
  background: linear-gradient(180deg, #6f6a62, #4e4b46);
}

.ming-cell * {
  cursor: default !important;
}

.ming-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  letter-spacing: 0.06em;
}

/* 中宫太极图标 */
.mc-taiji {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  opacity: 0.92;
}

/* 五行局 / 阴阳标题字号 */
.mt-wx {
  font-size: 0.65rem;
  font-weight: 900;
  color: var(--mp-accent); /* 柔金强调 */
  text-shadow: none;
}

.mt-dash {
  font-size: 0.54rem;
  color: var(--mp-ink-sub-faint);
}

.mt-yy {
  font-size: 0.65rem;
  font-weight: 900;
}

.mi-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr; /* 农历日期 | 真太阳时 两部分横向并排 */
  gap: 5px;
  width: 100%;
  text-align: center; /* 两栏文字各自横向居中 */
}

/* 每部分内部：标签在上、内容在下，整块水平居中 */
.mi-row-2 .mi-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
}

.mi-l {
  font-size: 0.5rem;
  color: var(--mp-label-ink); /* 标签统一暖灰 */
  font-weight: 700;
  line-height: 1.2;
  text-shadow: none;
}

.mi-v {
  font-size: 0.47rem;
  /* 值走青碧色，与暖灰标签拉开色相 */
  color: var(--mp-center-value, #7fd6c4);
  font-weight: 700;
  line-height: 1.3;
  word-break: break-all;
  text-align: center;
}

/* 命主/身主/生肖/闰月：2×2 网格 */
.mi-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px;
  width: calc(100% - 16px);
  margin: 4px 8px;
}

.mi-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 2px 6px;
  border-radius: 9999px;
  background: var(--mp-chip-bg);
  border: 1px solid var(--mp-chip-border);
  min-width: 0;
}

/* 标签与值同字号，标签整体观感一致 */
.ms-label {
  font-size: 0.49rem;
  color: var(--mp-label-ink);
  font-weight: 700;
  white-space: nowrap;
  text-shadow: none;
}

.ms-value {
  font-size: 0.49rem;
  color: var(--mp-value-ink);
  font-weight: 700;
  white-space: nowrap;
}

/* 起运信息（居中纯文字） */
.ming-note {
  font-size: 0.5rem;
  color: var(--mp-value-ink); /* 起运行 = 数值层 */
  font-weight: 700;
  width: 100%;
  text-align: center;
  padding: 0;
  background: none;
  line-height: 1.3;
}

/* 节气行标题 / 值分色 */
.ming-note .mn-label {
  color: var(--mp-label-ink, #e2c890);
  margin-right: 4px;
}

.ming-note .mn-value {
  color: var(--mp-center-value, #7fd6c4);
}

/* 大运干支（居中一行、无重底色）：块间距交给 .ming-cell 的 space-evenly 统一分配 */
.gz-bar {
  display: flex;
  gap: 3px;
  flex-wrap: wrap;
  justify-content: center;
  background: transparent;
  border-radius: 0;
  width: 100%;
}

.gz-pair {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
}

/* 干支字：无背景板 / 无边框，纯着色字 */
.gz-c {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.49rem; /* 字号，避免大运列换行 */
  font-weight: 800;
  line-height: 1.1;
}

.gz-yr {
  font-size: 0.36rem; /* 跟随干支缩小，避免换行 */
  font-weight: 700;
  color: var(--mp-ink-sub-faint);
  /* 4 位数字用等宽数字（tabular-nums），加粗后不会左右参差 */
  font-variant-numeric: tabular-nums;
  letter-spacing: 0;
}

/* 四柱统一外框，宽度随内容居中 */
.sz-section {
  width: fit-content;
  margin: 0 auto;
  padding: 4px 7px; /* 上下留白，文字不贴边 */
  border-radius: 2px;
  background: none;
  border: 1px solid var(--mp-chip-border);
}

.sz-gz {
  display: flex;
  gap: 4px;
  justify-content: center;
  flex-wrap: wrap;
}

.sz-pair {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  padding: 0 4px;
  background: none;
  border: none;
}

.szc {
  font-size: 0.49rem;
  font-weight: 800;
  line-height: 1.1;
}

/* 方位标签（钉在盘框四缘） */
.dir-label {
  position: absolute;
  font-size: 0.65rem;
  color: rgba(201, 179, 126, 0.4);
  letter-spacing: 0.15em;
  font-weight: 600;
  pointer-events: none;
  white-space: nowrap;
  z-index: 1;
  transition: color 0.25s, text-shadow 0.25s;
}

.dir-label.dir-top,
.dir-label.dir-bottom {
  left: 50%;
  transform: translateX(-50%);
}

.dir-label.dir-left,
.dir-label.dir-right {
  top: 50%;
  writing-mode: vertical-rl;
  text-orientation: mixed;
  letter-spacing: 0.3em;
}

.dir-label.dir-left {
  transform: translateY(-50%);
}

.dir-label.dir-right {
  transform: translateY(-50%);
}

.dir-label.dir-hl {
  color: #e3c27e;
  text-shadow: 0 0 8px rgba(227, 194, 126, 0.6), 0 0 16px rgba(227, 194, 126, 0.3);
}

/* 亮色主题下盘面仍用暗色值，形成「墨盘嵌纸」 */

/* 桌面端：宫位行高抬一档 */
@media (min-width: 768px) {
  .mingpan-page {
    padding: 24px 2px 40px;
    --cmp-bleed-top: 24px;
    --cmp-bleed-x: 2px;
    --cell-h: 150px;
  }
}
</style>

<!-- 亮色覆盖必须放非 scoped 块，html[data-theme] 在 scoped 下不命中 -->
<style>
html[data-theme='light'] .mingpan-page {
  /* 苹果风柔化：统一用 Apple 近黑 */
  --mp-hairline: rgba(44, 44, 48, 0.08);            /* 网格发丝线：Apple 分隔线级浅灰 */
  --mp-frame-bg: linear-gradient(145deg, rgba(44, 44, 48, 0.015), rgba(44, 44, 48, 0.04));
  --mp-frame-border: rgba(44, 44, 48, 0.1);
  /* 板面半透明，透出页面底色 */
  --mp-cell-bg: rgba(251, 251, 252, 0.62);
  /* 本页覆盖半透明面板令牌 */
  --qm-cell-bg: rgba(251, 251, 252, 0.62);
  --qm-panel-bg: rgba(251, 251, 252, 0.62);
  --mp-cell-hl-edge: rgba(44, 44, 48, 0.22);
  --mp-cell-hl-edge-active: rgba(44, 44, 48, 0.4);
  --mp-ink-strong: rgba(44, 44, 48, 0.86);         /* 天干 / 地支：Apple 近黑 */
  --mp-ink-name: rgba(44, 44, 48, 0.9);           /* 宫位名 */
  --mp-ink-sub: rgba(99, 99, 102, 0.92);           /* 十二长生 / 流年小限标签：Apple 次级灰 */
  --mp-ink-sub-faint: rgba(110, 110, 115, 0.78);   /* 博士将前岁前 / 大运年份 */
  /* 左下角三类小星分色（纸盘版） */
  --mp-corner-suiqian: #8a7d68;                    /* 岁前 —— 深金 */
  --mp-corner-jiangqian: #5c7a75;                  /* 将前 —— 深青碧 */
  --mp-corner-boshi: #82748c;                      /* 博士 —— 深紫 */
  --mp-name-shadow: none;                                           /* 白底上任何光晕都会让笔画发虚 */
  --mp-center-bg: var(--mp-cell-bg);                                 /* 中宫 = 宫位同底（白） */
  --mp-center-ink: rgba(88, 88, 91, 0.95);
  --mp-center-ink-hi: rgba(44, 44, 48, 0.88);
  --mp-center-dir: rgba(88, 88, 91, 0.55);        /* 中宫四边方位字 */
  --mp-center-inner-border: rgba(44, 44, 48, 0.12);  /* 中宫内容背景框：细边、无底色 */
  --mp-chip-bg: rgba(44, 44, 48, 0.04);
  --mp-chip-border: rgba(44, 44, 48, 0.09);
  --mp-chip-border-gold: rgba(44, 44, 48, 0.12);
  --mp-divider: rgba(44, 44, 48, 0.09);
  --mp-divider-faint: rgba(44, 44, 48, 0.05);
  --mp-sf-line: rgba(158, 158, 158, 0.6);          /* 三方四正连线：浅灰 */
  /* 柔彩层次令牌：纸盘档 */
  --mp-accent: #6f6a62;                            /* 关键宫名 / 五行局 */
  --mp-accent-strong: #6f6a62;                     /* 开关填充 / 选中底 */
  --mp-accent-on: #fbfbfc;                         /* 强调底上的文字：近白 */
  --mp-label-ink: #6e6e73;                         /* 标签：Apple 次级灰（小字也要 ≥4.5:1） */
  --mp-value-ink: #2c2c2e;                         /* 数值：Apple 近黑 */
  --mp-meta-ink: #4e6b66;                          /* 次要数据：低饱和青灰 */
  --mp-daxian-ink: #96607a;                        /* 大限/小限/流年：低饱和玫瑰灰 */
  --mp-gan-ink: #7a6e5c;                           /* 天干：柔金灰（压深保小字可读） */
  --mp-center-value: #4e6b66;                      /* 农历/真太阳时/节气值：柔青灰 */
  --mp-track-bg: rgba(60, 60, 67, 0.06);           /* 分段轨道：浅灰凹槽 */
  --mp-track-border: rgba(60, 60, 67, 0.1);
  --mp-thumb-bg: #6f6a62;                          /* 滑块高亮片：石墨金 */
  --mp-selected-bg: rgba(111, 106, 98, 0.1);       /* 平铺板选中格：淡石墨金 */
  --mp-selected-border: rgba(111, 106, 98, 0.36);
}

/* 变量盖不住的硬编码残余 */
html[data-theme='light'] .mingpan-page .cell .st-sub {
  /* 辅名走暖灰标签色 */
  color: var(--mp-label-ink);
}

/* 四柱统一外框：边框走 --mp-chip-border，透明底 */

html[data-theme='light'] .mingpan-page .cell .star-item.ziwei-star .st-main {
  color: var(--mp-value-ink) !important; /* 紫微主星 = 正文近黑，仍是全盘最重的一档 */
}

html[data-theme='light'] .mingpan-page .mt-wx {
  text-shadow: none;
}

/* 中宫信息格：只留边框，圆角 4px */
html[data-theme='light'] .mingpan-page .mi-cell {
  padding: 1px 6px;
  background: transparent;
  border-radius: 4px; /* 苹果风柔和圆角 */
  justify-content: center;
}

html[data-theme='light'] .mingpan-page .mi-cell .ms-value {
  text-shadow: none;
}

/* 中宫字段标签（命主/身主/生肖/闰月/农历/真太阳时）：纸盘上不需要暗底描边 */
html[data-theme='light'] .mingpan-page .mi-cell .ms-label,
html[data-theme='light'] .mingpan-page .mi-row-2 .mi-l {
  text-shadow: none;
}

/* 农历 / 真太阳时：标签轻、值有色相 */
html[data-theme='light'] .mingpan-page .mi-row-2 .mi-l {
  color: var(--mp-label-ink);
}
html[data-theme='light'] .mingpan-page .mi-row-2 .mi-v {
  color: var(--mp-center-value);
}

/* 节气行亮色分色 */
html[data-theme='light'] .mingpan-page .ming-note .mn-value {
  color: var(--mp-center-value);
}
html[data-theme='light'] .mingpan-page .ming-note .mn-label {
  color: var(--mp-label-ink);
}

html[data-theme='light'] .mingpan-page .ming-note {
  color: var(--mp-label-ink); /* 起运行 = 辅助信息，轻一档 */
}

html[data-theme='light'] .mingpan-page .chart-frame {
  box-shadow: none;
}

html[data-theme='light'] .mingpan-page .cell .daxian-row {
  color: var(--mp-daxian-ink);
  text-shadow: none;
}
/* 大限平铺区：亮色与宫内大限行同色 */
html[data-theme='light'] .mingpan-page .daxian-board .daxian-value {
  color: var(--mp-daxian-ink);
}

/* 亮色：小限/流年数字走柔玫瑰 */
html[data-theme='light'] .mingpan-page .xiaoxian-board .xiaoxian-num,
html[data-theme='light'] .mingpan-page .liunian-board .liunian-num {
  color: var(--mp-daxian-ink);
}

/* 关键宫亮色走石墨金强调 */
html[data-theme='light'] .mingpan-page .cell .gong-name.hl {
  color: var(--mp-accent);
  text-shadow: none;
  animation: none;
}

/* 点击宫名动画亮色适配：去光晕，保留果冻弹弹 */
html[data-theme='light'] .mingpan-page .cell .gong-name.name-pulse {
  color: var(--mp-daxian-ink);
  text-shadow: none;
  animation: namePulse 0.95s ease-in-out 1 forwards;
  transform-origin: center center;
}

/* 非 scoped 块需补同名关键帧，否则亮色无果冻形变 */
@keyframes namePulse {
  0%   { transform: scale(1, 1); }
  20%  { transform: scale(1.26, 0.78); }
  35%  { transform: scale(0.82, 1.24); }
  50%  { transform: scale(1.16, 0.88); }
  65%  { transform: scale(0.92, 1.1); }
  80%  { transform: scale(1.06, 0.96); }
  100% { transform: scale(1.12, 1.12); }
}

/* 四化字亮色取深红 */
html[data-theme='light'] .mingpan-page .cell .sihua-char {
  box-shadow: none;
  --sihua-red: #b0524a;
}

html[data-theme='light'] .mingpan-page .cell .shen-gong-tag {
  --sg-red: #b0524a;   /* 浅灰底上用深红 */
  text-shadow: none;
}

/* 交互态细腻阴影（亮色档） */
html[data-theme='light'] .mingpan-page .gender-thumb {
  box-shadow: 0 1px 3px rgba(44, 44, 48, 0.14);
}
html[data-theme='light'] .mingpan-page .gender-group {
  box-shadow: inset 0 1px 2px rgba(44, 44, 48, 0.05);
}
html[data-theme='light'] .mingpan-page .dc-item.is-on {
  box-shadow: 0 1px 3px rgba(44, 44, 48, 0.06);
}
html[data-theme='light'] .mingpan-page .sz-section {
  border-radius: 4px;
  box-shadow: 0 1px 2px rgba(44, 44, 48, 0.04);
}

/* 本页弹窗按钮圆角 5px；van-popup 挂在 body，需非 scoped */
.mp-dp .dp-btn {
  border-radius: 5px;
}

/* 长按宫位大图弹层（亮色）：面板浅灰白 + 深字，遮罩 Apple 风柔化 */
html[data-theme='light'] .mingpan-page .zoom-panel {
  background: rgba(251, 251, 252, 0.96);
  border-color: rgba(44, 44, 48, 0.13);
  box-shadow: 0 12px 34px rgba(44, 44, 48, 0.15), inset 0 1px 0 rgba(251, 251, 252, 0.9);
}
html[data-theme='light'] .mingpan-page .zoom-mask {
  background: rgba(44, 44, 48, 0.28);
}
html[data-theme='light'] .mingpan-page .zoom-title {
  color: #4e4b46; /* 纸盘上压深的石墨灰 */
}
html[data-theme='light'] .mingpan-page .zoom-close {
  color: #4e4b46;
  border-color: rgba(44, 44, 48, 0.24);
}
</style>
