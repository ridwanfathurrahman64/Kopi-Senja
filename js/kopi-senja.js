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
      <div class="cart-summary-row mb-2">
        <span class="fw-semibold">${nama}</span>
        <div class="btn-group btn-group-sm" role="group">
          <button type="button" class="btn btn-outline-secondary qty-btn btn-cart-min" data-nama="${nama}" aria-label="Kurangi ${nama}">-</button>
          <span class="qty-value">${qty}</span>
          <button type="button" class="btn btn-outline-secondary qty-btn btn-cart-plus" data-nama="${nama}" aria-label="Tambah ${nama}">+</button>
        </div>
        <span class="subtotal fw-bold" style="text-align: right;">${formatRupiah(subtotal)}</span>
        <button type="button" class="btn btn-outline-danger btn-sm py-0 px-2 cart-delete btn-cart-del" data-nama="${nama}" title="Hapus" aria-label="Hapus ${nama}">&times;</button>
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
        window.dispatchEvent(new CustomEvent("cart-changed"));
      }
    } catch (err) {
      showToast("Gagal mengirim pesanan. Periksa koneksi internetmu.");
    } finally {
      btn.disabled = false;
      btn.textContent = teksAsli;
    }
  });
});

// 4. Efek interaktif navbar dan reveal section
const navbar = document.querySelector(".navbar");

function updateNavbar() {
  if (navbar) {
    navbar.classList.toggle("navbar-scrolled", window.scrollY > 24);
  }
}

updateNavbar();
window.addEventListener("scroll", updateNavbar, { passive: true });

const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
const sections = document.querySelectorAll("section[id], header[id]");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${visible.target.id}`,
        );
      });
    },
    { rootMargin: "-25% 0px -55%", threshold: [0.05, 0.25, 0.5] },
  );

  sections.forEach((section) => navObserver.observe(section));
}

const masthead = document.querySelector(".masthead");

if (masthead && window.matchMedia("(pointer: fine)").matches) {
  masthead.addEventListener("pointermove", (event) => {
    const rect = masthead.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    masthead.style.setProperty("--pointer-x", `${x}%`);
    masthead.style.setProperty("--pointer-y", `${y}%`);
  });

  masthead.addEventListener("pointerleave", () => {
    masthead.style.setProperty("--pointer-x", "72%");
    masthead.style.setProperty("--pointer-y", "25%");
  });
}

const revealTargets = document.querySelectorAll(".hero-content");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    revealObserver.observe(target);
  });
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

const animatedSections = document.querySelectorAll(
  ".about-section, .order-section, .stall-section",
);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("section-reveal", "is-visible");

        const children = entry.target.querySelectorAll(
          ".menu-card, .paket, .about-info-card, .form-card",
        );
        children.forEach((child, index) => {
          child.style.setProperty("--reveal-index", index);
        });

        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08 },
  );

  animatedSections.forEach((section) => {
    section.classList.add("section-reveal");
    sectionObserver.observe(section);
  });
}

const openStatus = document.getElementById("open-status");
const openStatusText = document.getElementById("open-status-text");

function updateOpenStatus() {
  if (!openStatus || !openStatusText) return;

  const now = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());

  const weekday = now.find((part) => part.type === "weekday")?.value;
  const hour = Number(now.find((part) => part.type === "hour")?.value || 0);
  const minute = Number(now.find((part) => part.type === "minute")?.value || 0);
  const minutes = hour * 60 + minute;
  const isWeekend = weekday === "Sat" || weekday === "Sun";
  const openMinutes = isWeekend ? 11 * 60 : 10 * 60;
  const closeMinutes = isWeekend ? 22 * 60 : 22 * 60;
  const isOpen = minutes >= openMinutes && minutes < closeMinutes;

  openStatus.classList.remove("open-status-loading", "is-open", "is-closed");
  openStatus.classList.add(isOpen ? "is-open" : "is-closed");
  openStatusText.textContent = isOpen
    ? "Buka sekarang"
    : `Tutup sekarang · Buka ${isWeekend ? "11.00" : "10.00"} WIB`;
}

updateOpenStatus();
window.setInterval(updateOpenStatus, 60 * 1000);

const backToTop = document.getElementById("back-to-top");

function updateBackToTop() {
  if (!backToTop) return;
  backToTop.classList.toggle("d-none", window.scrollY < 500);
}

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

updateBackToTop();
window.addEventListener("scroll", updateBackToTop, { passive: true });
