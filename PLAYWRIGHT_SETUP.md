# Hướng dẫn cài đặt Playwright Browsers

## 📦 Lệnh cài đặt browsers

### 1. Cài đặt Chromium (mặc định - khuyến nghị)
```bash
npx playwright install chromium
```

**Khi nào dùng:**
- Lần đầu setup project
- Chỉ cần test trên Chrome/Chromium
- Muốn setup nhanh (Chromium nhẹ nhất)

### 2. Cài đặt tất cả browsers (Chrome, Firefox, Safari)
```bash
npx playwright install
```
hoặc
```bash
npx playwright install --with-deps
```

**Khi nào dùng:**
- Muốn test trên nhiều browsers
- Cần test cross-browser compatibility
- `--with-deps` cài thêm system dependencies (cần cho Linux)

### 3. Cài đặt browser cụ thể
```bash
# Chỉ Firefox
npx playwright install firefox

# Chỉ WebKit (Safari engine)
npx playwright install webkit

# Chỉ Chrome (khác với Chromium)
npx playwright install chrome
```

## 🔍 Kiểm tra browsers đã cài

```bash
npx playwright install --dry-run
```

Lệnh này sẽ hiển thị browsers nào đã cài và browsers nào chưa cài.

## 📍 Vị trí lưu browsers

Browsers được cài vào:
- **macOS/Linux**: `~/Library/Caches/ms-playwright/` hoặc `~/.cache/ms-playwright/`
- **Windows**: `%USERPROFILE%\AppData\Local\ms-playwright\`

Kích thước mỗi browser khoảng **150-300 MB**.

## ⚠️ Lưu ý

1. **Lần đầu chạy test**: Nếu chưa cài browser, Playwright sẽ tự động hỏi có muốn cài không
2. **CI/CD**: Trên server CI, cần chạy `npx playwright install --with-deps` để cài system dependencies
3. **Offline**: Browsers được tải về local, có thể chạy test offline sau khi cài

## 🎯 Cho project này

Project này chỉ cần Chromium:
```bash
npx playwright install chromium
```

Đã được chạy trong quá trình setup, nên bạn không cần chạy lại nữa!

## 💡 Tips

- **Lần đầu**: Chạy `npx playwright install chromium` (đã làm rồi ✅)
- **Nếu test fail vì thiếu browser**: Chạy lại lệnh install
- **Muốn test nhiều browsers**: Cài tất cả với `npx playwright install`

