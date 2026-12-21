# Bài tập HTML và CSS - Bài 20: Hiệu ứng ảnh CSS3

## Thông tin sinh viên
* **Họ và tên:** Nguyễn Phạm Sơn Hà
* **Mã sinh viên (MSV):** 2551261020

## Mô tả

Trang minh họa các hiệu ứng ảnh sử dụng CSS3 (kết hợp JavaScript tương tác) với hình ảnh hoa hồng.

## Minh họa

![Ảnh minh họa](images/page_illustration.jpg)

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: *Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex20
  npx live-server
  ```
  *(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt).*
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang.

## Tệp chính

- `index.html`: cấu trúc trang minh họa hiệu ứng ảnh CSS3.
- `css/style.css`: định dạng giao diện và các hiệu ứng CSS3 cho ảnh.
- `js/script.js`: xử lý tương tác hiệu ứng trên trang.
- `images/hoahong.gif`: hình ảnh hoa hồng dùng để minh họa hiệu ứng.
