# Bài 10: Trang biểu mẫu liên hệ khách hàng (HTML5 Form)

Trang "Liên hệ với chúng tôi", làm bằng HTML5 và CSS, không dùng JavaScript hay ảnh ngoài.

##  Thông tin sinh viên
* **Họ và tên:** Nguyễn Phạm Sơn Hà
* **Mã sinh viên (MSV):** 2551261020
  
## Cấu trúc thư mục

```
ex10/
├── index.html
├── readme.md
└── css/
    └── style.css
```

## Cách chạy

Mở tệp `index.html` bằng trình duyệt.

## Nội dung biểu mẫu

| Trường | Thẻ |
| --- | --- |
| Họ và tên | `<input type="text">` |
| Email | `<input type="email">` |
| Số điện thoại | `<input type="tel">` |
| Chủ đề | `<select>` |
| Nội dung | `<textarea rows="4">` |
| Đồng ý nhận email | `<input type="checkbox">` |
| Gửi liên hệ, Nhập lại | nút `submit` và `reset` |

## Kỹ thuật sử dụng

- Mỗi `<label for="...">` liên kết với ô nhập có `id` tương ứng.
- CSS Grid chia 2 cột bằng nhau, khoảng cách 16px.
- `box-sizing: border-box` giữ các ô nhập nằm trong khung.
- Khung form rộng tối đa 660px, bo góc 12px, có đổ bóng.
- Màn hình từ 560px trở xuống hiển thị 1 cột.

- Màu quản lý bằng biến CSS trong `:root`, có chế độ tối.

## Lưu ý

- Họ tên, email và nội dung là trường bắt buộc.
- Các ô được điền sẵn dữ liệu mẫu; nút "Nhập lại" đưa về dữ liệu này.
- Form chưa có máy chủ xử lý (`action="#"`), nên dữ liệu không được gửi đi đâu.
