# Project Demo Autotest với React + Ant Design + Playwright

Đây là project demo để trình bày về autotest cho các tester. Project bao gồm một ứng dụng React đơn giản với Ant Design và các test cases sử dụng Playwright.

## 📋 Mục lục

- [Cài đặt](#cài-đặt)
- [Chạy ứng dụng](#chạy-ứng-dụng)
- [Chạy tests](#chạy-tests)
- [Cấu trúc project](#cấu-trúc-project)
- [Các trang trong ứng dụng](#các-trang-trong-ứng-dụng)
- [Test cases](#test-cases)
- [Hướng dẫn cho tester](#hướng-dẫn-cho-tester)

## 🚀 Cài đặt

```bash
# Cài đặt dependencies
npm install

# Cài đặt Playwright browsers (nếu chưa có)
npx playwright install chromium
```

## 🎯 Chạy ứng dụng

```bash
npm run dev
```

Ứng dụng sẽ chạy tại: http://localhost:5173

**Thông tin đăng nhập demo:**
- Username: `admin`
- Password: `admin123`

## 🧪 Chạy tests

### Chạy tất cả tests (headless mode)
```bash
npm test
```

### Chạy tests với UI mode (khuyến nghị cho demo)
```bash
npm run test:ui
```

### Chạy tests với browser hiển thị
```bash
npm run test:headed
```

### Chạy tests ở chế độ debug
```bash
npm run test:debug
```

### Chạy test file cụ thể
```bash
npx playwright test tests/login.spec.js
```

## 📁 Cấu trúc project

```
auto_test/
├── src/
│   ├── pages/
│   │   ├── Login.jsx          # Trang đăng nhập
│   │   ├── Dashboard.jsx       # Trang dashboard
│   │   ├── Form.jsx            # Trang form đăng ký
│   │   └── Table.jsx           # Trang quản lý bảng
│   ├── App.jsx                 # Component chính với routing
│   └── main.jsx                # Entry point
├── tests/
│   ├── login.spec.js           # Tests cho trang login
│   ├── dashboard.spec.js       # Tests cho trang dashboard
│   ├── form.spec.js            # Tests cho trang form
│   └── table.spec.js           # Tests cho trang table
├── playwright.config.js         # Cấu hình Playwright
└── package.json
```

## 📄 Các trang trong ứng dụng

### 1. Trang Login (`/login`)
- Form đăng nhập với username và password
- Validation form
- Demo đăng nhập thành công/thất bại

### 2. Trang Dashboard (`/dashboard`)
- Hiển thị các thống kê (người dùng, đơn hàng, doanh thu, nhóm)
- Navigation đến các trang khác
- Điều hướng giữa các trang

### 3. Trang Form (`/form`)
- Form đăng ký với nhiều loại input:
  - Text input (Họ tên, Email, Số điện thoại)
  - Select (Giới tính)
  - DatePicker (Ngày sinh)
  - TextArea (Ghi chú)
- Validation đầy đủ
- Submit và reset form

### 4. Trang Table (`/table`)
- Bảng dữ liệu người dùng
- Tìm kiếm theo tên/email
- Sắp xếp (sort)
- Actions (Xem, Xóa)
- Pagination

## 🧪 Test cases

### Login Tests (`tests/login.spec.js`)
- ✅ Hiển thị đúng form đăng nhập
- ✅ Validation khi submit form trống
- ✅ Đăng nhập thất bại với thông tin sai
- ✅ Đăng nhập thành công và chuyển đến dashboard

### Dashboard Tests (`tests/dashboard.spec.js`)
- ✅ Hiển thị đúng các thống kê
- ✅ Điều hướng đến trang Form
- ✅ Điều hướng đến trang Table

### Form Tests (`tests/form.spec.js`)
- ✅ Hiển thị đúng form đăng ký
- ✅ Validation email không hợp lệ
- ✅ Validation số điện thoại không hợp lệ
- ✅ Submit form thành công với dữ liệu hợp lệ
- ✅ Reset form
- ✅ Quay lại Dashboard

### Table Tests (`tests/table.spec.js`)
- ✅ Hiển thị đúng bảng dữ liệu
- ✅ Tìm kiếm theo tên
- ✅ Tìm kiếm theo email
- ✅ Sắp xếp theo cột
- ✅ Click nút Xem chi tiết
- ✅ Click nút Xóa
- ✅ Làm mới dữ liệu
- ✅ Quay lại Dashboard

## 👨‍💻 Hướng dẫn cho tester

### 1. Xem test chạy với UI mode (Khuyến nghị)

```bash
npm run test:ui
```

UI mode sẽ mở một cửa sổ cho phép bạn:
- Xem từng test case
- Chạy test từng cái một
- Xem kết quả real-time
- Xem screenshots khi test fail
- Debug dễ dàng

### 2. Hiểu cấu trúc test

Mỗi test file có cấu trúc:
```javascript
test.describe('Tên nhóm test', () => {
  test.beforeEach(async ({ page }) => {
    // Setup trước mỗi test
  });

  test('Tên test case', async ({ page }) => {
    // Các bước test
    await page.goto('/url');
    await page.getByTestId('element').click();
    await expect(page.locator('text')).toBeVisible();
  });
});
```

### 3. Các cách tìm element trong Playwright

- **By test-id** (Khuyến nghị): `page.getByTestId('login-button')`
- **By text**: `page.locator('text=Đăng Nhập')`
- **By CSS selector**: `page.locator('.ant-form-item')`
- **By role**: `page.getByRole('button', { name: 'Submit' })`

### 4. Các assertions phổ biến

- `toBeVisible()` - Kiểm tra element hiển thị
- `toContainText()` - Kiểm tra text
- `toHaveValue()` - Kiểm tra giá trị input
- `toHaveURL()` - Kiểm tra URL
- `toHaveCount()` - Kiểm tra số lượng elements

### 5. Chạy test và xem kết quả

Sau khi chạy test, Playwright sẽ tạo:
- **HTML Report**: Xem tại `playwright-report/index.html`
- **Screenshots**: Khi test fail, screenshots được lưu tự động
- **Videos**: (nếu bật trong config) Video của test run

### 6. Viết test mới

1. Tạo file mới trong thư mục `tests/`
2. Import `test` và `expect` từ `@playwright/test`
3. Viết test cases theo cấu trúc trên
4. Chạy test: `npx playwright test tests/your-test.spec.js`

## 💡 Tips cho bài talk

1. **Demo với UI mode**: Dễ hiểu nhất, có thể pause và giải thích từng bước
2. **Show screenshots**: Khi test fail, show screenshots để giải thích
3. **So sánh manual vs auto**: 
   - Manual: Mất 30 phút test 4 trang
   - Auto: Chạy tất cả trong 10 giây
4. **Giải thích test data**: Dùng `data-testid` để dễ maintain
5. **Show report**: HTML report rất đẹp và dễ hiểu

## 🔄 CI/CD với GitHub Actions

Project này có sẵn **GitHub Actions workflows** để demo CI/CD:

### Workflows có sẵn:

1. **`ci.yml`** - Workflow đầy đủ (Unit + Integration + E2E)
2. **`e2e-only.yml`** - Chỉ E2E tests (đơn giản, dễ hiểu)
3. **`all-tests.yml`** - Chạy tất cả tests song song

### Cách sử dụng:

1. Push code lên GitHub
2. Vào tab **"Actions"** trên GitHub
3. Xem workflows tự động chạy
4. Xem kết quả tests và reports

### Tài liệu chi tiết:

Xem [CICD_GUIDE.md](./CICD_GUIDE.md) để hiểu rõ về CI/CD và cách hoạt động.

**Lợi ích:**
- ✅ Tests tự động chạy mỗi khi có code mới
- ✅ Phát hiện lỗi ngay lập tức
- ✅ Tester không cần test regression thủ công
- ✅ Tự tin hơn khi release

---

## 📚 Tài liệu tham khảo

- [Playwright Documentation](https://playwright.dev/)
- [Ant Design Documentation](https://ant.design/)
- [React Router Documentation](https://reactrouter.com/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)

## 📖 Các tài liệu trong project

- [README.md](./README.md) - Hướng dẫn tổng quan
- [TESTING_GUIDE.md](./TESTING_GUIDE.md) - Hướng dẫn về 3 loại test
- [TEST_TYPES.md](./TEST_TYPES.md) - Giải thích các loại test
- [CICD_GUIDE.md](./CICD_GUIDE.md) - Hướng dẫn CI/CD
- [PLAYWRIGHT_SETUP.md](./PLAYWRIGHT_SETUP.md) - Setup Playwright

## 🎯 Mục tiêu của project này

Project này được thiết kế để:
- ✅ Dễ hiểu cho tester mới bắt đầu
- ✅ Có đủ các loại test cases phổ biến
- ✅ Code rõ ràng, có comment tiếng Việt
- ✅ Có thể demo trực quan trong bài talk
- ✅ Có CI/CD workflows để demo
- ✅ Có thể mở rộng thêm test cases

---

**Chúc bạn có bài talk thành công! 🎉**
