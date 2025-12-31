# Các Loại Test và Project này đang dùng gì?

## 📊 Tổng quan các loại test

### 1. **Unit Test** (Kiểm thử đơn vị)
**Mục đích:** Test từng function/component riêng lẻ, cô lập

**Ví dụ:**
```javascript
// Test một function tính toán
function add(a, b) {
  return a + b;
}

test('add function', () => {
  expect(add(2, 3)).toBe(5);
});
```

**Đặc điểm:**
- ✅ Nhanh (chạy trong vài ms)
- ✅ Dễ viết
- ✅ Test logic thuần túy
- ❌ Không test UI
- ❌ Không test tương tác giữa các components

**Thư viện phổ biến:**
- Jest
- Vitest
- React Testing Library (cho React components)

---

### 2. **Integration Test** (Kiểm thử tích hợp)
**Mục đích:** Test sự tương tác giữa các components/modules

**Ví dụ:**
```javascript
// Test form submit với API
test('Form submit calls API', async () => {
  const { getByLabelText, getByRole } = render(<LoginForm />);
  fireEvent.change(getByLabelText('Email'), { target: { value: 'test@example.com' } });
  fireEvent.click(getByRole('button', { name: 'Submit' }));
  await waitFor(() => {
    expect(mockAPI).toHaveBeenCalled();
  });
});
```

**Đặc điểm:**
- ✅ Test tương tác giữa components
- ✅ Test với mock data/API
- ✅ Nhanh hơn E2E
- ❌ Vẫn không test trên browser thật

**Thư viện phổ biến:**
- React Testing Library
- Jest với mocks

---

### 3. **E2E Test** (End-to-End Test) ⭐ **Project này đang dùng**
**Mục đích:** Test toàn bộ flow từ đầu đến cuối như user thật

**Ví dụ (từ project này):**
```javascript
test('Đăng nhập thành công', async ({ page }) => {
  await page.goto('/login');
  await page.getByTestId('username-input').fill('admin');
  await page.getByTestId('password-input').fill('admin123');
  await page.getByTestId('login-button').click();
  await expect(page).toHaveURL(/.*dashboard/);
});
```

**Đặc điểm:**
- ✅ Test như user thật (mở browser, click, nhập liệu)
- ✅ Test toàn bộ flow từ đầu đến cuối
- ✅ Test trên browser thật (Chrome, Firefox, Safari)
- ✅ Phát hiện lỗi UI, routing, API integration
- ❌ Chậm hơn (vài giây mỗi test)
- ❌ Cần setup phức tạp hơn

**Thư viện phổ biến:**
- **Playwright** ⭐ (Project này dùng)
- Cypress
- Selenium
- Puppeteer

---

### 4. **Visual Regression Test**
**Mục đích:** So sánh screenshot để phát hiện thay đổi UI không mong muốn

**Ví dụ:**
```javascript
test('Login page looks correct', async ({ page }) => {
  await page.goto('/login');
  await expect(page).toHaveScreenshot('login-page.png');
});
```

---

### 5. **Performance Test**
**Mục đích:** Đo tốc độ, thời gian load, memory usage

---

## 🎯 Project này đang dùng **E2E Test với Playwright**

### Tại sao chọn E2E Test?

1. **Phù hợp với mục đích demo cho tester**
   - Tester thường làm manual test trên browser
   - E2E test mô phỏng chính xác cách tester test thủ công
   - Dễ hiểu và dễ giải thích

2. **Test toàn bộ flow**
   - Test từ login → dashboard → form → table
   - Phát hiện lỗi integration giữa các trang
   - Test routing, navigation

3. **Trực quan cho bài talk**
   - Có thể xem browser chạy test
   - Screenshots khi test fail
   - Video recording (nếu bật)

4. **Phù hợp với React SPA**
   - Test routing với React Router
   - Test form validation
   - Test table interactions

### Các test files trong project:

```
tests/
├── login.spec.js        → E2E test cho trang login
├── dashboard.spec.js    → E2E test cho trang dashboard
├── form.spec.js        → E2E test cho trang form
├── table.spec.js       → E2E test cho trang table
└── e2e-flow.spec.js    → E2E test flow hoàn chỉnh
```

Tất cả đều là **E2E tests** vì:
- ✅ Chạy trên browser thật (Chromium)
- ✅ Test như user thật (click, type, navigate)
- ✅ Test toàn bộ flow từ đầu đến cuối
- ✅ Test trên ứng dụng đã build (localhost:5173)

---

## 📊 So sánh nhanh

| Tiêu chí | Unit Test | Integration Test | E2E Test (Project này) |
|----------|-----------|------------------|------------------------|
| **Tốc độ** | ⚡⚡⚡ Rất nhanh | ⚡⚡ Nhanh | ⚡ Chậm hơn |
| **Phạm vi** | 1 function | Nhiều components | Toàn bộ app |
| **Browser** | ❌ Không | ❌ Không | ✅ Có |
| **Setup** | Dễ | Trung bình | Phức tạp hơn |
| **Phát hiện lỗi** | Logic | Integration | UI + Flow |
| **Chi phí** | Thấp | Trung bình | Cao hơn |

---

## 💡 Khi nào dùng loại test nào?

### Unit Test
- ✅ Test utility functions
- ✅ Test business logic
- ✅ Test calculations, validations

### Integration Test
- ✅ Test component interactions
- ✅ Test với mock API
- ✅ Test form submissions

### E2E Test (Như project này)
- ✅ Test user flows hoàn chỉnh
- ✅ Test critical paths (login, checkout, etc.)
- ✅ Test cross-browser compatibility
- ✅ Test trước khi release

---

## 🔄 Testing Pyramid

```
        /\
       /  \      E2E Tests (Ít, quan trọng)
      /____\
     /      \    Integration Tests (Trung bình)
    /________\
   /          \  Unit Tests (Nhiều, nhanh)
  /____________\
```

**Lý tưởng:** Nhiều Unit Tests → Một số Integration Tests → Ít E2E Tests

**Project này:** Tập trung vào E2E Tests vì mục đích demo và học tập

---

## 🎓 Cho bài talk của bạn

### Điểm mạnh của E2E Test (Project này):
1. **Trực quan:** Có thể show browser chạy test
2. **Dễ hiểu:** Tester thấy giống manual test
3. **Toàn diện:** Test cả UI, routing, API
4. **Thực tế:** Mô phỏng user thật

### Có thể đề cập:
- "Project này dùng E2E Test với Playwright"
- "E2E test mô phỏng cách tester test thủ công"
- "Có thể test trên nhiều browsers (Chrome, Firefox, Safari)"
- "Phù hợp để test critical flows như login, checkout"

---

## 🚀 Nếu muốn thêm Unit Test

Nếu bạn muốn demo cả Unit Test, có thể thêm:

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest
```

Và tạo file test:
```javascript
// src/components/__tests__/Button.test.jsx
import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import Button from '../Button';

test('Button renders correctly', () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText('Click me')).toBeInTheDocument();
});
```

Nhưng với mục đích demo cho tester, **E2E Test là lựa chọn tốt nhất!** ✅

