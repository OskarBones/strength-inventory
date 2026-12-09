/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { paraglideVitePlugin } from '@inlang/paraglide-js';
import path from 'path';
import { sentryVitePlugin } from '@sentry/vite-plugin';
import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';

import { VERSION } from '@strength-inventory/schemas';

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src')
    }
  },

  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true
    }),
    react(),
    tailwindcss(),
    paraglideVitePlugin({
      project: './../project.inlang',
      outdir: './src/paraglide',
      emitTsDeclarations: true
    }),
    sentryVitePlugin({
      org: 'strength-inventory',
      project: 'strory-frontend',
      release: {
        name: VERSION
      },
      reactComponentAnnotation: {
        enabled: true
      }
    })
  ],

  build: {
    sourcemap: true
  },

  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: 'src/utils/tests/setup.tsx'
  }
});
