
# Bài tập HTML và CSS - Bài 22: Chế độ Tối / Sáng (Dark / Light Theme)

## Thông tin sinh viên
* **Họ và tên:** Nguyễn Phạm Sơn Hà
* **Mã sinh viên (MSV):** 2551261020
* 
## Mô tả

Trang giới thiệu và minh họa tính năng chuyển đổi chế độ Tối / Sáng sử dụng biến CSS (CSS Variables), chuyển màu mượt và JavaScript.

## Minh họa

![Ảnh minh họa](images/page_illustration.jpg)

## Kỹ thuật đã dùng

- **CSS Variables (`:root` và `body.toi`)**: Khai báo bộ biến màu cho chế độ sáng và ghi đè khi có class `.toi`.
- **CSS `transition`**: Chuyển đổi mượt mà màu nền, màu chữ, viền và vị trí nút gạt (`transform: translateX(32px)`).
- **Flexbox**: Bố cục phần đầu trang (`.thanh-dau`) và danh sách thẻ nội dung (`.noi-dung`).
- **JavaScript DOM & `localStorage`**: Bắt sự kiện click nút gạt để bật/tắt class `.toi`, cập nhật `aria-checked`, nội dung trạng thái và lưu lựa chọn vào `localStorage` (kèm nhận diện `prefers-color-scheme: dark`).

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: *Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex22
  npx live-server
  ```
  *(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt).*
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem và thử chuyển đổi theme.

## Tệp chính

- `index.html`: cấu trúc trang giới thiệu chế độ Tối / Sáng.
- `css/style.css`: định nghĩa biến CSS và hiệu ứng chuyển màu mượt giữa hai chế độ.
- `js/script.js`: xử lý chuyển đổi giữa chế độ Tối và Sáng.
