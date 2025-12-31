import { test, expect } from '@playwright/test';

/**
 * Test suite cho trang Table
 * Demo test table interactions: search, sort, pagination, actions
 */
test.describe('Trang Table', () => {
  test.beforeEach(async ({ page }) => {
    // Đăng nhập và điều hướng đến trang Table
    await page.goto('/login');
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('admin123');
    await page.getByTestId('login-button').click();
    await page.goto('/table');
  });

  test('Hiển thị đúng bảng dữ liệu', async ({ page }) => {
    await expect(page.getByTestId('table-page')).toBeVisible();
    await expect(page.getByTestId('user-table')).toBeVisible();
    
    // Kiểm tra các cột
    await expect(page.locator('text=ID')).toBeVisible();
    await expect(page.locator('text=Tên')).toBeVisible();
    await expect(page.locator('text=Email')).toBeVisible();
    await expect(page.locator('text=Trạng thái')).toBeVisible();
  });

  test('Tìm kiếm theo tên', async ({ page }) => {
    // Nhập từ khóa tìm kiếm
    await page.getByTestId('search-input').fill('Nguyễn');
    
    // Kiểm tra kết quả được filter
    await expect(page.locator('text=Nguyễn Văn A')).toBeVisible();
    // Các kết quả khác không hiển thị
    await expect(page.locator('text=Trần Thị B')).not.toBeVisible();
  });

  test('Tìm kiếm theo email', async ({ page }) => {
    await page.getByTestId('search-input').fill('tranthib');
    
    await expect(page.locator('text=Trần Thị B')).toBeVisible();
    await expect(page.locator('text=Nguyễn Văn A')).not.toBeVisible();
  });

  test('Sắp xếp theo cột ID', async ({ page }) => {
    // Click vào header cột ID để sort
    await page.locator('th:has-text("ID")').click();
    
    // Kiểm tra table vẫn hiển thị
    await expect(page.getByTestId('user-table')).toBeVisible();
  });

  test('Click nút Xem chi tiết', async ({ page }) => {
    // Click nút Xem của dòng đầu tiên
    await page.getByTestId('view-1').click();
    
    // Kiểm tra message hiển thị
    await expect(page.locator('.ant-message-info')).toBeVisible();
  });

  test('Click nút Xóa', async ({ page }) => {
    // Click nút Xóa của dòng đầu tiên
    await page.getByTestId('delete-1').click();
    
    // Kiểm tra message warning hiển thị
    await expect(page.locator('.ant-message-warning')).toBeVisible();
  });

  test('Làm mới dữ liệu', async ({ page }) => {
    // Nhập search text
    await page.getByTestId('search-input').fill('test');
    
    // Click nút làm mới
    await page.getByTestId('refresh-button').click();
    
    // Kiểm tra search input đã được clear
    await expect(page.getByTestId('search-input')).toHaveValue('');
    
    // Kiểm tra message thành công
    await expect(page.locator('.ant-message-success')).toBeVisible();
  });

  test('Quay lại Dashboard', async ({ page }) => {
    await page.getByTestId('back-button').click();
    await expect(page).toHaveURL(/.*dashboard/);
  });
});

