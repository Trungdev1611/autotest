# Hướng dẫn Testing trong Project

## 📊 3 Loại Test trong Project

Project này có **3 loại test** để demo đầy đủ về testing:

### 1. **Unit Tests** (`npm run test:unit`)
- **Vị trí**: `src/utils/__tests__/`
- **Mục đích**: Test các utility functions riêng lẻ
- **Ví dụ**: `validation.test.js`
- **Đặc điểm**: 
  - ⚡ Rất nhanh (vài ms)
  - Không cần browser
  - Test logic thuần túy

### 2. **Integration Tests** (`npm run test:integration`)
- **Vị trí**: `src/pages/__tests__/`
- **Mục đích**: Test React components với user interactions
- **Ví dụ**: `Login.integration.test.jsx`
- **Đặc điểm**:
  - ⚡ Nhanh (vài giây)
  - Test component render và interactions
  - Không cần browser thật

### 3. **E2E Tests** (`npm test`)
- **Vị trí**: `tests/`
- **Mục đích**: Test toàn bộ flow trên browser
- **Ví dụ**: `login.spec.js`
- **Đặc điểm**:
  - ⚡ Chậm hơn (vài giây mỗi test)
  - Test trên browser thật
  - Test toàn bộ user flow

---

## 🚀 Cách chạy tests

### Unit Tests

```bash
# Chạy unit tests với watch mode
npm run test:unit

# Chạy unit tests với UI mode (khuyến nghị cho demo)
npm run test:unit:ui

# Chạy unit tests một lần (không watch)
npm run test:unit:run

# Chạy unit tests với coverage report
npm run test:unit:coverage
```

### Integration Tests

```bash
# Chạy integration tests
npm run test:integration

# Chạy integration tests với UI mode
npm run test:integration:ui
```

### E2E Tests

```bash
# Chạy E2E tests (headless)
npm test

# Chạy E2E tests với UI mode (khuyến nghị)
npm run test:ui

# Chạy E2E tests với browser hiển thị
npm run test:headed
```

### Chạy tất cả tests

```bash
npm run test:all
```

---

## 📁 Cấu trúc Test Files

```
auto_test/
├── src/
│   ├── utils/
│   │   ├── validation.js                    # Utility functions
│   │   └── __tests__/
│   │       └── validation.test.js          # Unit Tests
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Form.jsx
│   │   ├── Dashboard.jsx
│   │   └── __tests__/
│   │       ├── Login.integration.test.jsx   # Integration Tests
│   │       ├── Form.integration.test.jsx
│   │       └── Dashboard.integration.test.jsx
│   └── test/
│       └── setup.js                         # Test setup
├── tests/
│   ├── login.spec.js                        # E2E Tests
│   ├── form.spec.js
│   ├── dashboard.spec.js
│   ├── table.spec.js
│   └── e2e-flow.spec.js
└── package.json
```

---

## 📊 So sánh 3 loại test

| Tiêu chí | Unit Test | Integration Test | E2E Test |
|----------|-----------|-------------------|----------|
| **Tốc độ** | ⚡⚡⚡ Rất nhanh | ⚡⚡ Nhanh | ⚡ Chậm hơn |
| **Phạm vi** | 1 function | Component | Toàn app |
| **Browser** | ❌ Không | ❌ Không | ✅ Có |
| **Setup** | Dễ | Trung bình | Phức tạp |
| **Phát hiện lỗi** | Logic | Integration | UI + Flow |
| **Ví dụ** | `validateEmail()` | `<Login />` component | Login flow |

---

## 💡 Ví dụ từng loại test

### Unit Test Example

```javascript
// src/utils/__tests__/validation.test.js
import { validateEmail } from '../validation';

test('validateEmail returns true for valid email', () => {
  expect(validateEmail('test@example.com')).toBe(true);
});
```

**Khi nào dùng:** Test logic thuần túy, không phụ thuộc React/UI

---

### Integration Test Example

```javascript
// src/pages/__tests__/Login.integration.test.jsx
test('should fill form fields correctly', async () => {
  const user = userEvent.setup();
  render(<Login />);
  
  await user.type(screen.getByTestId('username-input'), 'admin');
  expect(screen.getByTestId('username-input')).toHaveValue('admin');
});
```

**Khi nào dùng:** Test component render, user interactions, form validation

---

### E2E Test Example

```javascript
// tests/login.spec.js
test('Đăng nhập thành công', async ({ page }) => {
  await page.goto('/login');
  await page.getByTestId('username-input').fill('admin');
  await page.getByTestId('password-input').fill('admin123');
  await page.getByTestId('login-button').click();
  await expect(page).toHaveURL(/.*dashboard/);
});
```

**Khi nào dùng:** Test toàn bộ flow từ đầu đến cuối, test trên browser thật

---

## 🎯 Testing Pyramid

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

**Project này:** Có cả 3 loại để demo đầy đủ! ✅

---

## 📝 Viết test mới

### Viết Unit Test mới

1. Tạo file trong `src/utils/__tests__/`
2. Import function cần test
3. Viết test cases

```javascript
import { describe, it, expect } from 'vitest';
import { myFunction } from '../myUtils';

describe('myFunction', () => {
  it('should work correctly', () => {
    expect(myFunction('input')).toBe('expected');
  });
});
```

### Viết Integration Test mới

1. Tạo file trong `src/pages/__tests__/`
2. Import component cần test
3. Render component và test interactions

```javascript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MyComponent from '../MyComponent';

test('should render correctly', () => {
  render(<MyComponent />);
  expect(screen.getByText('Hello')).toBeInTheDocument();
});
```

### Viết E2E Test mới

1. Tạo file trong `tests/`
2. Import `test` và `expect` từ Playwright
3. Viết test flow

```javascript
import { test, expect } from '@playwright/test';

test('my test', async ({ page }) => {
  await page.goto('/url');
  await page.getByTestId('button').click();
  await expect(page).toHaveURL(/.*success/);
});
```

---

## 🎓 Cho bài talk

### Demo thứ tự:

1. **Unit Test** (30 giây)
   - Show: `npm run test:unit:ui`
   - Giải thích: Test functions riêng lẻ, rất nhanh

2. **Integration Test** (1 phút)
   - Show: `npm run test:integration:ui`
   - Giải thích: Test components với interactions

3. **E2E Test** (2 phút)
   - Show: `npm run test:ui`
   - Giải thích: Test toàn bộ flow trên browser

### So sánh:
- Unit: ⚡⚡⚡ Rất nhanh, test logic
- Integration: ⚡⚡ Nhanh, test components
- E2E: ⚡ Chậm hơn, test toàn bộ flow

---

## 📚 Tài liệu tham khảo

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev/)

---

**Chúc bạn demo thành công! 🎉**

