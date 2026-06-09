// login page scripts
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Mencegah halaman reload otomatis

  validateForm();
});

function validateForm() {
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;

  // Validasi username dan password
  if (username === "zizi" && password === "zizi") {
    Swal.fire({
      icon: "success",
      title: "Login berhasil! 🎉",
      text: "Selamat datang Aziiii 🥰",
      showConfirmButton: false,
      timer: 1500,
      background: "#fff0f5",
      color: "#5d5179"
    }).then(function () {
      window.location.href = "birthday.html"; // Pindah ke halaman animasi ultah
    });
  } else {
    Swal.fire({
      icon: "error",
      title: "Login gagal! ❌",
      text: "Coba cek lagi username sama passwordnya ya Zizi :) 🤫",
      confirmButtonText: "Coba lagi",
      confirmButtonColor: "#ff7675",
      background: "#fff0f5",
      color: "#5d5179"
    });
  }
}