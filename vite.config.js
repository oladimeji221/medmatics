import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// VITE_BASE lets the same source build for a domain root ("/")
// or for a sub-folder such as XAMPP's http://localhost/medmatics/dist/
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [vue()],
})
