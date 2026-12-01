/* Modul katalog, live laju brand & halaman detail produk */
function mulaiLiveLajuBrand(onPilihBrand) {
  const track = document.getElementById("track-brand");
  const btnLive = document.getElementById("btn-live-laju");
  const btnCepat = document.getElementById("btn-cepat-laju");
  const btnAcak = document.getElementById("btn-acak-brand");
  const statusEl = document.getElementById("status-laju");
  const dotEl = document.getElementById("indikator-live");

  if (!track) return;

  const ganda = [...DAFTAR_BRAND, ...DAFTAR_BRAND];
  track.innerHTML = ganda
    .map((b) => `<button type="button" class="brand-pill" data-brand="${b}">${b}</button>`)
    .join("");

  let berjalan = true;
  let cepat = false;

  const sinkronTampilan = () => {
    track.classList.toggle("paused", !berjalan);
    track.classList.toggle("fast", cepat);
    dotEl?.classList.toggle("paused", !berjalan);

    if (btnLive) {
      btnLive.innerHTML = berjalan
        ? `<i class="bi-pause-fill me-1"></i>Pause Laju Brand`
        : `<i class="bi-play-fill me-1"></i>Live Laju Brand`;
    }
    if (statusEl) {
      if (!berjalan) statusEl.textContent = "Dijeda";
      else statusEl.textContent = cepat ? "Laju Cepat" : "Jalan Normal";
    }
  };

  btnLive?.addEventListener("click", () => {
    berjalan = !berjalan;
    sinkronTampilan();
  });

  btnCepat?.addEventListener("click", () => {
    berjalan = true;
    cepat = !cepat;
    btnCepat.classList.toggle("btn-toko", cepat);
    btnCepat.classList.toggle("btn-outline-toko", !cepat);
    sinkronTampilan();
  });

  btnAcak?.addEventListener("click", () => {
    const acak = DAFTAR_BRAND[Math.floor(Math.random() * DAFTAR_BRAND.length)];
    onPilihBrand?.(acak);
    tampilToast(`Menampilkan brand: ${acak}`);
  });

  track.addEventListener("click", (e) => {
    const pill = e.target.closest(".brand-pill");
    if (!pill) return;
    onPilihBrand?.(pill.dataset.brand);
    tampilToast(`Filter brand: ${pill.dataset.brand}`);
  });
}

function kartuProduk(p, daftarFav) {
  const diskon = persenDiskon(p);
  const habis = p.stok <= 0;
  const isFav = daftarFav.includes(p.id);

  const pilihanUkuran = UKURAN.map(
    (u, idx) =>
      `<input type="radio" name="uk-${p.id}" id="uk-${p.id}-${u}" value="${u}" ${idx === 1 ? "checked" : ""} ${habis ? "disabled" : ""}>
       <label for="uk-${p.id}-${u}">${u}</label>`
  ).join("");

  const daftarWarna = p.warna || [];
  const swatchHtml = daftarWarna.length
    ? `<div class="swatch-grup" data-warna-terpilih="${daftarWarna[0].nama}">
        ${daftarWarna
          .map(
            (w, i) =>
              `<button type="button" class="swatch-btn ${i === 0 ? "aktif" : ""}" style="background:${w.hex}" data-warna="${w.nama}" title="${w.nama}" aria-label="Warna ${w.nama}"></button>`
          )
          .join("")}
        <span class="nama-warna-aktif">${daftarWarna[0].nama}</span>
      </div>`
    : "";

  return `
  <div class="col">
    <article class="card produk h-100">
      <div class="card-img-wrap">
        ${diskon ? `<span class="badge-diskon">-${diskon}%</span>` : ""}
        <button type="button" class="btn-favorit-kartu ${isFav ? "aktif" : ""}" data-fav-id="${p.id}" title="Simpan favorit" aria-label="Simpan favorit">
          <i class="${isFav ? "bi-heart-fill" : "bi-heart"}"></i>
        </button>
        <a href="produk.html?id=${p.id}"><img src="${gambarUrl(p.gambar)}" alt="${p.nama}" loading="lazy" /></a>
      </div>
      <div class="card-body d-flex flex-column">
        <div class="d-flex justify-content-between align-items-center gap-2">
          <span class="kat">${p.tipe} · ${p.kat} · ${p.sku}</span>
          ${labelStok(p.stok)}
        </div>
        <h3 class="nama-produk"><a class="text-reset text-decoration-none" href="produk.html?id=${p.id}">${p.nama}</a></h3>
        <div>${p.coret ? `<span class="harga-coret">${rupiah(p.coret)}</span>` : ""}<span class="harga">${rupiah(p.harga)}</span></div>
        ${swatchHtml}
        <div class="pilih-ukuran" role="radiogroup" aria-label="Ukuran ${p.nama}">${pilihanUkuran}</div>
        <button type="button" class="btn btn-toko btn-sm w-100 mt-3 btn-tambah" data-id="${p.id}" ${habis ? "disabled" : ""}>
          ${habis ? "Stok Habis" : "Tambah ke Keranjang"}
        </button>
      </div>
    </article>
  </div>`;
}

