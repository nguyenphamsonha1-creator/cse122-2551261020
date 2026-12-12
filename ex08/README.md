# Bài 08: Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu?"

## 👨‍🎓 Thông tin sinh viên
* **Họ và tên:** Nguyễn Phạm Sơn Hà
* **Mã sinh viên (MSV):** 2551261020

## 📝 Giới thiệu bài tập
Bài thực hành số 08 tập trung vào việc xây dựng trang cổng thông tin bao gồm tiêu đề chính, thanh chuyên mục ở bên trái và các bài viết được nhóm theo chủ đề: tình yêu và gia đình, sức khỏe, ẩm thực và âm nhạc.

### 🎯 Mục tiêu thực hiện
Bố cục Sidebar Menu + Nội dung chính (210px 1fr),
liên kết neo nội bộ (href="#tinh-yeu", href="#top"), cuộn mượt scroll-
behavior: smooth và lưới bài viết kèm ảnh thu nhỏ.
Giao diện sử dụng CSS Grid cho bố cục hai cột, có hiệu ứng cuộn mượt và chuyển sang bố cục một cột trên thiết bị màn hình nhỏ.

## 📂 Cấu trúc thư mục
Dựa trên mã nguồn hiện tại, cấu trúc thư mục của dự án được tổ chức như sau:

```text
Bai08/
├── index.html              # Tệp mã nguồn HTML chính của trang khuyến mãi
├── css/
│   └── style.css           # Tệp định dạng giao diện (CSS) cho trang web
├── images/
│   └── images/traucau.jpg
│   └── comtrua.jpg
|   └── Suc_khoe_03.jpg
|   └── nosmoke.jpg
|   └── Am_thuc.jpg
|   └── nhac_thieu_nhi.jpg
|   └── Nhac_dan_ca.jpg
└── README.md               # Tệp tài liệu hướng dẫn và thông tin dự án
```

## 🚀 Cách mở tệp `index.html`
Bạn có thể xem kết quả giao diện trang web bằng một trong các cách sau:

1. **Mở trực tiếp bằng trình duyệt:**
   * Truy cập vào thư mục chứa dự án trên máy tính.
   * Nhấp đúp chuột vào tệp `index.html` (hoặc chuột phải chọn **Open with** -> chọn trình duyệt như Google Chrome, Microsoft Edge, Cốc Cốc...).
2. **Mở thông qua Visual Studio Code (Khuyên dùng):**
   * Mở thư mục dự án bằng phần mềm **VS Code**.
   * Cài đặt tiện ích mở rộng (Extension) **Live Server**.
   * Mở tệp `index.html`, nhấn chuột phải vào vùng soạn thảo và chọn **Open with Live Server** (hoặc nhấn nút **Go Live** ở góc dưới bên phải màn hình).
