import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss(),],
  build:{
    rollupOptions:{
      external: "tosu_api_binding.js"
    }
  },
  base: ""
})
