import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './visual',
  testMatch: '**/*.spec.ts',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 120_000,
  reporter: 'list',
  outputDir: 'visual-results',
  use: { browserName: 'chromium', headless: true },
})
