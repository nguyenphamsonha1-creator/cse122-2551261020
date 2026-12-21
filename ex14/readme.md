# Bài 14: 6 kỳ quan thiên nhiên Việt Nam

Trang chuyên đề giới thiệu 6 kỳ quan bằng lưới thẻ, dựng từ mảng đối tượng JavaScript.
## 👨‍🎓 Thông tin sinh viên
* **Họ và tên:** Nguyễn Phạm Sơn Hà
* **Mã sinh viên (MSV):** 2551261020

## Kết quả

### Máy tính
![Giao diện trên máy tính](images/result-desktop.png)

### Điện thoại
![Giao diện trên điện thoại](images/result-mobile.png)

## Cách chạy
Mở tệp `index.html` bằng trình duyệt.

## Cấu trúc
```
ex14/
├── index.html
├── readme.md
├── css/style.css
├── js/script.js
└── images/        6 ảnh kỳ quan, ảnh kết quả
```

## Cách hoạt động
- Mảng `kyQuan` lưu tên, ảnh và mô tả.
- `map()` tạo một `<article class="the">` cho mỗi phần tử, đánh số từ 1 đến 6.
- CSS Grid chia 3 cột (`repeat(3, 1fr)`), thu về 2 hoặc 1 cột trên màn hình nhỏ.
- Ảnh cao 150px, `object-fit: cover`, viền đáy `3px solid #2E7D32`.

Ảnh kỳ quan được cắt từ hình giao diện mục tiêu trong đề bài.
