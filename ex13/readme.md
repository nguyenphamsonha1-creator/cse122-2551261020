# Bài 13: Đồng hồ số điện tử thời gian thực

Trang web hiển thị giờ hệ thống theo dạng `hh:mm:ss` bằng ảnh số LED 7 thanh, kèm lời chào theo buổi.

## Kết quả

### Buổi sáng
![Đồng hồ buổi sáng](images/result-morning.png)

### Buổi tối
![Đồng hồ buổi tối](images/result-evening.png)

### Màn hình điện thoại
![Đồng hồ trên điện thoại](images/result-mobile.png)

## Cách chạy
Mở tệp `index.html` bằng trình duyệt.

## Cấu trúc
```
ex13/
├── index.html
├── readme.md
├── css/style.css
├── js/script.js
└── images/        00.gif–09.gif, haicham.gif, ảnh kết quả
```

## Cách hoạt động
- `Math.floor(n / 10)` lấy chữ số hàng chục, `n % 10` lấy hàng đơn vị.
- Mỗi chữ số được ánh xạ sang ảnh `images/00.gif` … `images/09.gif`.
- `setInterval(capNhat, 1000)` cập nhật đồng hồ mỗi giây.
- `haicham.gif` là ảnh động nên dấu hai chấm tự nhấp nháy.

| Giờ | Lời chào |
|---|---|
| 05:00 – 10:59 | Chào buổi sáng |
| 11:00 – 12:59 | Chào buổi trưa |
| 13:00 – 17:59 | Chào buổi chiều |
| 18:00 – 04:59 | Chào buổi tối |
