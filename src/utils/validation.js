/**
 * Utility functions để test - Unit Test examples
 * Các functions này được test riêng lẻ, không phụ thuộc React/UI
 */

// Validate email
export const validateEmail = (email) => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number (Vietnam)
export const validatePhone = (phone) => {
  if (!phone) return false;
  const phoneRegex = /^[0-9]{10,11}$/;
  return phoneRegex.test(phone);
};

// Format currency VNĐ
export const formatCurrency = (amount) => {
  if (typeof amount !== 'number') return '0 VNĐ';
  return new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';
};

// Calculate total from array of items
export const calculateTotal = (items) => {
  if (!Array.isArray(items)) return 0;
  return items.reduce((sum, item) => {
    return sum + (item.price * item.quantity || 0);
  }, 0);
};

// Login validation logic
export const validateLogin = (username, password) => {
  if (!username || !password) {
    return { valid: false, message: 'Vui lòng nhập đầy đủ thông tin' };
  }
  
  if (username === 'admin' && password === 'admin123') {
    return { valid: true, message: 'Đăng nhập thành công' };
  }
  
  return { valid: false, message: 'Tên đăng nhập hoặc mật khẩu không đúng' };
};

// Validate full name (Vietnamese name)
export const validateFullName = (name) => {
  if (!name || name.trim().length === 0) {
    return { valid: false, message: 'Vui lòng nhập họ và tên' };
  }
  
  if (name.trim().length < 2) {
    return { valid: false, message: 'Họ và tên phải có ít nhất 2 ký tự' };
  }
  
  if (name.trim().length > 50) {
    return { valid: false, message: 'Họ và tên không được quá 50 ký tự' };
  }
  
  return { valid: true, message: '' };
};