function pasangInteraksiKartu(wadah, onPerbarui) {
  wadah.addEventListener("click", (e) => {
    const btnFav = e.target.closest(".btn-favorit-kartu");
    if (btnFav) {
      const idFav = Number(btnFav.dataset.favId);
      const disimpan = toggleFavorit(idFav);
      tampilToast(disimpan ? "Ditambahkan ke Favorit" : "Dihapus dari Favorit");
      onPerbarui?.();
      return;
    }

    const swatch = e.target.closest(".swatch-btn");
    if (swatch) {
      const grup = swatch.closest(".swatch-grup");
      if (!grup) return;
      grup.querySelectorAll(".swatch-btn").forEach((b) => b.classList.remove("aktif"));
      swatch.classList.add("aktif");
      grup.dataset.warnaTerpilih = swatch.dataset.warna;
      const labelWarna = grup.querySelector(".nama-warna-aktif");
      if (labelWarna) labelWarna.textContent = swatch.dataset.warna;
      return;
    }

    const tombol = e.target.closest(".btn-tambah");
    if (!tombol) return;
    const id = Number(tombol.dataset.id);
    const kartu = tombol.closest(".produk");
    const ukuran = kartu?.querySelector(`input[name="uk-${id}"]:checked`)?.value || "M";
    const warna = kartu?.querySelector(".swatch-grup")?.dataset.warnaTerpilih || warnaDefault(cariProduk(id) || {});
    const produk = cariProduk(id);
    if (tambahKeKeranjang(id, ukuran, warna)) {
      tampilToast(`${produk ? produk.nama : "Produk"} · ${warna} (${ukuran}) ditambahkan`);
    }
  });
}

