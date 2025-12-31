import { test, expect } from '@playwright/test';

/**
 * Test E2E Flow - Demo luồng hoàn chỉnh từ đầu đến cuối
 * Test này mô phỏng một user journey thực tế:
 * 1. Đăng nhập
 * 2. Xem dashboard
 * 3. Điền form
 * 4. Xem table và tìm kiếm
 * 
 * Đây là ví dụ tốt để show trong bài talk về cách test một flow hoàn chỉnh
 */
test.describe('E2E Flow - User Journey', () => {
  test('Luồng hoàn chỉnh: Login -> Dashboard -> Form -> Table', async ({ page }) => {
    // Bước 1: Đăng nhập
    await page.goto('/login');
    await expect(page.locator('h2')).toContainText('Đăng Nhập');
    
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('admin123');
    await page.getByTestId('login-button').click();
    
    // Kiểm tra đăng nhập thành công
    await expect(page.locator('.ant-message-success')).toBeVisible();
    await expect(page).toHaveURL(/.*dashboard/);
    
    // Bước 2: Xem Dashboard
    await expect(page.getByTestId('dashboard-title')).toBeVisible();
    await expect(page.locator('text=Tổng người dùng')).toBeVisible();
    
    // Bước 3: Đi đến trang Form và điền form
    await page.getByTestId('nav-to-form').click();
    await expect(page).toHaveURL(/.*form/);
    
    await page.getByTestId('fullname-input').fill('Nguyễn Văn Demo');
    await page.getByTestId('email-input').fill('demo@example.com');
    await page.getByTestId('phone-input').fill('0987654321');
    await page.getByTestId('gender-select').click();
    await page.locator('.ant-select-item[title="Nam"]').click();
    
    await page.getByTestId('submit-button').click();
    await expect(page.locator('.ant-message-success')).toContainText('thành công');
    
    // Bước 4: Đi đến trang Table và tìm kiếm
    await page.getByTestId('back-button').click();
    await expect(page).toHaveURL(/.*dashboard/);
    
    await page.getByTestId('nav-to-table').click();
    await expect(page).toHaveURL(/.*table/);
    
    // Tìm kiếm trong table
    await page.getByTestId('search-input').fill('Nguyễn');
    await expect(page.locator('text=Nguyễn Văn A')).toBeVisible();
    
    // Click xem chi tiết
    await page.getByTestId('view-1').click();
    await expect(page.locator('.ant-message-info')).toBeVisible();
    
    // Quay lại dashboard
    await page.getByTestId('back-button').click();
    await expect(page).toHaveURL(/.*dashboard/);
  });
});

