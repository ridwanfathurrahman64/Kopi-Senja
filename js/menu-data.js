const menu = [
  // === KOPI ===
  ["Kopi Susu Senja", "Rp22.000", "assets/img-kopi-senja/kopi-susu-senja.jpg", "Kopi"],
  ["Kopi Susu Gula Aren", "Rp23.000", "assets/img-kopi-senja/kopi-susu-gula-aren.jpg", "Kopi"],
  ["Americano", "Rp18.000", "assets/img-kopi-senja/americano.jpg", "Kopi"],
  ["Caffe Latte", "Rp24.000", "assets/img-kopi-senja/caffe-latte.jpg", "Kopi"],
  ["Cappuccino", "Rp23.000", "assets/img-kopi-senja/cappuccino.jpg", "Kopi"],
  ["Caramel Macchiato", "Rp26.000", "assets/img-kopi-senja/caramel-macchiato.jpg", "Kopi"],
  ["Caffe Mocha", "Rp25.000", "assets/img-kopi-senja/caffe-mocha.jpg", "Kopi"],
  ["Es Kopi Pandan", "Rp24.000", "assets/img-kopi-senja/es-kopi-pandan.jpg", "Kopi"],
  ["Affogato", "Rp26.000", "assets/img-kopi-senja/affogato.jpg", "Kopi"],
  ["Espresso", "Rp15.000", "assets/img-kopi-senja/espresso.jpg", "Kopi"],
  ["Double Espresso", "Rp18.000", "assets/img-kopi-senja/double-espresso.jpg", "Kopi"],
  ["Piccolo Latte", "Rp22.000", "assets/img-kopi-senja/piccolo-latte.jpg", "Kopi"],
  ["Flat White", "Rp23.000", "assets/img-kopi-senja/flat-white.jpg", "Kopi"],
  ["Hazelnut Latte", "Rp26.000", "assets/img-kopi-senja/hazelnut-latte.jpg", "Kopi"],
  ["Vanilla Latte", "Rp25.000", "assets/img-kopi-senja/vanilla-latte.jpg", "Kopi"],
  ["Salted Caramel Latte", "Rp27.000", "assets/img-kopi-senja/salted-caramel-latte.jpg", "Kopi"],
  ["Butterscotch Coffee", "Rp27.000", "assets/img-kopi-senja/butterscotch-coffee.jpg", "Kopi"],

  // === MANUAL BREW ===
  ["Cold Brew Senja", "Rp24.000", "assets/img-kopi-senja/cold-brew-senja.jpg", "Manual Brew"],
  ["V60 Single Origin", "Rp25.000", "assets/img-kopi-senja/V60-single-origin.jpg", "Manual Brew"],
  ["Japanese Iced Coffee", "Rp26.000", "assets/img-kopi-senja/japanese-iced-coffee.jpg", "Manual Brew"],

  // === NON-KOPI ===
  ["Matcha Latte", "Rp25.000", "assets/img-kopi-senja/matcha-latte.jpg", "Non-Kopi"],
  ["Dark Chocolate", "Rp24.000", "assets/img-kopi-senja/dark-chocolate.png", "Non-Kopi"],
  ["Red Velvet Latte", "Rp24.000", "assets/img-kopi-senja/red-velvet-latte.jpg", "Non-Kopi"],
  ["Taro Latte", "Rp24.000", "assets/img-kopi-senja/taro-latte.jpg", "Non-Kopi"],
  ["Hojicha Latte", "Rp25.000", "assets/img-kopi-senja/hojicha-latte.jpg", "Non-Kopi"],
  ["Mango Smoothies", "Rp26.000", "assets/img-kopi-senja/mango-smoothies.jpg", "Non-Kopi"],
  ["Virgin Mojito", "Rp22.000", "assets/img-kopi-senja/virgin-mojito.png", "Non-Kopi"],

  // === TEH ===
  ["Es Teh Lemon", "Rp15.000", "assets/img-kopi-senja/es-teh-lemon.jpg", "Teh"],
  ["Lychee Tea", "Rp18.000", "assets/img-kopi-senja/lychee-tea.jpg", "Teh"],
  ["Peach Tea", "Rp18.000", "assets/img-kopi-senja/peach-tea.jpg", "Teh"],
  ["Strawberry Tea", "Rp18.000", "assets/img-kopi-senja/strawberry-tea.jpg", "Teh"],

  // === CAMILAN & PASTRY ===
  ["Butter Croissant", "Rp20.000", "assets/img-kopi-senja/butter-croisant.jpg", "Camilan & Pastry"],
  ["Cinnamon Roll", "Rp22.000", "assets/img-kopi-senja/cinnamon-roll.jpg", "Camilan & Pastry"],
  ["Kentang Goreng", "Rp18.000", "assets/img-kopi-senja/kentang-goreng.jpeg", "Camilan & Pastry"],
  ["Onion Rings", "Rp18.000", "assets/img-kopi-senja/onion-rings.jpg", "Camilan & Pastry"],
  ["Tahu Lada Garam", "Rp18.000", "assets/img-kopi-senja/tahu-lada-garam.jpg", "Camilan & Pastry"],
  ["Cireng Bumbu Rujak", "Rp16.000", "assets/img-kopi-senja/cireng-bumbu-rujak.jpg", "Camilan & Pastry"],
  ["Singkong Goreng Keju", "Rp17.000", "assets/img-kopi-senja/singkong-goreng-keju.jpg", "Camilan & Pastry"],
  ["Pisang Goreng Gula Aren", "Rp18.000", "assets/img-kopi-senja/pisang-goreng-gula-aren.jpeg", "Camilan & Pastry"],
  ["Mix Platter", "Rp32.000", "assets/img-kopi-senja/mix-platter.jpg", "Camilan & Pastry"],
  ["Chicken Wings BBQ", "Rp28.000", "assets/img-kopi-senja/chicken-wings-bbq.jpeg", "Camilan & Pastry"],
  ["Dimsum Ayam", "Rp22.000", "assets/img-kopi-senja/dimsum-ayam.jpg", "Camilan & Pastry"],
  ["Sosis Bakar", "Rp20.000", "assets/img-kopi-senja/sosis-bakar.jpg", "Camilan & Pastry"],
  ["Nachos Cheese", "Rp26.000", "assets/img-kopi-senja/nachos-cheese.jpg", "Camilan & Pastry"],
  ["Roti Bakar Cokelat Keju", "Rp20.000", "assets/img-kopi-senja/roti-bakar-cokelat-keju.jpg", "Camilan & Pastry"],
  ["Cheese Ball", "Rp22.000", "assets/img-kopi-senja/cheese-ball.jpg", "Camilan & Pastry"],

  // === MAIN COURSE ===
  ["Nasi Goreng Kopi Senja", "Rp30.000", "assets/img-kopi-senja/nasi-goreng-kopi-senja.jpeg", "Main Course"],
  ["Nasi Goreng Kampung", "Rp28.000", "assets/img-kopi-senja/nasi-goreng-kampung.jpg", "Main Course"],
  ["Rice Bowl Chicken Teriyaki", "Rp32.000", "assets/img-kopi-senja/rice-bowl-chicken-teriyaki.jpg", "Main Course"],
  ["Rice Bowl Chicken Sambal Matah", "Rp32.000", "assets/img-kopi-senja/rice-bowl-chicken-sambel-matah.jpg", "Main Course"],
  ["Rice Bowl Beef Blackpepper", "Rp38.000", "assets/img-kopi-senja/rice-bowl-beef-blackpepper.png", "Main Course"],
  ["Chicken Katsu Curry", "Rp35.000", "assets/img-kopi-senja/chicken-curry-katsu.png", "Main Course"],
  ["Spaghetti Carbonara", "Rp35.000", "assets/img-kopi-senja/spaghetti-carbonara.jpg", "Main Course"],
  ["Spaghetti Aglio Olio", "Rp32.000", "assets/img-kopi-senja/spaghetti-aglio-olio.jpg", "Main Course"],
  ["Spaghetti Bolognese", "Rp34.000", "assets/img-kopi-senja/spaghetti-bolognese.jpg", "Main Course"],
  ["Fettuccine Alfredo", "Rp36.000", "assets/img-kopi-senja/fettuccine-alfredo.jpg", "Main Course"],
  ["Mie Tek-Tek Spesial", "Rp26.000", "assets/img-kopi-senja/mie-tek-tek-spesial.jpg", "Main Course"],
  ["Dory Sambal Dabu-Dabu", "Rp34.000", "assets/img-kopi-senja/dori-sambel-dabu-dabu.jpg", "Main Course"],
  ["Fish and Chips", "Rp38.000", "assets/img-kopi-senja/fish-and-chips.jpg", "Main Course"],

  // === DESSERT ===
  ["Tiramisu Cake", "Rp28.000", "assets/img-kopi-senja/tiramisu-cake.jpg", "Dessert"],
  ["Burnt Cheesecake", "Rp30.000", "assets/img-kopi-senja/burnt-cheesecake.jpg", "Dessert"],
  ["Choco Lava Cake", "Rp28.000", "assets/img-kopi-senja/choco-lava-cake.jpg", "Dessert"],
  ["Waffle Ice Cream", "Rp26.000", "assets/img-kopi-senja/waffle-ice-cream.jpg", "Dessert"],
  ["Pancake Maple Syrup", "Rp25.000", "assets/img-kopi-senja/pancake-maple-syrup.jpg", "Dessert"],
  ["Churros Cokelat", "Rp22.000", "assets/img-kopi-senja/churros-cokelat.jpg", "Dessert"],
  ["Fudgy Brownies", "Rp24.000", "assets/img-kopi-senja/fudgy-brownies.jpg", "Dessert"],
  ["Panna Cotta Strawberry", "Rp26.000", "assets/img-kopi-senja/panna-cotta-strawberry.jpg", "Dessert"],
  ["Creme Brulee", "Rp28.000", "assets/img-kopi-senja/creme-brulee.jpg", "Dessert"],
  ["Banana Split", "Rp25.000", "assets/img-kopi-senja/banana-split.jpg", "Dessert"],
];

// === HELPER KERANJANG (localStorage) ===
const CART_KEY = "kopi_senja_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// === HELPER HARGA ===
function getHargaAngka(hargaStr) {
  return parseInt(String(hargaStr).replace(/[^0-9]/g, ""), 10) || 0;
}

function formatRupiah(angka) {
  return "Rp" + angka.toLocaleString("id-ID");
}

function cariHargaMenu(namaMenu) {
  const item = menu.find(([nama]) => nama === namaMenu);
  return item ? getHargaAngka(item[1]) : 0;
}