function mulaiBeranda() {
  const grid = document.getElementById("grid-produk");
  if (!grid) return;

  const inputCari = document.getElementById("cari-produk");
  const selectUrut = document.getElementById("urut-produk");
  const kosongCari = document.getElementById("kosong-cari");
  const btnReset = document.getElementById("reset-filter");
  const labelJumlah = document.getElementById("jumlah-katalog-tampil");
  const btnFilterFav = document.getElementById("btn-filter-favorit");

  let kategoriAktif = "Semua";
  let tipeAktif = "Semua";
  let hanyaFavorit = false;

  perbaruiLabelFavorit();

  const renderDaftar = () => {
    const kata = (inputCari?.value || "").trim().toLowerCase();
    const modeUrut = selectUrut?.value || "default";
    const daftarFav = ambilFavorit();

    let hasil = dapatkanProduk().filter((p) => {
      if (hanyaFavorit && !daftarFav.includes(p.id)) return false;
      const cocokKat = kategoriAktif === "Semua" || p.kat === kategoriAktif;
      const cocokTipe = tipeAktif === "Semua" || p.tipe === tipeAktif;
      if (!cocokKat || !cocokTipe) return false;
      if (!kata) return true;

      const namaWarna = (p.warna || []).map((w) => w.nama.toLowerCase()).join(" ");
      return (
        p.nama.toLowerCase().includes(kata) ||
        p.brand.toLowerCase().includes(kata) ||
        p.sku.toLowerCase().includes(kata) ||
        p.kat.toLowerCase().includes(kata) ||
        p.tipe.toLowerCase().includes(kata) ||
        namaWarna.includes(kata) ||
        (p.bahan || "").toLowerCase().includes(kata)
      );
    });

    if (modeUrut === "harga-rendah") hasil = [...hasil].sort((a, b) => a.harga - b.harga);
    else if (modeUrut === "harga-tinggi") hasil = [...hasil].sort((a, b) => b.harga - a.harga);
    else if (modeUrut === "diskon") hasil = [...hasil].sort((a, b) => persenDiskon(b) - persenDiskon(a));

    grid.innerHTML = hasil.map((p) => kartuProduk(p, daftarFav)).join("");
    if (labelJumlah) labelJumlah.textContent = `(${hasil.length} Produk)`;
    if (kosongCari) kosongCari.classList.toggle("d-none", hasil.length > 0);
  };

  renderDaftar();
  pasangInteraksiKartu(grid, renderDaftar);

  mulaiLiveLajuBrand((namaBrand) => {
    hanyaFavorit = false;
    btnFilterFav?.classList.remove("btn-toko");
    btnFilterFav?.classList.add("btn-outline-toko");
    if (inputCari) inputCari.value = namaBrand;
    renderDaftar();
    document.getElementById("koleksi")?.scrollIntoView({ behavior: "smooth" });
  });

  btnFilterFav?.addEventListener("click", () => {
    hanyaFavorit = !hanyaFavorit;
    btnFilterFav.classList.toggle("btn-toko", hanyaFavorit);
    btnFilterFav.classList.toggle("btn-outline-toko", !hanyaFavorit);
    renderDaftar();
    document.getElementById("koleksi")?.scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll(".chip[data-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip[data-filter]").forEach((c) => c.classList.remove("aktif"));
      chip.classList.add("aktif");
      kategoriAktif = chip.dataset.filter;
      renderDaftar();
    });
  });

  document.querySelectorAll(".chip-tipe[data-tipe]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".chip-tipe[data-tipe]").forEach((c) => c.classList.remove("aktif"));
      chip.classList.add("aktif");
      tipeAktif = chip.dataset.tipe;
      renderDaftar();
    });
  });

  inputCari?.addEventListener("input", renderDaftar);
  selectUrut?.addEventListener("change", renderDaftar);

  btnReset?.addEventListener("click", () => {
    kategoriAktif = "Semua";
    tipeAktif = "Semua";
    hanyaFavorit = false;
    btnFilterFav?.classList.remove("btn-toko");
    btnFilterFav?.classList.add("btn-outline-toko");
    document.querySelectorAll(".chip[data-filter]").forEach((c) => {
      c.classList.toggle("aktif", c.dataset.filter === "Semua");
    });
    document.querySelectorAll(".chip-tipe[data-tipe]").forEach((c) => {
      c.classList.toggle("aktif", c.dataset.tipe === "Semua");
    });
    if (inputCari) inputCari.value = "";
    if (selectUrut) selectUrut.value = "default";
    renderDaftar();
  });
}

function renderUlasanProduk(produkId) {
  const wadah = document.getElementById("daftar-ulasan");
  if (!wadah) return;
  const daftar = ambilUlasanProduk(produkId);
  if (!daftar.length) {
    wadah.innerHTML = `<div class="kartu-ulasan text-muted">Belum ada ulasan untuk produk ini. Jadilah yang pertama menulis ulasan.</div>`;
    return;
  }
  wadah.innerHTML = daftar
    .map(
      (u) => `
      <div class="kartu-ulasan">
        <div class="d-flex justify-content-between align-items-center mb-1">
          <span class="fw-semibold">${u.nama} · ${"★".repeat(u.rating)}${"☆".repeat(5 - u.rating)}</span>
          <span class="small text-muted">${u.tanggal}</span>
        </div>
        <div>${u.komentar}</div>
      </div>`
    )
    .join("");
}

