# Bài tập Bootstrap - Bài 29: Bảng kết quả học tập

## Thông tin sinh viên
* **Họ và tên:** Nguyễn Phạm Sơn Hà
* **Mã sinh viên (MSV):** 2551261020

## Mô tả

Trang hiển thị bảng kết quả học tập của sinh viên với bảng đáp ứng (Responsive Table) và nhãn trạng thái (Badge) bằng Bootstrap.

## Minh họa

![Ảnh minh họa](images/page_illustration.jpg)

## Kỹ thuật đã dùng

- **HTML5 ngữ nghĩa**: Sử dụng `<main>`, `<article>`, `<header>`, `<section>` và `<table>` với `scope="col"`.
- **Bootstrap Table**: Bảng `.table.table-striped.table-hover.align-middle` bọc trong `.table-responsive`, phần đầu bảng dùng `data-bs-theme="dark"`.
- **Bootstrap Badge**: Hiển thị học kỳ và trạng thái đạt/thi lại bằng `.badge`, `.theme-primary`, `.theme-success`, `.theme-warning`.
- **Bootstrap Card**: Bọc bảng trong `.card.shadow-sm`.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: *Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

