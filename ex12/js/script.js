const form = document.getElementById("form-lich");
const oNgay = document.getElementById("ngay");
const oThang = document.getElementById("thang");
const oNam = document.getElementById("nam");
const toLich = document.getElementById("ket-qua");

// Tạo đối tượng Date; trả về null nếu ngày không tồn tại (ví dụ 31/2)
function taoNgay(ngay, thang, nam) {
  const date = new Date(nam, thang - 1, ngay);
  date.setFullYear(nam, thang - 1, ngay); // đúng cả với năm nhỏ hơn 100
  const hopLe = date.getDate() === ngay && date.getMonth() === thang - 1;
  return hopLe ? date : null;
}

function inLich(date) {
  const thu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" }).format(date);
  toLich.querySelector(".nam").textContent = date.getFullYear();
  toLich.querySelector(".thang").textContent = "Tháng " + (date.getMonth() + 1);
  toLich.querySelector(".ngay").textContent = date.getDate();
  toLich.querySelector(".thu").textContent = thu;
}

// Lời chào theo giờ của máy tính
function layLoiChao(gio) {
  if (gio < 12) return "Chào buổi sáng!";
  if (gio < 18) return "Chào buổi chiều!";
  return "Chào buổi tối!";
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // không tải lại trang
  const date = taoNgay(Number(oNgay.value), Number(oThang.value), Number(oNam.value));
  if (date === null) {
    alert("Ngày không tồn tại, vui lòng nhập lại.");
    return;
  }
  inLich(date);
});

// Khi mở trang: hiển thị lịch hôm nay và lời chào
const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();
inLich(homNay);
document.getElementById("loi-chao").textContent = layLoiChao(homNay.getHours());