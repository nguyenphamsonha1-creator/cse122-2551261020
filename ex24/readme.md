# Bài tập HTML và CSS - Bài 24: Bảng giá khoá học

## Thông tin sinh viên
* **Họ và tên:** Nguyễn Phạm Sơn Hà
* **Mã sinh viên (MSV):** 2551261020

## Mô tả

Trang hiển thị bảng giá các khoá học với bố cục thẻ so sánh rõ ràng bằng HTML và CSS.

## Minh họa

![Ảnh minh họa](images/page_illustration.jpg)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<main>`, `<header>`, `<section>`, `<article>` để tổ chức các gói khoá học.
- **CSS Grid (`repeat(3, 1fr)`)**: Bố cục 3 cột bằng nhau cho các thẻ bảng giá (`.plans`).
- **Flexbox (`flex-direction: column`)**: Căn chỉnh nội dung bên trong từng thẻ (`.plan`) thẳng hàng và đẩy nút hành động đồng đều.
- **CSS Variables (`:root`)**: Quản lý bảng màu, đổ bóng (`--shadow-card`, `--shadow-hot`) và làm nổi bật gói phổ biến (`.plan.hot`).
- **Hiệu ứng Hover**: Nâng thẻ (`transform: translateY(-6px)`) và tăng đổ bóng mượt mà bằng `transition`.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: *Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex24
  npx live-server
  ```
  *(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt).*
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem bảng giá.

## Tệp chính

- `index.html`: cấu trúc bảng giá khoá học.
- `css/style.css`: định dạng giao diện và bố cục các gói khoá học.
