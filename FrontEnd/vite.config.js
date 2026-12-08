import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const backendDirectory = fileURLToPath(new URL('../BackEnd/', import.meta.url))

export default defineConfig(({ mode }) => {
  const { PORT } = loadEnv(mode, backendDirectory, 'PORT')
  const target = `http://127.0.0.1:${PORT || 5000}`

  return {
    plugins: [react()],
    server: {
      proxy: {
        '^/apis(?:[/?]|$)': target,
        '^/user(?:[/?]|$)': target,
      },
    },
  }
})
