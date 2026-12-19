import axios from 'axios'
import { showToast } from '@/utils/toast'
import { showLoading, hideLoading } from '@/utils/loading.js'
import { useUserStore } from '@/stores/user'
import { encrypt, decrypt, AES_KEY } from '@/utils/aes'

/** 系统识别码，自动注入到每个加密请求中 */
const SYS_CODE = 'HyLoDm2mHINsdRXcEVPWIw=='

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 180000,
  headers: {
    'Content-Type': 'application/json',
  },
})

/** 尝试解密响应（纯字符串 / {encryptedData} / {data}），失败原样返回 */
function tryDecrypt(data) {
  if (typeof data === 'string' && data.length > 0) {
    try {
      const decrypted = decrypt(data, AES_KEY)
      if (decrypted) return JSON.parse(decrypted)
    } catch (e) {
      /* 未加密或无效，返回原始数据 */
    }
    /* 明文兜底：服务端关闭响应加密时，补一层 JSON 解包 */
    try {
      const unwrapped = JSON.parse(data)
      if (unwrapped && typeof unwrapped === 'object') return unwrapped
    } catch (e) {
      /* 非 JSON 字符串，原样返回 */
    }
    return data
  }
  if (data && typeof data === 'object') {
    if (typeof data.encryptedData === 'string') {
      try {
        const d1 = decrypt(data.encryptedData, AES_KEY)
        if (d1) return JSON.parse(d1)
      } catch (e) {
        /* 未加密，继续尝试其他字段 */
      }
    }
    if (typeof data.data === 'string') {
      try {
        const d2 = decrypt(data.data, AES_KEY)
        if (d2) return JSON.parse(d2)
      } catch (e) {
        /* 未加密，返回原始对象 */
      }
    }
  }
  return data
}

// 请求拦截器：自动加密请求参数
request.interceptors.request.use(
  (config) => {
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`
    }

    // POST/PUT/PATCH 请求自动加密 body
    const method = (config.method || 'get').toUpperCase()
    if (!config.skipEncrypt && config.data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      let parsed = config.data
      if (typeof parsed === 'string') {
        try {
          parsed = JSON.parse(parsed)
        } catch (e) {
          parsed = {}
        }
      }
      if (typeof parsed === 'object' && parsed !== null) {
        parsed.sysCode = SYS_CODE
      }
      const encryptedData = encrypt(JSON.stringify(parsed), AES_KEY)
      config.data = { encryptedData: encryptedData }
    }

    /* 全局加载弹窗：计数由 utils/loading.js 管理，响应拦截器收起 */
    if (!config.skipLoading) {
      config._loadingShown = true
      showLoading()
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器：自动解密响应数据
request.interceptors.response.use(
  (response) => {
    /* 请求已由请求拦截器亮起弹窗 ⇒ 回包即收起（无论业务成功与否） */
    if (response.config?._loadingShown) hideLoading()
    // 先解密响应数据
    const res = tryDecrypt(response.data)

    if (res && res.code && res.code !== 200) {
      // 标记 skipErrorMessage 的请求不弹 Toast，由调用方自行处理
      if (!response.config.skipErrorMessage) {
        showToast(res.message || '请求失败')
      }
      return Promise.reject(new Error(res.message || '请求失败'))
    }
    return res
  },
  (error) => {
    /* 异常路径也必须收起，否则弹窗永远卡住 */
    if (error.config?._loadingShown) hideLoading()
    // 标记 skipErrorMessage 的请求不弹 Toast，由调用方自行处理
    if (!error.config?.skipErrorMessage) {
      let message = '网络错误'
      if (error.response) {
        switch (error.response.status) {
          case 401:
            message = '未授权，请重新登录'
            {
              const userStore = useUserStore()
              userStore.logout()
              window.location.href = '/login'
            }
            break
          case 403:
            message = '拒绝访问'
            break
          case 404:
            message = '请求地址不存在'
            break
          case 500:
            message = '服务器内部错误'
            break
          default:
            message = error.response.data?.message || '请求失败'
        }
      } else if (error.message.includes('timeout')) {
        message = '请求超时'
      }
      showToast(message)
    }
    return Promise.reject(error)
  }
)

export default request
