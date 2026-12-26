import { execSync } from 'node:child_process'
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import svgr from 'vite-plugin-svgr'

const GIT_BRANCH = process.env.CI_COMMIT_REF_NAME || execSync('git name-rev --name-only HEAD').toString().trim()
const GIT_HASH = (process.env.CI_COMMIT_SHA || execSync('git rev-parse HEAD').toString().trim()).slice(0, 8)

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    react(),
    svgr({ include: '**/*.svg' }),
  ],
  css: {
    preprocessorOptions: {
      less: {
        math: 'always',
        relativeUrls: true,
        javascriptEnabled: true,
        modifyVars: {},
      },
    },
    modules: {
      localsConvention: 'camelCase',
    },
  },
  server: {
    proxy: {
      '^/(api|zfegg|uploads)/.*': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
  define: {
    GIT_BRANCH: JSON.stringify(GIT_BRANCH),
    GIT_HASH: JSON.stringify(GIT_HASH),
    'process.env.NODE_ENV': 'null',
    'process.env': '{}',
  },
})
