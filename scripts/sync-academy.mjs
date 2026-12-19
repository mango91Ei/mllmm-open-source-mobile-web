/**
 * 学堂星解数据同步脚本
 *   源：D:\psa\data\vue（由 D:\psa\data\vue\_build.py 生成，2026-11-26 新版）
 *   目标：public/data/academy/（XueTang.vue / StarDetail.vue 运行时 fetch 的静态资源）
 *
 * 2026-11-26 数据换版：新数据在 _build.py 里已完成去页码引用、OCR 符号清理、
 *   空值删除、格局归并去重、中文括号（）→「」、分号；→句号、分类写法格式化。
 *   正文里「化气为[尊]、带气为[闷]」的方括号标记保留（页面 normalizeQuotes 转成「」），
 *   象征对象对象另带独立的「化气」「带气」键，卡片速览行据此拼「化气为尊」整句。
 *   下方 patchHoleText 作为兜底保留：若源数据再出现「化气为，」这类断头空洞，
 *   用象征对象的键值补回去；键缺失或已补过则不动。
 *
 * 用法：node scripts/sync-academy.mjs [源目录]   （缺省取 SRC 默认值）
 */
import fs from 'node:fs'
import path from 'node:path'

const SRC = process.argv[2] || 'D:/psa/data/vue'
const DEST = path.resolve('public/data/academy')
const FILES = ['甲级星.json', '甲级辅主星.json', '乙级星.json', '丙丁戊级星.json', '星曜索引.json']

/** 断头回填：仅处理「化气为、」「带气为。」这类剥字留下的空洞 */
function patchHoleText(t, gasKey, qiKey) {
  return String(t)
    .replace(/(化气为)([，。、；])/g, (m, head, punc) => (qiKey ? head + qiKey + punc : m))
    .replace(/(带气为)([，。、；])/g, (m, head, punc) => (gasKey ? head + gasKey + punc : m))
}

function patchSymbolObj(v) {
  if (!v || typeof v !== 'object') return { v, fixed: 0 }
  const qiKey = typeof v['化气'] === 'string' ? v['化气'].trim() : ''
  const gasKey = typeof v['带气'] === 'string' ? v['带气'].trim() : ''
  let fixed = 0
  const out = {}
  Object.keys(v).forEach(function (k) {
    const before = String(v[k])
    const after = patchHoleText(before, gasKey, qiKey)
    if (after !== before) fixed++
    out[k] = after
  })
  return { v: out, fixed: fixed }
}

let totalFixed = 0
for (const f of FILES) {
  const src = path.join(SRC, f)
  if (!fs.existsSync(src)) {
    console.error('✗ 源文件不存在：' + src)
    process.exit(1)
  }
  const data = JSON.parse(fs.readFileSync(src, 'utf8'))
  if (f !== '星曜索引.json' && Array.isArray(data['星曜'])) {
    data['星曜'].forEach(function (s) {
      const r = patchSymbolObj(s['象征对象与代表事项'])
      s['象征对象与代表事项'] = r.v
      totalFixed += r.fixed
    })
  }
  fs.writeFileSync(path.join(DEST, f), JSON.stringify(data, null, 2) + '\n', 'utf8')
  console.log('✓ ' + f + ' → ' + path.join(DEST, f))
}
console.log('回填断头字段：' + totalFixed + ' 处')
