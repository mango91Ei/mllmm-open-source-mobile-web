import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// 移动端 touch 模拟（PC 调试时方便模拟触摸事件）
import '@vant/touch-emulator'

// 全局主题：mount 前恢复上次选择（写 dataset.theme 切 CSS 令牌层，避免首帧闪色）
import { initTheme } from './utils/theme.js'
initTheme()

/* Vant 函数式组件样式需手动引入（模板组件由 VantResolver 自动导入） */
import 'vant/es/dialog/style'
import 'vant/es/notify/style'
import 'vant/es/image-preview/style'
import 'vant/es/loading/style'

// 全局样式
import './assets/styles/global.scss'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
