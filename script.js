const searchIcon = document.querySelector(".search-icon");
const searchForm = document.querySelector(".search-form");
const cartIcon = document.querySelector(".cart-icon");
const cartContainer = document.querySelector(".cart-items-container");

// saat klik search icon
searchIcon.addEventListener("click", () => {
  searchForm.classList.toggle("active"); // munculkan search
  cartContainer.classList.remove("active"); // sembunyikan cart
});

// saat klik cart icon
cartIcon.addEventListener("click", () => {
  cartContainer.classList.toggle("active"); // munculkan cart
  searchForm.classList.remove("active"); // sembunyikan search
});

// saat discroll biar dua-duanya otomatis nutup
window.addEventListener("scroll", () => {
  searchForm.classList.remove("active");
  cartContainer.classList.remove("active");
});

function tampilkanTanggal(){
    const tgl=new Date();
    document.getElementById("tanggal").innerHTML="📅" + tgl.toLocaleString("id-ID");
}
    setInterval(tampilkanTanggal, 1000);

// sidebar toggle
const menuBtn = document.getElementById('menu-btn');
const sidebar = document.getElementById('sidebar');
const closeBtn = document.querySelector('.close-btn');

menuBtn.addEventListener('click', () => {
  sidebar.classList.toggle('active');
});

closeBtn.addEventListener('click', () => {
  sidebar.classList.remove('active');
});

// tutup sidebar saat klik di luar area sidebar
document.addEventListener('click', (e) => {
  if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
    sidebar.classList.remove('active');
  }
});