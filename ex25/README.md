# Thiết kế giao diện trang web Du lịch: CSE.TLU Travel

## 👨‍🎓 Thông tin sinh viên

* **Họ và tên:** Nguyễn Phạm Sơn Hà
* **Mã sinh viên (MSV):** 2551261020

## 📝 Giới thiệu dự án

Dự án thực hành xây dựng giao diện trang web giới thiệu du lịch **CSE.TLU Travel** (Khám phá Việt Nam) kết hợp giữa HTML5, CSS tùy chỉnh và thư viện **Bootstrap 5.3.3** để tạo bố cục hiện đại, chuẩn responsive.

### 🎯 Mục tiêu thực hiện

* Sử dụng thành phần **Bootstrap Navbar** có hỗ trợ thu gọn menu (`navbar-toggler`) trên các thiết bị di động.
* Ứng dụng hệ thống lưới **Grid 12 cột** (`row`, `col-md-4`) kết hợp với thành phần **Card** để trình bày danh sách các địa điểm du lịch nổi bật (Vịnh Hạ Long, Thác Bản Giốc, Đỉnh Fansipan).
* Áp dụng các lớp tiện ích Flexbox (`d-flex flex-column min-vh-100`, `flex-grow-1`) giúp giữ phần chân trang (`footer`) luôn nằm ở cuối màn hình.
* Kết hợp sử dụng thư viện Bootstrap qua CDN cùng tệp định dạng CSS riêng (`css/style.css`).

## 📂 Cấu trúc thư mục

Dựa trên mã nguồn `index_2.html`, cấu trúc thư mục của dự án được tổ chức như sau:

```
CSE-TLU-Travel/
├── index.html                # Tệp mã nguồn HTML chính của trang web du lịch
├── css/
│   └── style.css               # Tệp định dạng giao diện bổ sung (CSS)
├── images/
│   ├── 1-vinh-ha-long.jpg      # Hình ảnh Vịnh Hạ Long
│   ├── 3-thac-ban-gioc.jpg     # Hình ảnh Thác Bản Giốc
│   └── 4-fansipan.jpg          # Hình ảnh Đỉnh Fansipan
└── README.md                 # Tệp tài liệu hướng dẫn và thông tin dự án
```

## 🚀 Cách mở tệp `index.html`

> **Lưu ý:** Vì trang web sử dụng thư viện Bootstrap 5 thông qua liên kết CDN, máy tính cần có kết nối Internet để hiển thị đúng giao diện và hiệu ứng menu.

Bạn có thể xem kết quả giao diện trang web bằng một trong các cách sau:

1. **Mở trực tiếp bằng trình duyệt:**
   * Truy cập vào thư mục chứa dự án trên máy tính.
   * Nhấp đúp chuột vào tệp `index.html` (hoặc chuột phải chọn **Open with** -> chọn trình duyệt như Google Chrome, Microsoft Edge, Cốc Cốc...).

2. **Mở thông qua Visual Studio Code (Khuyên dùng):**
   * Mở thư mục dự án bằng phần mềm **VS Code**.
   * Cài đặt tiện ích mở rộng (Extension) **Live Server**.
   * Mở tệp `index.html`, nhấn chuột phải vào vùng soạn thảo và chọn **Open with Live Server** (hoặc nhấn nút **Go Live** ở góc dưới bên phải màn hình).