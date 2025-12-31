import { test, expect } from '@playwright/test';

/**
 * Test suite cho trang Dashboard
 * Demo test navigation, hiển thị thống kê, và điều hướng giữa các trang
 */
test.describe('Trang Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Đăng nhập trước
    await page.goto('/login');
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('admin123');
    await page.getByTestId('login-button').click();
    await expect(page).toHaveURL(/.*dashboard/);
  });

  test('Hiển thị đúng các thống kê', async ({ page }) => {
    // Kiểm tra title
    await expect(page.getByTestId('dashboard-title')).toContainText('Dashboard');
    
    // Kiểm tra các thẻ thống kê
    await expect(page.locator('text=Tổng người dùng')).toBeVisible();
    await expect(page.locator('text=Đơn hàng')).toBeVisible();
    await expect(page.locator('text=Doanh thu')).toBeVisible();
    await expect(page.locator('text=Nhóm làm việc')).toBeVisible();
  });

  test('Điều hướng đến trang Form', async ({ page }) => {
    // Click nút đi đến trang Form
    await page.getByTestId('nav-to-form').click();
    
    // Kiểm tra đã chuyển đến trang Form
    await expect(page).toHaveURL(/.*form/);
    await expect(page.getByTestId('form-page')).toBeVisible();
  });

  test('Điều hướng đến trang Table', async ({ page }) => {
    // Click nút đi đến trang Table
    await page.getByTestId('nav-to-table').click();
    
    // Kiểm tra đã chuyển đến trang Table
    await expect(page).toHaveURL(/.*table/);
    await expect(page.getByTestId('table-page')).toBeVisible();
  });
});

