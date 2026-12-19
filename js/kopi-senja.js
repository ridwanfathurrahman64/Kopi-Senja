// 1. Ganti dengan URL Web App Google Apps Script (berakhiran /exec)
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzRnVZfW_xFKCfyzAPVIxPk6SWl597c5o3m7M8VbN_AWI6sB9ugSa6MxoY3BoqauZKe_Q/exec";

// 1. Tampilkan Toast Notifikasi
function showToast(msg) {
  const el = document.getElementById("toast");
  const msgEl = document.getElementById("toast-msg");
  if (!el || !msgEl) return alert(msg);
  msgEl.textContent = msg;
  new bootstrap.Toast(el).show();
}

// 2. Render Ringkasan Keranjang di Form Pemesanan Online
const ringkasanEl = document.getElementById("ringkasan-keranjang");
const hiddenMenu = document.getElementById("hidden-pilihan-menu");
const hiddenJumlah = document.getElementById("hidden-jumlah-total");
const hiddenTotalHarga = document.getElementById("hidden-total-harga");

function renderRingkasanKeranjang() {
  if (!ringkasanEl) return;
  const cart = getCart();
  const items = Object.entries(cart);

  if (items.length === 0) {
    ringkasanEl.innerHTML = "Belum ada menu yang dipilih.";
    if (hiddenMenu) hiddenMenu.value = "";
    if (hiddenJumlah) hiddenJumlah.value = "";
    if (hiddenTotalHarga) hiddenTotalHarga.value = "";
    return;
  }

  let daftarTeks = [];
  let totalItem = 0;
  let totalHarga = 0;

  const rowsHtml = items
    .map(([nama, qty]) => {
      const subtotal = cariHargaMenu(nama) * qty;
      daftarTeks.push(`${nama} (${qty}x)`);
      totalItem += qty;
      totalHarga += subtotal;
      return `
      <div class="d-flex justify-content-between align-items-center text-dark mb-2 gap-2">
        <span class="me-auto">${nama}</span>
        <div class="btn-group btn-group-sm" role="group">
          <button type="button" class="btn btn-outline-secondary btn-cart-min" data-nama="${nama}">-</button>
          <span class="btn btn-light disabled text-dark border">${qty}</span>
          <button type="button" class="btn btn-outline-secondary btn-cart-plus" data-nama="${nama}">+</button>
        </div>
        <span style="min-width: 78px; text-align: right;">${formatRupiah(subtotal)}</span>
        <button type="button" class="btn btn-outline-danger btn-sm py-0 px-2 btn-cart-del" data-nama="${nama}" title="Hapus">&times;</button>
      </div>`;
    })
    .join("");

  ringkasanEl.innerHTML = `${rowsHtml}
    <hr class="my-2" />
    <div class="d-flex justify-content-between text-dark fw-bold">
      <span>Total Harga</span>
      <span>${formatRupiah(totalHarga)}</span>
    </div>`;

  if (hiddenMenu) hiddenMenu.value = daftarTeks.join(", ");
  if (hiddenJumlah) hiddenJumlah.value = totalItem;
  if (hiddenTotalHarga) hiddenTotalHarga.value = formatRupiah(totalHarga);
}

// Event tombol -, +, dan hapus (x) langsung di dalam ringkasan form
if (ringkasanEl) {
  ringkasanEl.addEventListener("click", (e) => {
    const nama = e.target.dataset.nama;
    if (!nama) return;
    const cart = getCart();

    if (e.target.classList.contains("btn-cart-plus")) {
      cart[nama] = (cart[nama] || 0) + 1;
    } else if (e.target.classList.contains("btn-cart-min")) {
      cart[nama] = (cart[nama] || 0) - 1;
      if (cart[nama] <= 0) delete cart[nama];
    } else if (e.target.classList.contains("btn-cart-del")) {
      delete cart[nama];
    }

    saveCart(cart);
    renderRingkasanKeranjang();
    window.dispatchEvent(new CustomEvent("cart-changed"));
  });
}

renderRingkasanKeranjang();

// 3. Kirim Form ke Google Sheets
document.querySelectorAll(".sheet-form").forEach((f) => {
  f.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Cek jika Pemesanan Online tapi keranjang masih kosong
    if (f.dataset.sheet === "Pemesanan Online" && (!hiddenMenu || !hiddenMenu.value)) {
      showToast("Pilih minimal 1 menu di katalog terlebih dahulu.");
      return;
    }

    const btn = f.querySelector('button[type="submit"]');
    const teksAsli = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Mengirim...";

    const data = new URLSearchParams(new FormData(f));
    data.append("sheet", f.dataset.sheet);

    try {
      await fetch(SCRIPT_URL, { method: "POST", body: data, mode: "no-cors" });
      showToast("Pesanan berhasil dikirim! Kami akan segera menghubungimu.");
      f.reset();

      if (f.dataset.sheet === "Pemesanan Online") {
        localStorage.removeItem(CART_KEY);
        renderRingkasanKeranjang();
      }
    } catch (err) {
      showToast("Gagal mengirim pesanan. Periksa koneksi internetmu.");
    } finally {
      btn.disabled = false;
      btn.textContent = teksAsli;
    }
  });
});
