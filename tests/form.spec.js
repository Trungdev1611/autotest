import { test, expect } from '@playwright/test';

/**
 * Test suite cho trang Form
 * Demo test form validation, submit form, và các interactions
 */
test.describe('Trang Form', () => {
  test.beforeEach(async ({ page }) => {
    // Đăng nhập và điều hướng đến trang Form
    await page.goto('/login');
    await page.getByTestId('username-input').fill('admin');
    await page.getByTestId('password-input').fill('admin123');
    await page.getByTestId('login-button').click();
    await page.goto('/form');
  });

  test('Hiển thị đúng form đăng ký', async ({ page }) => {
    await expect(page.getByTestId('form-page')).toBeVisible();
    await expect(page.locator('h2')).toContainText('Đăng ký thông tin');
    
    // Kiểm tra các fields
    await expect(page.getByTestId('fullname-input')).toBeVisible();
    await expect(page.getByTestId('email-input')).toBeVisible();
    await expect(page.getByTestId('phone-input')).toBeVisible();
    await expect(page.getByTestId('gender-select')).toBeVisible();
  });

  test('Validation - Email không hợp lệ', async ({ page }) => {
    await page.getByTestId('email-input').fill('invalid-email');
    await page.getByTestId('submit-button').click();
    
    // Kiểm tra message lỗi email
    await expect(page.locator('.ant-form-item-explain-error')).toContainText('Email không hợp lệ');
  });

  test('Validation - Số điện thoại không hợp lệ', async ({ page }) => {
    await page.getByTestId('phone-input').fill('123');
    await page.getByTestId('submit-button').click();
    
    // Kiểm tra message lỗi số điện thoại
    await expect(page.locator('.ant-form-item-explain-error')).toContainText('Số điện thoại không hợp lệ');
  });

  test('Submit form thành công với dữ liệu hợp lệ', async ({ page }) => {
    // Điền form với dữ liệu hợp lệ
    await page.getByTestId('fullname-input').fill('Nguyễn Văn Test');
    await page.getByTestId('email-input').fill('test@example.com');
    await page.getByTestId('phone-input').fill('0123456789');
    await page.getByTestId('gender-select').click();
    await page.locator('.ant-select-item[title="Nam"]').click();
    
    // Submit form
    await page.getByTestId('submit-button').click();
    
    // Kiểm tra message thành công
    await expect(page.locator('.ant-message-success')).toBeVisible();
    await expect(page.locator('.ant-message-success')).toContainText('thành công');
  });

  test('Reset form', async ({ page }) => {
    // Điền một số thông tin
    await page.getByTestId('fullname-input').fill('Test Name');
    await page.getByTestId('email-input').fill('test@example.com');
    
    // Click nút reset
    await page.getByTestId('reset-button').click();
    
    // Kiểm tra các fields đã được clear
    await expect(page.getByTestId('fullname-input')).toHaveValue('');
    await expect(page.getByTestId('email-input')).toHaveValue('');
  });

  test('Quay lại Dashboard', async ({ page }) => {
    await page.getByTestId('back-button').click();
    await expect(page).toHaveURL(/.*dashboard/);
  });
});

