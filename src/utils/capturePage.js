/**
 * 页面截屏工具：html2canvas 按需加载，保存优先系统分享、不支持时走下载兜底
 */

let html2canvasFn = null

async function loadHtml2Canvas() {
  if (!html2canvasFn) {
    const mod = await import('html2canvas')
    html2canvasFn = mod.default
  }
  return html2canvasFn
}

/** 截图期间临时把 sticky 置为 relative，返回恢复函数 */
function suspendSticky(root) {
  const saved = []
  const nodes = [root, ...root.querySelectorAll('*')]
  for (const node of nodes) {
    let cs
    try {
      cs = window.getComputedStyle(node)
    } catch {
      continue
    }
    if (cs.position !== 'sticky') continue
    const state = {
      node,
      position: node.style.getPropertyValue('position'),
      positionPriority: node.style.getPropertyPriority('position'),
      top: node.style.getPropertyValue('top'),
      topPriority: node.style.getPropertyPriority('top'),
    }
    saved.push(state)
    node.style.setProperty('position', 'relative', 'important')
    node.style.setProperty('top', 'auto', 'important')
  }
  return function restore() {
    for (const s of saved) {
      if (s.position) s.node.style.setProperty('position', s.position, s.positionPriority)
      else s.node.style.removeProperty('position')
      if (s.top) s.node.style.setProperty('top', s.top, s.topPriority)
      else s.node.style.removeProperty('top')
    }
  }
}

/** 截取 DOM 元素为 PNG dataURL */
export async function captureElement(el) {
  const html2canvas = await loadHtml2Canvas()
  const restore = suspendSticky(el)
  try {
    const canvas = await html2canvas(el, {
      backgroundColor: '#06080d',
      scale: Math.min(2, window.devicePixelRatio || 2),
      useCORS: true,
      logging: false,
    })
    return canvas.toDataURL('image/png')
  } finally {
    restore()
  }
}

/** dataURL → Blob（保存 / 分享都要 File 形态） */
function dataUrlToBlob(dataUrl) {
  const head = dataUrl.indexOf(',')
  const mime = /^data:([^;]+);/.exec(dataUrl.slice(0, head + 1))
  const bin = atob(dataUrl.slice(head + 1))
  const buf = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i)
  return new Blob([buf], { type: (mime && mime[1]) || 'image/png' })
}

/** 保存图片：优先系统分享，不支持时走 <a download> */
export async function saveImage(dataUrl, filename) {
  const blob = dataUrlToBlob(dataUrl)
  const file = new File([blob], filename, { type: 'image/png' })
  /* Web Share Level 2：真机调系统分享面板（面板内「存储图像」= 存相册） */
  if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
    await navigator.share({ files: [file], title: filename })
    return 'shared'
  }
  /* 兜底：<a download> 下载（桌面 / 安卓浏览器直接落盘） */
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.style.display = 'none'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
  return 'downloaded'
}
