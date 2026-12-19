import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { VantResolver } from '@vant/auto-import-resolver'

export default defineConfig({
  // 生产构建部署在网关 /psa/ 子路径下（本地 dev 仍为根路径）
  base: process.env.NODE_ENV === 'production' ? '/psa/' : '/',
  plugins: [
    vue(),
    AutoImport({
      imports: ['vue', 'vue-router', 'pinia'],
      dts: 'src/auto-imports.d.ts',
    }),
    Components({
      /* VantResolver 自动按需导入组件 JS 与 CSS；函数式组件样式见 main.js */
      resolvers: [VantResolver({ importStyle: true, module: 'esm' })],
      dts: 'src/components.d.ts',
    }),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  /* 预构建 html2canvas，避免 dev 下动态 import 触发重新预构建导致首次截屏 504 */
  optimizeDeps: {
    include: ['html2canvas'],
  },
  server: {
    port: 3101,
    open: true,
    host: true,
    proxy: {
      '/api': {
        target: 'http://localhost:19001',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: '[ext]/[name]-[hash].[ext]',
        manualChunks: {
          vue: ['vue', 'vue-router', 'pinia'],
          vant: ['vant'],
        },
      },
    },
  },
})
