const catalogEl = document.getElementById("menu-catalog");
const filterEl = document.getElementById("filter-kategori");
const cartBarEl = document.getElementById("cart-bar");
const cartCountEl = document.getElementById("cart-count");
const cartTotalEl = document.getElementById("cart-total");

if (catalogEl && filterEl) {
  const daftarKategori = [...new Set(menu.map((item) => item[3]))];
  let kategoriAktif = "Semua";
  let cart = getCart();
  let selectionMode = false;

  function renderFilterButtons() {
    const semuaKategori = ["Semua", ...daftarKategori];
    filterEl.innerHTML = semuaKategori
      .map(
        (kategori) => `
          <button type="button"
            class="btn btn-sm ${kategori === kategoriAktif ? "btn-amber" : "btn-outline-dark"}"
            data-kat="${kategori}">
            ${kategori}
          </button>
        `,
      )
      .join("");
  }

  function updateCartBar() {
    let totalItem = 0;
    let totalHarga = 0;

    for (const [nama, qty] of Object.entries(cart)) {
      totalItem += qty;
      totalHarga += cariHargaMenu(nama) * qty;
    }

    cartCountEl.textContent = `${totalItem} item dipilih`;
    cartTotalEl.textContent = `Total: ${formatRupiah(totalHarga)}`;
    cartCountEl.classList.remove("cart-count-bump");
    void cartCountEl.offsetWidth;
    cartCountEl.classList.add("cart-count-bump");

    if (cartBarEl) {
      cartBarEl.classList.toggle(
        "d-none",
        !selectionMode || totalItem === 0,
      );
    }

    document.body.classList.toggle(
      "mode-pesan",
      selectionMode && totalItem > 0,
    );
  }

  function buatKartuMenu([nama, harga, gambar]) {
    const qty = cart[nama] || 0;
    let kontrolHtml = "";

    if (selectionMode) {
      kontrolHtml =
        qty === 0
          ? `<button class="btn btn-amber btn-sm w-100 btn-add" data-nama="${nama}">+ Tambah</button>`
          : `<div class="d-flex align-items-center justify-content-between">
              <button class="btn btn-outline-secondary btn-sm btn-min" data-nama="${nama}" aria-label="Kurangi ${nama}">-</button>
              <span class="fw-bold">${qty}</span>
              <button class="btn btn-amber btn-sm btn-plus" data-nama="${nama}" aria-label="Tambah ${nama}">+</button>
            </div>`;
    }

    return `
      <div class="col-6 col-md-4 col-lg-3">
        <div class="card menu-card h-100">
          <img src="${gambar}" class="card-img-top" alt="${nama}" loading="lazy" onerror="this.style.display='none'" />
          <div class="card-body d-flex flex-column justify-content-between">
            <div>
              <h6 class="card-title mb-1">${nama}</h6>
              <p class="harga mb-2">${harga}</p>
            </div>
            ${kontrolHtml}
          </div>
        </div>
      </div>
    `;
  }

  function renderCatalog() {
    const kategoriDitampilkan =
      kategoriAktif === "Semua" ? daftarKategori : [kategoriAktif];

    catalogEl.innerHTML = kategoriDitampilkan
      .map((kategori) => {
        const items = menu.filter((item) => item[3] === kategori);
        return `
          <div class="mb-5">
            <h4 class="fw-bold pb-2 mb-3 border-bottom">${kategori}</h4>
            <div class="row g-4">
              ${items.map(buatKartuMenu).join("")}
            </div>
          </div>
        `;
      })
      .join("");

    renderFilterButtons();
    updateCartBar();
  }

  filterEl.addEventListener("click", (event) => {
    const kategori = event.target.dataset.kat;
    if (!kategori) return;
    kategoriAktif = kategori;
    renderCatalog();
  });

  catalogEl.addEventListener("click", (event) => {
    if (!selectionMode) return;

    const nama = event.target.dataset.nama;
    if (!nama) return;
    let aksi = "";

    if (
      event.target.classList.contains("btn-add") ||
      event.target.classList.contains("btn-plus")
    ) {
      cart[nama] = (cart[nama] || 0) + 1;
      aksi = "ditambahkan";
    } else if (event.target.classList.contains("btn-min")) {
      cart[nama] = (cart[nama] || 0) - 1;
      if (cart[nama] <= 0) {
        delete cart[nama];
        aksi = "dihapus";
      } else {
        aksi = "dikurangi";
      }
    }

    saveCart(cart);
    renderCatalog();

    if (typeof renderRingkasanKeranjang === "function") {
      renderRingkasanKeranjang();
    }

    if (typeof showToast === "function") {
      const pesan =
        aksi === "ditambahkan"
          ? `${nama} ditambahkan ke keranjang.`
          : aksi === "dihapus"
            ? `${nama} dihapus dari keranjang.`
            : `${nama} dikurangi di keranjang.`;
      showToast(pesan);
    }
  });

  window.addEventListener("cart-changed", () => {
    cart = getCart();
    renderCatalog();
  });

  document.querySelectorAll(".btn-pilih-menu").forEach((button) => {
    button.addEventListener("click", () => {
      selectionMode = true;
      renderCatalog();
    });
  });

  document.querySelectorAll(".btn-selesai-pilih").forEach((button) => {
    button.addEventListener("click", () => {
      selectionMode = false;
      renderCatalog();
    });
  });

  document.querySelectorAll('a[href="#daftar-menu"]').forEach((link) => {
    if (link.classList.contains("btn-pilih-menu")) return;

    link.addEventListener("click", () => {
      selectionMode = false;
      renderCatalog();
    });
  });

  renderCatalog();
}
