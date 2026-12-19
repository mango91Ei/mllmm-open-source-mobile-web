// API
export const API_ARRANGE = '/psa/arrange'

// 默认日期
export const DEFAULT_DATE_YEAR = 1990
export const DEFAULT_DATE_MONTH = 1
export const DEFAULT_DATE_DAY = 1
export const DEFAULT_DATE_HOUR = 0
export const DEFAULT_DATE_MIN = 0

// 城市
export const DIRECT_MUNICIPALITIES = ['北京市', '上海市', '天津市', '重庆市', '香港特别行政区', '澳门特别行政区']
export const PROVINCE_SUFFIXES = ['省', '自治区']
export const CITY_SUFFIX_REGEX = /省|市|自治区|壮族|回族|维吾尔|特别行政区/g

// 性别颜色
export const GENDER_MALE_COLOR = '#60a5fa'
export const GENDER_MALE_SHADOW = 'rgba(59,130,246,.5)'
export const GENDER_FEMALE_COLOR = '#f472b6'
export const GENDER_FEMALE_SHADOW = 'rgba(236,72,153,.5)'
export const GENDER_DEFAULT_COLOR = '#e3c27e'
export const GENDER_DEFAULT_SHADOW = 'rgba(227,194,126,.5)'

// 定时器延时（ms）
export const HIGHLIGHT_DELAY = 80
export const RESIZE_DEBOUNCE = 150

// Toast 消息
export const TOAST_PAIPAN_SUCCESS = '排盘成功'
export const TOAST_PAIPAN_EMPTY = '排盘数据为空，请调整参数'
export const TOAST_PAIPAN_FAIL = '请求失败，请稍后再试'
/* 限流文案（与后端 RateLimitInterceptor 拒绝口径一致） */
export const TOAST_RATE_LIMIT = '请求过于频繁，请稍后再试'
export const TOAST_QUEUE_BUSY = '当前排队人数较多，请稍后再试'

// 命盘网格布局
export const GRID_ROW1 = ['巳', '午', '未', '申']
export const GRID_ROW4 = ['寅', '丑', '子', '亥']
export const DEFAULT_MING_ZHI = '丑'

// SVG
export const SVG_NS = 'http://www.w3.org/2000/svg'
export const SF_LINE_SVG_STYLE = 'position:absolute;top:0;left:0;pointer-events:none;z-index:10;overflow:visible;'

// 卦象图片路径
export const GUA_IMG_PATH = import.meta.env.BASE_URL + 'gua64/'

// 日期解析
// '1990-01-01 00:00'
// '1990年01月01日 00:00'
export const DATE_TEXT_REGEX = /(\d{4})年(\d{1,2})月(\d{1,2})日[ ](\d{1,2}):(\d{1,2})/

// localStorage / sessionStorage 键
export const PSA_FORM_STATE_KEY = 'psa_form_state'
export const PSA_RESULT_KEY = 'psa_result'
export const PSA_GENDER_KEY = 'psa_gender'
export const PSA_SOLAR_TIME_KEY = 'psa_solar_time'
export const PSA_SELECTED_TIME_KEY = 'psa_selected_time'

// 掉落文字（学堂 / 星象页背景氛围）
export const PSA_QUOTES = [
  '日月中天 照临天下',
  '星辰流转 命运如棋',
  '紫微在子 午宫为对',
  '府相朝垣 最为贵显',
  '辅弼夹帝 极为尊贵',
  '昌曲夹命 文华过人',
  '四化飞星 变化无穷',
  '禄权科忌 吉凶互见',
  '大限流年 运势流转',
  '十二宫位 各有所司',
  '三方四正 星曜交会',
  '对宫冲照 吉凶相倚',
  '化禄为缘 化忌为劫'
]

export const PSA_FALL_COLORS = [
  {r: 167, g: 139, b: 250},
  {r: 251, g: 191, b: 36},
  {r: 94, g: 234, b: 212},
  {r: 192, g: 132, b: 252},
  {r: 56, g: 189, b: 248},
  {r: 251, g: 146, b: 60}
]
