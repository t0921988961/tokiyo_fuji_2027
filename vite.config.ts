import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin } from 'vite'

/** 台灣時間，例如 2026/12/26 13:05:30。同時當作版本編號 */
const buildTime = new Date()
  .toLocaleString('sv-SE', { timeZone: 'Asia/Taipei' })
  .replaceAll('-', '/')

/** 打包時多放一個 version.json，讓開著的網頁知道有沒有新版 */
const versionFile: Plugin = {
  name: 'version-file',
  apply: 'build',
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: 'version.json',
      source: JSON.stringify({ version: buildTime }),
    })
  },
}

export default defineConfig({
  // 用相對路徑，放在 GitHub Pages 的子目錄也讀得到檔案
  base: './',
  define: { __BUILD_TIME__: JSON.stringify(buildTime) },
  plugins: [vue(), versionFile],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 5280, strictPort: true },
})
