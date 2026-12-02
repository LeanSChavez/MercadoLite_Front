/// <reference types="vitest" />
/// <reference types="vite/client" />

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    restoreMocks: true,
    clearMocks: true,
    setupFiles: "./src/tests/setup-test.ts",
    coverage: {
      exclude: ['./src/main.tsx', '**/*.cjs', '**/*.d.ts', 'vite.config.ts'],
      reporter: ['lcov', 'json', 'html', 'json-summary'],

    },
  },
})
