import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// The Let's Tweak resolver is vendored unmodified. It imports Node modules for
// its file-system half, which the browser demo never calls, so point them at a stub.
const nodeStub = fileURLToPath(new URL('./src/tweak/nodeStub.ts', import.meta.url));

const stubs: Record<string, string> = { 'node:fs': nodeStub, 'node:path': nodeStub, 'node:crypto': nodeStub };

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react()],
  resolve: {
    alias: mode === 'test' ? undefined : stubs,
  },
  test: { include: ['tests/**/*.test.ts'] },
}));
