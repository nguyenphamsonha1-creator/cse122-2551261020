# Bài 12: In lịch tờ theo Ngày – Tháng – Năm

Trang web hiển thị một tờ lịch bloc. Nhập ngày, tháng, năm rồi bấm **In lịch** để xem thứ trong tuần.

## Cấu trúc thư mục

```
ex12/
├── index.html
├── readme.md
├── css/style.css
├── js/script.js
└── images/background.gif
```

## Cách chạy

Mở `index.html` bằng trình duyệt hoặc dùng Live Server trong VS Code.

## Chức năng

- Khi mở trang, tờ lịch hiển thị ngày hôm nay.
- Bấm **In lịch** để cập nhật tờ lịch mà không tải lại trang.
- Lời chào theo giờ máy tính: trước 12h là buổi sáng, 12h đến trước 18h là buổi chiều, từ 18h là buổi tối.
- Ngày không tồn tại (ví dụ 31/2) sẽ có thông báo lỗi.

## Kỹ thuật sử dụng

- `new Date(year, monthIndex, day)`: tháng bắt đầu từ 0 nên phải trừ 1.
- `Intl.DateTimeFormat("vi-VN", { weekday: "long" })`: lấy tên thứ bằng tiếng Việt.
- Sự kiện `submit` và `event.preventDefault()`.
- `display: flex` để xếp các ô trong biểu mẫu.