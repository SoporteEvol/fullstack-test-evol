// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true, 
    environment: 'jsdom',            // RTL necesita DOM
    setupFiles: './src/setupTests.ts',// jest-dom, mocks, etc.
    css: true,                        // permite importar css en tests
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      // Si quieres forzar minimo 50%:
      thresholds: { lines: 50, functions: 50, branches: 50, statements: 50 },
      // puedes excluir archivos que no quieras medir:
      exclude: [
        'src/main.tsx',
        'src/index.css',
        '**/*.d.ts'
      ],
    },
  },
})
