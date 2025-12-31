import { defineConfig, devices } from '@playwright/test';

/**
 * Cấu hình Playwright cho autotest
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Chạy tests song song */
  fullyParallel: true,
  /* Fail build nếu có test failed */
  forbidOnly: !!process.env.CI,
  /* Retry khi test fail */
  retries: process.env.CI ? 2 : 0,
  /* Số workers chạy song song */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter để hiển thị kết quả */
  reporter: 'html',
  /* Shared settings cho tất cả projects */
  use: {
    /* Base URL để sử dụng trong tests */
    baseURL: 'http://localhost:5173',
    /* Collect trace khi test retry */
    trace: 'on-first-retry',
    /* Screenshot khi test fail */
    screenshot: 'only-on-failure',
  },

  /* Cấu hình projects cho các browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  /* Chạy dev server trước khi test */
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});

