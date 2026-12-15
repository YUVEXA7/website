import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Static hosts that serve 404.html for unknown paths can boot the app on deep
// links such as /courses by serving a copy of the SPA shell.
function spaFallback() {
  let outDir = 'dist'
  return {
    name: 'yuvexa-spa-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const dir = resolve(outDir)
      copyFileSync(resolve(dir, 'index.html'), resolve(dir, '404.html'))
    },
  }
}

export default defineConfig({
  plugins: [react(), spaFallback()],
})