function kartuTerkait(p) {
  const diskon = persenDiskon(p);
  return `
  <div class="col">
    <article class="card produk h-100">
      <div class="card-img-wrap">
        ${diskon ? `<span class="badge-diskon">-${diskon}%</span>` : ""}
        <a href="produk.html?id=${p.id}"><img src="${gambarUrl(p.gambar)}" alt="${p.nama}" loading="lazy" /></a>
      </div>
      <div class="card-body">
        <div class="kat">${p.tipe} · ${p.kat}</div>
        <h3 class="nama-produk"><a class="text-reset text-decoration-none" href="produk.html?id=${p.id}">${p.nama}</a></h3>
        <div>${p.coret ? `<span class="harga-coret">${rupiah(p.coret)}</span>` : ""}<span class="harga">${rupiah(p.harga)}</span></div>
      </div>
    </article>
  </div>`;
}

function mulaiDetail() {
  const wadah = document.getElementById("detail-produk");
  if (!wadah) return;

  const id = Number(new URLSearchParams(location.search).get("id"));
  const p = cariProduk(id);
  const remahNama = document.getElementById("remah-nama");

  if (!p) {
    if (remahNama) remahNama.textContent = "Produk tidak ditemukan";
    wadah.innerHTML = `
      <div class="text-center py-5">
        <h1 class="h3 mb-3">Produk tidak ditemukan</h1>
        <p class="text-muted mb-4">Produk yang kamu cari mungkin sudah tidak tersedia.</p>
        <a href="index.html#koleksi" class="btn btn-toko px-4">Kembali ke Koleksi</a>
      </div>`;
    return;
  }

  document.title = `${p.nama} — ${NAMA_TOKO}`;
  if (remahNama) remahNama.textContent = p.nama;

  const diskon = persenDiskon(p);
  const habis = p.stok <= 0;
  const pilihanUkuran = UKURAN.map(
    (u, idx) =>
      `<input type="radio" name="uk-detail" id="uk-detail-${u}" value="${u}" ${idx === 1 ? "checked" : ""} ${habis ? "disabled" : ""}>
       <label for="uk-detail-${u}">${u}</label>`
  ).join("");

  const daftarWarna = p.warna || [];
  let warnaAktif = daftarWarna.length ? daftarWarna[0].nama : "Standar";

  const swatchDetailHtml = daftarWarna.length
    ? `<div class="mb-4">
        <div class="small fw-semibold mb-2">Warna: <span class="text-muted fw-normal" id="label-warna-detail">${warnaAktif}</span></div>
        <div class="swatch-grup mt-0" id="swatch-detail">
          ${daftarWarna
            .map(
              (w, i) =>
                `<button type="button" class="swatch-btn ${i === 0 ? "aktif" : ""}" style="background:${w.hex};width:26px;height:26px;" data-warna="${w.nama}" title="${w.nama}" aria-label="Warna ${w.nama}"></button>`
            )
            .join("")}
        </div>
      </div>`
    : "";

  const barisPanduan = UKURAN.map(
    (u) => `<div class="col-6 col-sm-3 small"><span class="fw-semibold">${u}:</span> <span class="text-muted">${SIZE_CHART[u]}</span></div>`
  ).join("");

  wadah.innerHTML = `
    <div class="row gx-lg-5 gy-4 align-items-start">
      <div class="col-md-6">
        <div class="card-img-wrap">
          ${diskon ? `<span class="badge-diskon">-${diskon}%</span>` : ""}
          <img src="${gambarUrl(p.gambar)}" alt="${p.nama}" />
        </div>
      </div>
      <div class="col-md-6">
        <div class="d-flex align-items-center gap-2 mb-1">
          <span class="kat">${p.tipe} · ${p.kat} · ${p.sku}</span>
          <span>·</span>
          ${labelStok(p.stok)}
        </div>
        <h1 class="detail-nama">${p.nama}</h1>
        <div class="detail-harga mb-3">
          ${p.coret ? `<span class="harga-coret">${rupiah(p.coret)}</span>` : ""}
          <span class="harga">${rupiah(p.harga)}</span>
        </div>
        <p class="mb-4">${p.nama} dari brand ${p.brand} di ${NAMA_TOKO}, pilihan ${p.tipe.toLowerCase()} nyaman untuk aktivitas harian.</p>
        ${swatchDetailHtml}
        <div class="mb-4">
          <div class="small fw-semibold mb-2">Pilih ukuran:</div>
          <div class="pilih-ukuran mt-0" role="radiogroup" aria-label="Pilih ukuran">${pilihanUkuran}</div>
        </div>
        <div class="d-flex flex-wrap gap-2 mb-2">
          <button type="button" class="btn btn-toko btn-lg px-4" id="btn-tambah-detail" ${habis ? "disabled" : ""}>
            <i class="bi-bag-plus me-2"></i>${habis ? "Stok Habis" : "Tambah ke Keranjang"}
          </button>
          <button type="button" class="btn btn-outline-toko btn-lg px-4" id="btn-beli-langsung" ${habis ? "disabled" : ""}>
            Beli Langsung
          </button>
        </div>
        <div class="size-chart-box">
          <div class="small fw-semibold mb-2"><i class="bi-rulers me-1"></i>Panduan Ukuran (perkiraan)</div>
          <div class="row g-2">${barisPanduan}</div>
        </div>
        <ul class="list-unstyled info-detail mb-0">
          <li><i class="bi-layers"></i><div><strong>Bahan:</strong> ${p.bahan || "Bahan pilihan"}</div></li>
          <li><i class="bi-tag"></i><div>Beli ${MIN_QTY_BUNDLE}+ pcs hemat <strong>${rupiah(DISKON_BUNDLE)}</strong> otomatis di keranjang</div></li>
          <li><i class="bi-truck"></i><div>Gratis ongkir reguler minimal belanja ${rupiah(GRATIS_ONGKIR_MIN)}</div></li>
          <li><i class="bi-arrow-repeat"></i><div>Bisa tukar ukuran maksimal 7 hari setelah barang diterima</div></li>
        </ul>
      </div>
    </div>`;

  wadah.querySelector("#swatch-detail")?.addEventListener("click", (e) => {
    const btn = e.target.closest(".swatch-btn");
    if (!btn) return;
    wadah.querySelectorAll("#swatch-detail .swatch-btn").forEach((b) => b.classList.remove("aktif"));
    btn.classList.add("aktif");
    warnaAktif = btn.dataset.warna;
    const lbl = wadah.querySelector("#label-warna-detail");
    if (lbl) lbl.textContent = warnaAktif;
  });

  document.getElementById("btn-tambah-detail")?.addEventListener("click", () => {
    const ukuran = wadah.querySelector('input[name="uk-detail"]:checked')?.value || "M";
    if (tambahKeKeranjang(p.id, ukuran, warnaAktif)) {
      tampilToast(`${p.nama} · ${warnaAktif} (${ukuran}) masuk keranjang`);
    }
  });

  document.getElementById("btn-beli-langsung")?.addEventListener("click", () => {
    const ukuran = wadah.querySelector('input[name="uk-detail"]:checked')?.value || "M";
    if (tambahKeKeranjang(p.id, ukuran, warnaAktif)) {
      location.href = "keranjang.html";
    }
  });

  renderUlasanProduk(p.id);

  document.getElementById("form-ulasan")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const namaUlasan = document.getElementById("ulasan-nama")?.value.trim();
    const ratingUlasan = document.getElementById("ulasan-rating")?.value || "5";
    const komentarUlasan = document.getElementById("ulasan-komentar")?.value.trim();
    if (!namaUlasan || !komentarUlasan) return;
    tambahUlasanProduk(p.id, namaUlasan, ratingUlasan, komentarUlasan);
    e.target.reset();
    renderUlasanProduk(p.id);
    tampilToast("Ulasan tersimpan di database");
  });

  const gridTerkait = document.getElementById("grid-terkait");
  if (gridTerkait) {
    const semua = dapatkanProduk();
    const terkait = semua.filter((item) => item.id !== p.id && item.tipe === p.tipe).slice(0, 4);
    const cadangan = terkait.length ? terkait : semua.filter((item) => item.id !== p.id).slice(0, 4);
    gridTerkait.innerHTML = cadangan.map(kartuTerkait).join("");
  }
}