import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The build-time render (scripts/prerender.mjs) runs in plain Node, which cannot import some dependencies directly.
  ssr: { noExternal: true },
})
