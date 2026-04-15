// @ts-check
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './',
  testMatch: ['legacy/**/*.spec.js', 'refactored/**/*.spec.js'],
  timeout: 30000,
  retries: 0,
  use: {
    baseURL: 'https://the-internet.herokuapp.com',
    headless: true,
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'legacy',
      testDir: './legacy',
    },
    {
      name: 'refactored',
      testDir: './refactored/tests',
    },
  ],
});
