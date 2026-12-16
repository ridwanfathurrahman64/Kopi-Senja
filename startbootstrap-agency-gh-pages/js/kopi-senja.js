// 1. Ganti dengan URL Web App Google Apps Script (berakhiran /exec)
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzRnVZfW_xFKCfyzAPVIxPk6SWl597c5o3m7M8VbN_AWI6sB9ugSa6MxoY3BoqauZKe_Q/exec";

// 2. Data menu (isi nama file foto di dalam folder assets/img/)
const menu = [
  // Kopi Susu & Espresso Based
  ["Kopi Susu Senja", "Rp22.000", "assets/img-kopi-senja/kopi-susu-senja.jpg"],
  ["Kopi Susu Gula Aren", "Rp23.000", "assets/img-kopi-senja/kopi-susu-gula-aren.jpg"],
  ["Americano", "Rp18.000", "assets/img-kopi-senja/americano.jpg"],
  ["Caffe Latte", "Rp24.000", "assets/img-kopi-senja/caffe-latte.jpg"],
  ["Cappuccino", "Rp23.000", "assets/img-kopi-senja/cappuccino.jpg"],
  ["Caramel Macchiato", "Rp26.000", "assets/img-kopi-senja/caramel-macchiato.jpg"],
  ["Caffe Mocha", "Rp25.000", "assets/img-kopi-senja/caffe-mocha.jpg"],
  ["Es Kopi Pandan", "Rp24.000", "assets/img-kopi-senja/es-kopi-pandan.jpg"],
  ["Cold Brew Senja", "Rp24.000", "assets/img-kopi-senja/cold-brew-senja.jpg"],
  ["Affogato", "Rp26.000", "assets/img-kopi-senja/affogato.jpg"],

  // Manual Brew
  ["V60 Single Origin", "Rp25.000", "assets/img-kopi-senja/V60-single-origin.jpg"],
  ["Japanese Iced Coffee", "Rp26.000", "assets/img-kopi-senja/japanese-iced-coffee.jpg"],

  // Non-Kopi & Teh
  ["Matcha Latte", "Rp25.000", "assets/img-kopi-senja/matcha-latte.jpg"],
  ["Dark Chocolate", "Rp24.000", "assets/img-kopi-senja/dark-chocolate.png"],
  ["Red Velvet Latte", "Rp24.000", "assets/img-kopi-senja/red-velvet-latte.jpg"],
  ["Es Teh Lemon", "Rp15.000", "assets/img-kopi-senja/es-teh-lemon.jpg"],
  ["Lychee Tea", "Rp18.000", "assets/img-kopi-senja/lychee-tea.jpg"],

  // Camilan / Pastry
  ["Butter Croissant", "Rp20.000", "assets/img-kopi-senja/butter-croisant.jpg"],
  ["Cinnamon Roll", "Rp22.000", "assets/img-kopi-senja/cinnamon-roll.jpg"],
  ["Kentang Goreng", "Rp18.000", "assets/img-kopi-senja/kentang-goreng.jpeg"],
];

const menuSelect = document.getElementById("o-menu");
if (menuSelect) {
  menuSelect.insertAdjacentHTML("beforeend", menu.map(([name]) => `<option value="${name}">${name}</option>`).join(""));
}

const menuGrid = document.getElementById("menu-grid");
if (menuGrid) {
  menuGrid.innerHTML = menu
    .map(
      ([n, h, img]) => `
        <div class="col-sm-6 col-lg-3"><div class="card menu-card h-100">
            <img src="${img}" class="card-img-top" alt="${n}" loading="lazy"
                 onerror="this.style.display='none'" />
            <div class="card-body d-flex justify-content-between align-items-center">
                <h5 class="card-title mb-0">${n}</h5><span class="harga">${h}</span>
            </div></div></div>`,
    )
    .join("");
}

// 3. Kirim formulir ke Google Sheets
const toastEl = document.getElementById("toast");
const toast = toastEl ? new bootstrap.Toast(toastEl) : null;
const say = (m) => {
  if (!toast) return;
  document.getElementById("toast-msg").textContent = m;
  toast.show();
};

document.querySelectorAll(".sheet-form").forEach((f) =>
  f.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (SCRIPT_URL.startsWith("GANTI")) return say("URL Apps Script belum diisi.");
    const btn = f.querySelector("button[type=submit]");
    btn.disabled = true;
    const data = new URLSearchParams(new FormData(f));
    data.append("sheet", f.dataset.sheet);
    try {
      await fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", body: data });
      say("Pesanan terkirim. Kami hubungi lewat WhatsApp.");
      f.reset();
    } catch (err) {
      say("Gagal mengirim. Coba lagi.");
    }
    btn.disabled = false;
  }),
);
