# Hướng dẫn CI/CD với GitHub Actions

## 🤔 CI/CD là gì?

**CI/CD** = **Continuous Integration / Continuous Deployment**

### Continuous Integration (CI)
- **Tích hợp liên tục**: Tự động chạy tests mỗi khi có code mới
- **Mục đích**: Phát hiện lỗi sớm, đảm bảo code luôn hoạt động

### Continuous Deployment (CD)
- **Triển khai liên tục**: Tự động deploy code lên server sau khi tests pass
- **Mục đích**: Release nhanh, tự động

---

## 🎯 Tại sao cần CI/CD?

### Vấn đề không có CI/CD:
1. ❌ Dev commit code → Tester phải test thủ công
2. ❌ Phát hiện lỗi muộn → Mất thời gian fix
3. ❌ Không biết code có break không
4. ❌ Release thủ công → Dễ sai sót

### Có CI/CD:
1. ✅ Dev commit code → Tests tự động chạy
2. ✅ Phát hiện lỗi ngay lập tức
3. ✅ Biết ngay code có hoạt động không
4. ✅ Tự động deploy nếu tests pass

---

## 📁 Cấu trúc GitHub Actions

```
.github/
└── workflows/
    ├── ci.yml              # Workflow đầy đủ (Unit + Integration + E2E)
    ├── e2e-only.yml        # Chỉ E2E tests (đơn giản, dễ hiểu)
    └── all-tests.yml       # Chạy tất cả tests song song
```

---

## 🔄 Workflow hoạt động như thế nào?

### Khi Dev push code lên GitHub:

```
1. Dev commit code
   ↓
2. GitHub nhận được code mới
   ↓
3. GitHub Actions tự động chạy workflow
   ↓
4. Server CI tải code về
   ↓
5. Cài đặt dependencies
   ↓
6. Chạy tests (Unit → Integration → E2E)
   ↓
7. Nếu tests pass → ✅ Success
   Nếu tests fail → ❌ Failed (báo cho dev)
```

---

## 📊 Các Workflows trong Project

### 1. `ci.yml` - Workflow đầy đủ

**Chạy:**
- Unit Tests
- Integration Tests  
- E2E Tests
- Build Check

**Khi nào dùng:**
- Cho production
- Khi cần test đầy đủ

**Thời gian:** ~5-10 phút

---

### 2. `e2e-only.yml` - Chỉ E2E Tests

**Chạy:**
- Chỉ E2E Tests

**Khi nào dùng:**
- Demo nhanh cho tester
- Khi chỉ cần test E2E

**Thời gian:** ~3-5 phút

---

### 3. `all-tests.yml` - Chạy song song

**Chạy:**
- Tất cả tests chạy song song (nhanh hơn)

**Khi nào dùng:**
- Khi muốn tối ưu thời gian
- Cho team lớn

**Thời gian:** ~3-5 phút (nhanh hơn vì chạy song song)

---

## 🚀 Cách sử dụng

### 1. Xem Workflows trên GitHub

1. Vào repository trên GitHub
2. Click tab **"Actions"**
3. Xem danh sách workflows
4. Click vào workflow để xem chi tiết

### 2. Chạy Workflow thủ công

1. Vào tab **"Actions"**
2. Chọn workflow muốn chạy
3. Click **"Run workflow"**
4. Chọn branch và click **"Run workflow"**

### 3. Xem kết quả

1. Vào tab **"Actions"**
2. Click vào run mới nhất
3. Xem từng job:
   - ✅ Xanh = Pass
   - ❌ Đỏ = Fail
4. Click vào job để xem logs chi tiết

### 4. Download Test Reports

1. Vào run đã hoàn thành
2. Scroll xuống phần **"Artifacts"**
3. Download:
   - `playwright-report` - HTML report của E2E tests
   - `test-results` - Screenshots và videos

---

## 💡 Demo cho Tester

### Scenario 1: Dev commit code có bug

1. **Dev commit code** với bug
2. **GitHub Actions tự động chạy tests**
3. **Tests fail** → ❌ Red badge
4. **Dev nhận notification** → Fix ngay
5. **Tester không cần test** → Tiết kiệm thời gian!

