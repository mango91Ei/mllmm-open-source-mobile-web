/** PostCSS 配置：px 自动转 vw（设计稿 375px） */
export default {
  plugins: {
    'postcss-px-to-viewport-8-plugin': {
      viewportWidth: 375, // 设计稿宽度（Vant 4 基准）
      unitPrecision: 5, // vw 小数保留位数
      unitToConvert: 'px', // 需要转换的单位
      viewportUnit: 'vw', // 转换后的单位
      selectorBlackList: ['.no-vw', '.ignore'], // 不转换的 CSS 选择器
      minPixelValue: 1, // 小于 1px 不转换
      mediaQuery: false, // 不转换媒体查询中的 px
      exclude: [/node_modules\/(?!vant)/], // 排除非 Vant 的第三方库
    },
  },
}
