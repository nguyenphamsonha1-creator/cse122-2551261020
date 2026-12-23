# Bài tập HTML và CSS - Bài 21: Hệ thống bài tập Lập trình Web

## Thông tin sinh viên
* **Họ và tên:** Nguyễn Phạm Sơn Hà
* **Mã sinh viên (MSV):** 2551261020

## Mô tả

Trang giao diện hệ thống bài tập Lập trình Web với banner, logo, các banner quảng cáo và bố cục nội dung.

## Minh họa

![Ảnh minh họa](images/page_illustration.jpg)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>` để phân chia bố cục rõ ràng.
- **CSS Grid (`grid-template-areas`)**: Chia bố cục tổng thể gồm `banner`, `menu`, `main` và `qc`.
- **Flexbox**: Căn chỉnh logo và tiêu đề trong phần `.banner`.
- **CSS Variables (`:root`)**: Quản lý tập trung màu sắc, kích thước sidebar/ads, khoảng cách và bo góc.
- **Hiệu ứng & nền**: Dùng `linear-gradient` cho menu và kết hợp ảnh nền banner (`center / cover no-repeat`).

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: *Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex21
  npx live-server
  ```
  *(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt).*
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem trang.

## Tệp chính

- `index.html`: cấu trúc trang hệ thống bài tập Lập trình Web.
- `css/style.css`: định dạng giao diện và bố cục trang.
- `images/`: chứa logo (`LogoTT.gif`), nền banner (`Nen_banner.jpg`) và ảnh quảng cáo (`Qcao01.gif`, `Qcao02.gif`).

## Nguồn ảnh

- `images/LogoTT.gif`: [Flaticon Animated Icons](https://cdn-icons-gif.flaticon.com/14447/14447657.gif)
- `images/Nen_banner.jpg`: [iStock](https://media.istockphoto.com/id/1395283934/vector/seamless-background-pattern-from-geometric-shapes-the-pattern-is-evenly-filled-with-black.jpg)
- `images/Qcao01.gif`: [Kraft GIF](https://vptaylo.wordpress.com/wp-content/uploads/2014/11/kraft-gif.gif)
- `images/Qcao02.gif`: [Neiman Marcus GIF](https://mailbakery.s3.amazonaws.com/wp-content/uploads/2015/06/26160320/neiman_marcus.gif)
