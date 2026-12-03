import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
  environment: "jsdom",
  setupFiles: "./src/test/setup.js",
  globals: true,
  coverage: {
    provider: "v8",
    reporter: ["text", "html"],
    thresholds: {
      statements: 65,
      branches: 65,
      functions: 65,
      lines: 65
    }
  }
}
})
