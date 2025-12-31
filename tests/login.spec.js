import { test, expect } from '@playwright/test';

/**
 * Test suite cho trang Login
 * Demo các test case cơ bản: đăng nhập thành công, đăng nhập thất bại, validation
 */
test.describe('Trang Đăng Nhập', () => {
  test.beforeEach(async ({ page }) => {
    // Điều hướng đến trang login trước mỗi test
    await page.goto('/login');
  });

  test('Hiển thị đúng form đăng nhập', async ({ page }) => {
    // Kiểm tra title
    await expect(page.locator('h2')).toContainText('Đăng Nhập');
    
    // Kiểm tra các input fields
    await expect(page.getByTestId('username-input')).toBeVisible();
    await expect(page.getByTestId('password-input')).toBeVisible();
    await expect(page.getByTestId('login-button')).toBeVisible();
  });

  test('Validation - Hiển thị lỗi khi submit form trống', async ({ page }) => {
    // Click nút đăng nhập mà không nhập gì
    await page.getByTestId('login-button').click();
    
    // Kiểm tra message lỗi xuất hiện
    await expect(page.locator('.ant-form-item-explain-error')).toHaveCount(2);
  });

  test('Đăng nhập thất bại với thông tin sai', async ({ page }) => {
    // Nhập thông tin sai
    await page.getByTestId('username-input').fill('wronguser');
    await page.getByTestId('password-input').fill('wrongpass');
    await page.getByTestId('login-button').click();
    
    // Kiểm tra message lỗi
    await expect(page.locator('.ant-message-error')).toBeVisible();
    await expect(page.locator('.ant-message-error')).toContainText('không đúng');
    
    // Vẫn ở trang login
    await expect(page).toHaveURL(/.*login/);
  });

  test('Đăng nhập thành công và chuyển đến dashboard', async ({ page }) => {
    // Nhập thông tin đúng
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('admin123');
    await page.getByTestId('login-button').click();
    
    // Kiểm tra message thành công
    await expect(page.locator('.ant-message-success')).toBeVisible();
    await expect(page.locator('.ant-message-success')).toContainText('thành công');
    
    // Kiểm tra chuyển đến trang dashboard
    await expect(page).toHaveURL(/.*dashboard/);
    await expect(page.getByTestId('dashboard-title')).toBeVisible();
  });
});

