# Hướng dẫn Demo CI/CD trong Bài Talk

## 🎯 Mục tiêu

Giải thích cho tester về **CI/CD** và cách nó giúp công việc của họ dễ dàng hơn.

---

## ⏱️ Thời gian: 3-5 phút

---

## 📝 Script Demo

### Phần 1: Giới thiệu CI/CD (1 phút)

**Nói:**
> "Bây giờ tôi sẽ giới thiệu về CI/CD - một phần quan trọng của autotest.
> 
> **CI/CD** là gì?
> - **CI** = Continuous Integration - Tích hợp liên tục
> - **CD** = Continuous Deployment - Triển khai liên tục
> 
> Đơn giản: **Tự động chạy tests mỗi khi có code mới**"

---

### Phần 2: Demo trên GitHub (2-3 phút)

**Bước 1: Mở GitHub Repository**

1. Vào repository trên GitHub
2. Click tab **"Actions"**
3. Show: "Đây là nơi chứa các workflows CI/CD"

**Bước 2: Show Workflow Files**

1. Click vào một workflow (ví dụ: `ci.yml`)
2. Giải thích:
   > "Đây là file cấu hình workflow. Nó định nghĩa:
   > - Khi nào chạy (push code, PR, v.v.)
   > - Chạy gì (Unit tests, Integration tests, E2E tests)
   > - Cách chạy (từng bước)"

**Bước 3: Show Workflow Run**

1. Click vào một run đã hoàn thành
2. Show các jobs:
   - ✅ Unit Tests (xanh = pass)
   - ✅ Integration Tests (xanh = pass)
   - ✅ E2E Tests (xanh = pass)
   - ✅ Build (xanh = pass)

3. Giải thích:
   > "Khi dev push code, GitHub tự động:
   > 1. Tải code về server CI
   > 2. Cài đặt dependencies
   > 3. Chạy tất cả tests
   > 4. Báo kết quả
   > 
   > Tất cả tự động, không cần tester làm gì!"

**Bước 4: Show Test Report**

1. Scroll xuống phần **"Artifacts"**
2. Download `playwright-report`
3. Mở HTML report
4. Show:
   > "Đây là test report chi tiết:
   > - Test nào pass, test nào fail
   > - Screenshots khi test fail
   > - Thời gian chạy từng test
   > 
   > Tester có thể xem report này để biết kết quả!"

---

### Phần 3: So sánh (1 phút)

**Trước khi có CI/CD:**
```
Dev commit code
  ↓
Tester nhận thông báo
  ↓
Tester test thủ công (30 phút)
  ↓
Phát hiện bug
  ↓
Báo dev
```

**Sau khi có CI/CD:**
```
Dev commit code
  ↓
CI/CD tự động chạy tests (3 phút)
  ↓
Báo kết quả ngay
```

**Kết luận:**
> "Tiết kiệm 27 phút mỗi lần commit!
> 
> Tester không cần test regression thủ công nữa.
> Chỉ cần test những phần mới hoặc phức tạp."

---

## 💡 Tips khi Demo

### 1. Chuẩn bị trước

- ✅ Push code lên GitHub trước khi demo
- ✅ Đảm bảo có ít nhất 1 workflow run thành công
- ✅ Có sẵn test report để show

### 2. Nếu không có GitHub

- ✅ Show workflow files trong code
- ✅ Giải thích cách hoạt động
- ✅ Dùng screenshots hoặc video

### 3. Trả lời câu hỏi thường gặp

**Q: CI/CD có thay thế tester không?**
> A: Không! CI/CD chỉ test những gì đã được viết sẵn. Tester vẫn cần:
> - Test exploratory
> - Test UI/UX
> - Test cases phức tạp
> - Review test results

**Q: CI/CD có đắt không?**
> A: GitHub Actions có free tier:
> - 2,000 phút/tháng cho private repo
> - Unlimited cho public repo
> - Đủ cho hầu hết projects

**Q: Setup có khó không?**
> A: Không! Project này đã có sẵn workflows. Chỉ cần:
> 1. Push code lên GitHub
> 2. Workflows tự động chạy
> 3. Xem kết quả

---

## 🎬 Demo Flow

```
1. Giới thiệu CI/CD (1 phút)
   ↓
2. Mở GitHub Actions tab (30 giây)
   ↓
3. Show workflow files (30 giây)
   ↓
4. Show workflow run (1 phút)
   ↓
5. Show test report (30 giây)
   ↓
6. So sánh trước/sau (1 phút)
   ↓
7. Q&A (nếu có thời gian)
```

---

## 📊 Slide gợi ý

### Slide 1: Vấn đề
- "Tester phải test mỗi lần có code mới"
- "Mất thời gian, dễ sai sót"

### Slide 2: Giải pháp
- "CI/CD tự động chạy tests"
- "Phát hiện lỗi ngay lập tức"

### Slide 3: Demo
- Show GitHub Actions
- Show workflow run
- Show test report

### Slide 4: Lợi ích
- "Tiết kiệm thời gian"
- "Phát hiện lỗi sớm"
- "Tự tin hơn khi release"

---

## ✅ Checklist trước khi demo

- [ ] Code đã push lên GitHub
- [ ] Có ít nhất 1 workflow run thành công
- [ ] Test report đã được generate
- [ ] Đã test mở GitHub Actions tab
- [ ] Đã chuẩn bị answers cho Q&A

---

## 🎯 Kết luận

CI/CD giúp:
- ✅ **Tự động hóa** testing
- ✅ **Tiết kiệm thời gian** cho tester
- ✅ **Phát hiện lỗi sớm**
- ✅ **Tăng chất lượng** code

**Tester không bị thay thế, mà được hỗ trợ tốt hơn!** 🚀

---

**Chúc bạn demo CI/CD thành công! 🎉**

