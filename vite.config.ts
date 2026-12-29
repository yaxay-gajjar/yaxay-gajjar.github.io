import { cpSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const rootDir = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    {
      name: 'copy-salary-calculator',
      closeBundle() {
        cpSync(resolve(rootDir, 'salary-calculator'), resolve(rootDir, 'dist/salary-calculator'), {
          recursive: true,
        })
      },
    },
  ],
})
