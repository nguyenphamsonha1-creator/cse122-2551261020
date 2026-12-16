# Bài 11: Thư viện ảnh danh thắng Việt Nam

Trang web trưng bày 6 danh thắng Việt Nam bằng thẻ `<figure>` và `<figcaption>`, bố cục lưới, nền tối.

## Cấu trúc thư mục

```
ex11/
├── index.html
├── readme.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    └── 6-phong-nha.jpg
```

## Cách chạy

Mở `index.html` bằng trình duyệt (hoặc dùng Live Server trong VS Code). Không cần cài đặt gì thêm.

## Kỹ thuật sử dụng

| Nội dung | Cách làm |
|---|---|
| Ảnh kèm chú thích | `<figure>` chứa `<img>` và `<figcaption>` |
| Lưới 3 cột × 2 hàng | `display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px;` |
| Ảnh cao đều, không méo | `width: 100%; height: 170px; object-fit: cover;` |
| Xoá lề mặc định của figure | `margin: 0` |
| Xoá khe hở dưới ảnh | `display: block` |
| Căn giữa trang | `max-width: 1000px; margin: 0 auto;` |

## Màu sắc

- Nền trang: `#0f172a`
- Chữ chính: `#e2e8f0`
- Mô tả phụ: `#94a3b8`
- Nền khung ảnh: `#1e293b`

## Hiển thị trên màn hình nhỏ

Từ 760px trở xuống lưới còn 2 cột, từ 480px trở xuống còn 1 cột.
