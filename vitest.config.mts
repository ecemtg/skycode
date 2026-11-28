import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

// Site testleri: tests/ klasörü. mobile/ kendi testlerini (jest) çalıştırır.
export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./', import.meta.url)) } },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
});
