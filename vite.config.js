import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // GitHub Pages 部署在 /<repo>/ 子路径下，构建时需要设置 base
  base: '/vue-homework/',
})