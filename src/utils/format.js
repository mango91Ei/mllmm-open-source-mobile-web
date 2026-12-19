/**
 * 通用格式化工具：数字补零、本地日期串。
 * @author mango
 */

export function pad2(n) {
  return String(n).padStart(2, '0')
}

/** format 支持 YYYY / MM / DD / HH / mm / ss 占位，其余字符原样保留（本地时区） */
export function formatDate(date, format = 'YYYY-MM-DD') {
  const d = new Date(date)
  return format
    .replace('YYYY', d.getFullYear())
    .replace('MM', pad2(d.getMonth() + 1))
    .replace('DD', pad2(d.getDate()))
    .replace('HH', pad2(d.getHours()))
    .replace('mm', pad2(d.getMinutes()))
    .replace('ss', pad2(d.getSeconds()))
}
