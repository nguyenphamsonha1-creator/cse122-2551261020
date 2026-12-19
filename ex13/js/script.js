// Gán ảnh tương ứng với một chữ số (0-9)
function ganAnh(id, chuSo) {
  const img = document.getElementById(id);
  img.src = "images/0" + chuSo + ".gif";
  img.alt = chuSo;
}

// Tách số thành hàng chục và hàng đơn vị
function hienThiSo(tienTo, n) {
  ganAnh(tienTo + "1", Math.floor(n / 10));
  ganAnh(tienTo + "2", n % 10);
}

function loiChao(gio) {
  if (gio >= 5 && gio < 11) return "Chào buổi sáng";
  if (gio >= 11 && gio < 13) return "Chào buổi trưa";
  if (gio >= 13 && gio < 18) return "Chào buổi chiều";
  return "Chào buổi tối";
}

function capNhat() {
  const now = new Date();
  hienThiSo("h", now.getHours());
  hienThiSo("m", now.getMinutes());
  hienThiSo("s", now.getSeconds());
  document.getElementById("greeting").textContent = loiChao(now.getHours());
}

capNhat(); // hiển thị ngay, không chờ 1 giây
setInterval(capNhat, 1000);