### Scenario 2: Dev commit code đúng

1. **Dev commit code** đúng
2. **GitHub Actions tự động chạy tests**
3. **Tests pass** → ✅ Green badge
4. **Code tự động merge** (nếu có auto-merge)
5. **Tester chỉ cần test manual những phần mới**

---

## 📈 Lợi ích cho Tester

### 1. Tiết kiệm thời gian
- **Không cần test regression** mỗi lần có code mới
- **CI/CD tự động test** → Tester tập trung vào exploratory testing

### 2. Phát hiện lỗi sớm
- **Tests chạy ngay sau khi commit**
- **Phát hiện lỗi trong vài phút** thay vì vài giờ

### 3. Tự tin hơn
- **Biết chắc code đã được test**
- **Có test report để tham khảo**

### 4. Làm việc hiệu quả hơn
- **Tập trung vào test cases phức tạp**
- **Không phải test đi test lại những thứ đơn giản**

---

## 🎓 So sánh: Không CI/CD vs Có CI/CD

| Tiêu chí | Không CI/CD | Có CI/CD |
|----------|-------------|----------|
| **Test sau mỗi commit** | ❌ Manual | ✅ Tự động |
| **Thời gian phát hiện lỗi** | Vài giờ/ngày | Vài phút |
| **Tester phải làm gì** | Test regression mỗi lần | Chỉ test phần mới |
| **Tự tin release** | ❌ Không chắc | ✅ Chắc chắn |
| **Chi phí** | Cao (nhân lực) | Thấp (tự động) |

---

## 🔧 Cấu hình Workflow

### Trigger Workflow

Workflow sẽ chạy khi:
- ✅ Push code lên `main` hoặc `master`
- ✅ Tạo Pull Request
- ✅ Chạy thủ công từ GitHub UI

### Các bước trong Workflow

1. **Checkout code** - Tải code về
2. **Setup Node.js** - Cài Node.js
3. **Install dependencies** - Cài packages
4. **Install Playwright** - Cài browsers (cho E2E)
5. **Build** - Build ứng dụng
6. **Run tests** - Chạy tests
7. **Upload results** - Lưu kết quả

---

## 📝 Ví dụ thực tế

### Trước khi có CI/CD:

```
Dev commit code (10:00 AM)
  ↓
Tester nhận thông báo (10:05 AM)
  ↓
Tester test thủ công (10:10 AM - 10:40 AM) ← 30 phút
  ↓
Phát hiện bug (10:40 AM)
  ↓
Báo dev (10:45 AM)
  ↓
Dev fix (11:00 AM)
  ↓
Tester test lại (11:05 AM - 11:35 AM) ← 30 phút nữa
```

**Tổng thời gian:** 1 giờ 35 phút

### Sau khi có CI/CD:

```
Dev commit code (10:00 AM)
  ↓
CI/CD tự động chạy tests (10:01 AM)
  ↓
Tests fail (10:03 AM) ← 3 phút
  ↓
Dev nhận notification (10:03 AM)
  ↓
Dev fix (10:10 AM)
  ↓
CI/CD chạy lại tests (10:11 AM)
  ↓
Tests pass (10:13 AM) ← 2 phút
```

**Tổng thời gian:** 13 phút

**Tiết kiệm:** 1 giờ 22 phút! ⏰

---

## 🎯 Kết luận

CI/CD giúp:
- ✅ **Tự động hóa** testing
- ✅ **Phát hiện lỗi sớm**
- ✅ **Tiết kiệm thời gian** cho tester
- ✅ **Tăng chất lượng** code
- ✅ **Tự tin hơn** khi release

**Tester không bị thay thế**, mà được **hỗ trợ** bởi CI/CD để làm việc hiệu quả hơn! 🚀

---

## 📚 Tài liệu tham khảo

- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Playwright CI/CD Guide](https://playwright.dev/docs/ci)
- [Vitest CI/CD Guide](https://vitest.dev/guide/ci.html)

---

**Chúc bạn demo CI/CD thành công! 🎉**

