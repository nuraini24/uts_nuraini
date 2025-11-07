const articles = [
  {
    title: "Macaron: Si Manis Kecil Yang Bikin Hati Meleleh 💕🍬",
    content: "Siapa sih yang bisa nolak pesona macaron? 😍 Kue mungil asal perancis ini bukan cuma cantik dipandang, tapi juga punya rasa yang lembut, manis, dan elegan banget di lidah. setiap gigitan kayak bawa kita ke suasana café paris yang hangat dan romantis 🥰☕Macaron terbuat dari campuran putih telur, gula halus, dan tepung almond yang bikin teksturnya lembut tapi renyah di luar 💖. Warnanya yang beragam — dari pastel lembut sampai warna-warna cerah — bikin siapa pun langsung jatuh cinta begitu lihat 😚✨ Nggak cuma soal tampilan, isian macaron juga variatif banget! Ada rasa vanilla klasik, cokelat rich, lemon segar, sampai matcha yang earthy 🍫🍋🍵. Bahkan sekarang banyak bakery kreatif yang bikin macaron dengan bentuk lucu kayak karakter kartun atau hewan 🐰🐻, makin bikin gemas deh!buat kamu yang suka suasana manis dan aesthetic, macaron bisa jadi camilan favorit sekaligus mood booster 💞. Apalagi kalau disantap bareng teh hangat sambil nonton drama favorit — duh, kombo paling lembut buat hati 💗🍵📺 Jadi, next time kamu pengen nyemil sesuatu yang nggak cuma enak tapi juga lucu dan elegan, coba deh macaron. Kecil-kecil, tapi bikin bahagia besar",
    image: "images/macaron.jpg"
  },
  {
    title: "Croissant: Si roti berlapis yang selalu bikin pagi jadi spesial 🥐☀",
    content: "Croissant bukan sekadar roti, tapi simbol kehangatan pagi yang penuh cinta. Dengan teksturnya yang berlapis dan aroma mentega yang menggoda, croissant selalu berhasil menciptakan momen istimewa di setiap gigitan. Bentuknya yang menyerupai bulan sabit bukan tanpa makna—konon, desain ini terinspirasi dari simbol pada bendera Ottoman, sebagai bentuk perayaan kemenangan pasukan Eropa di masa lalu. Keistimewaan croissant terletak pada teknik pembuatannya. Proses laminating dough, yaitu melipat adonan bersama lapisan mentega berulang kali, menghasilkan tekstur yang ringan, flaky, dan renyah saat dipanggang. Inilah rahasia kenapa croissant terasa begitu elegan dan memanjakan lidah. ☕ Tak hanya hadir dalam versi original, croissant kini menjelma menjadi roti seribu rasa. Isian cokelat, keju, almond, hingga matcha menjadi favorit banyak orang. Bahkan, beberapa bakery modern menyajikan croissant dengan isian savory seperti ham dan telur, menjadikannya pilihan brunch yang lezat dan mengenyangkan. 🍫 Waktu terbaik menikmati croissant adalah saat masih hangat, baru keluar dari oven. Aroma mentega yang harum dan lapisan garing yang renyah berpadu sempurna dengan secangkir kopi hitam atau cappuccino. Momen sederhana ini bisa jadi awal hari yang indah dan penuh semangat.",
    image: "images/croissant.jpg"
  },
  {
    title: "Bakery Shop: Surga Kecil Bagi Para Pecinta Aroma Manis 🍞🍰✨",
    content: "Di tengah hiruk-pikuk kota, sebuah bakery shop bisa menjadi oasis kecil yang menenangkan hati. Begitu pintu dibuka, aroma mentega, vanila, dan gula panggang langsung menyambut dengan hangat—seolah mengajak setiap pengunjung untuk melupakan sejenak rutinitas dan menikmati momen manis yang sederhana. Bakery bukan hanya tempat menjual kue. Ia adalah ruang penuh cinta, kreativitas, dan kenangan. Setiap roti dan pastry yang tersusun rapi di etalase menyimpan cerita: tentang resep turun-temurun, eksperimen rasa baru, dan dedikasi para pembuatnya. Dari croissant yang flaky hingga bolu kukus warna-warni, setiap produk punya daya tariknya sendiri.Bagi para pecinta aroma manis, bakery shop adalah surga kecil yang tak pernah gagal memanjakan indera. Di sana, pagi hari terasa lebih cerah dengan sepotong roti hangat dan secangkir kopi. Siang hari jadi lebih menyenangkan dengan cake lembut berlapis krim. Bahkan sore yang lelah bisa berubah jadi momen penuh senyum berkat satu gigitan tartlet almond yang renyah. Lebih dari sekadar rasa, bakery shop juga menghadirkan pengalaman. Pelayanan yang ramah, interior yang cozy, dan kemasan yang estetik membuat setiap kunjungan terasa istimewa. Tak heran jika banyak orang menjadikan bakery sebagai tempat favorit untuk membeli hadiah, merayakan ulang tahun, atau sekadar menikmati waktu sendiri. Bakery adalah tempat di mana manisnya hidup terasa nyata. Di sana, setiap aroma adalah undangan, setiap gigitan adalah pelukan, dan setiap kunjungan adalah kenangan yang ingin diulang kembali.💕🥐",
    image: "images/bg.png"
  }
];

const articleImg = document.getElementById("articleImg");
const articleTitle = document.getElementById("articleTitle");
const articleContent = document.getElementById("articleContent");
const container = document.querySelector(".article-container");

const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
const outBtn = document.getElementById("outBtn");

let currentIndex = 0;

// Menampilkan artikel dengan animasi fade
function showArticle(index) {
  container.classList.remove("show");
  setTimeout(() => {
    const article = articles[index];
    articleImg.src = article.image;
    articleTitle.textContent = article.title;
    articleContent.textContent = article.content;
    container.classList.add("show");
  }, 300);
}

nextBtn.onclick = () => {
  currentIndex = (currentIndex + 1) % articles.length;
  showArticle(currentIndex);
};

backBtn.onclick = () => {
  currentIndex = (currentIndex - 1 + articles.length) % articles.length;
  showArticle(currentIndex);
};

outBtn.onclick = () => {
  alert("Terima kasih! Anda akan keluar dari galeri artikel.");
  window.location.href = "index.html";
};

showArticle(currentIndex);