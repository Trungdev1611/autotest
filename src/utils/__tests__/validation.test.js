import { describe, it, expect } from 'vitest';
import { 
  validateEmail, 
  validatePhone, 
  formatCurrency, 
  calculateTotal,
  validateLogin,
  validateFullName
} from '../validation';

/**
 * UNIT TESTS - Test các utility functions riêng lẻ
 * Mục đích: Test logic thuần túy, không phụ thuộc React/UI
 * 
 * Đặc điểm:
 * - Nhanh (chạy trong vài ms)
 * - Không cần browser
 * - Test logic thuần túy
 */

describe('Validation Utils - Unit Tests', () => {
  describe('validateEmail', () => {
    it('should return true for valid email', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name@domain.co.uk')).toBe(true);
      expect(validateEmail('user+tag@example.com')).toBe(true);
    });

    it('should return false for invalid email', () => {
      expect(validateEmail('invalid-email')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
      expect(validateEmail('test@example')).toBe(false);
    });

    it('should return false for empty email', () => {
      expect(validateEmail('')).toBe(false);
      expect(validateEmail(null)).toBe(false);
      expect(validateEmail(undefined)).toBe(false);
    });
  });

  describe('validatePhone', () => {
    it('should return true for valid phone (10 digits)', () => {
      expect(validatePhone('0123456789')).toBe(true);
      expect(validatePhone('0987654321')).toBe(true);
    });

    it('should return true for valid phone (11 digits)', () => {
      expect(validatePhone('01234567890')).toBe(true);
    });

    it('should return false for invalid phone', () => {
      expect(validatePhone('123')).toBe(false);
      expect(validatePhone('123456789012')).toBe(false);
      expect(validatePhone('abc1234567')).toBe(false);
      expect(validatePhone('0123-456-789')).toBe(false);
    });

    it('should return false for empty phone', () => {
      expect(validatePhone('')).toBe(false);
      expect(validatePhone(null)).toBe(false);
      expect(validatePhone(undefined)).toBe(false);
    });
  });

  describe('formatCurrency', () => {
    it('should format number to VNĐ currency', () => {
      expect(formatCurrency(1000)).toBe('1.000 VNĐ');
      expect(formatCurrency(1000000)).toBe('1.000.000 VNĐ');
      expect(formatCurrency(0)).toBe('0 VNĐ');
      expect(formatCurrency(123456789)).toBe('123.456.789 VNĐ');
    });

    it('should handle invalid input', () => {
      expect(formatCurrency('invalid')).toBe('0 VNĐ');
      expect(formatCurrency(null)).toBe('0 VNĐ');
      expect(formatCurrency(undefined)).toBe('0 VNĐ');
    });
  });

  describe('calculateTotal', () => {
    it('should calculate total from items array', () => {
      const items = [
        { price: 100, quantity: 2 },
        { price: 50, quantity: 3 },
      ];
      expect(calculateTotal(items)).toBe(350);
    });

    it('should return 0 for empty array', () => {
      expect(calculateTotal([])).toBe(0);
    });

    it('should handle missing price or quantity', () => {
      const items = [
        { price: 100, quantity: 2 },
        { price: 50 }, // missing quantity
        { quantity: 3 }, // missing price
      ];
      expect(calculateTotal(items)).toBe(200);
    });

    it('should return 0 for invalid input', () => {
      expect(calculateTotal(null)).toBe(0);
      expect(calculateTotal('invalid')).toBe(0);
      expect(calculateTotal(undefined)).toBe(0);
    });
  });

  describe('validateLogin', () => {
    it('should return valid for correct credentials', () => {
      const result = validateLogin('admin', 'admin123');
      expect(result.valid).toBe(true);
      expect(result.message).toBe('Đăng nhập thành công');
    });

    it('should return invalid for wrong credentials', () => {
      const result = validateLogin('admin', 'wrongpass');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Tên đăng nhập hoặc mật khẩu không đúng');
    });

    it('should return invalid for empty username', () => {
      const result = validateLogin('', 'admin123');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Vui lòng nhập đầy đủ thông tin');
    });

    it('should return invalid for empty password', () => {
      const result = validateLogin('admin', '');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Vui lòng nhập đầy đủ thông tin');
    });

    it('should return invalid for both empty', () => {
      const result = validateLogin('', '');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Vui lòng nhập đầy đủ thông tin');
    });
  });

  describe('validateFullName', () => {
    it('should return valid for correct name', () => {
      const result = validateFullName('Nguyễn Văn A');
      expect(result.valid).toBe(true);
      expect(result.message).toBe('');
    });

    it('should return invalid for empty name', () => {
      const result = validateFullName('');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Vui lòng nhập họ và tên');
    });

    it('should return invalid for name too short', () => {
      const result = validateFullName('A');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Họ và tên phải có ít nhất 2 ký tự');
    });

    it('should return invalid for name too long', () => {
      const longName = 'A'.repeat(51);
      const result = validateFullName(longName);
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Họ và tên không được quá 50 ký tự');
    });

    it('should trim whitespace', () => {
      const result = validateFullName('  Nguyễn Văn A  ');
      expect(result.valid).toBe(true);
    });
  });
});

