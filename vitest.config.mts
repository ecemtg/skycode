import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

// Site testleri: tests/ klasörü (mobile/ kendi testlerini jest ile çalıştırır).
// Saat dilimi sabit: tarih kuralları ziyaretçinin (Türkiye) saatine göre denenir.
process.env.TZ = 'Europe/Istanbul';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./', import.meta.url)) } },
  oxc: { jsx: { runtime: 'automatic' } },
  test: { include: ['tests/**/*.test.ts'], environment: 'node' },
});
