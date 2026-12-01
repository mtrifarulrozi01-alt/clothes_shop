/* Entry point js/script.jt: memuat modul js/db.js, js/katalog.js, js/checkout.js & sinkronisasi data/clothes_shop_database.json */
(function () {
  const modul = ["js/db.js", "js/katalog.js", "js/checkout.js"];

  function sinkronFileDatabaseAwal() {
    if (typeof muatDb !== "function" || typeof simpanDb !== "function" || typeof buatDatabaseAwal !== "function") {
      return Promise.resolve();
    }
    const dbLokal = muatDb();
    if (!window.fetch || location.protocol === "file:") {
      return Promise.resolve();
    }
    return fetch("data/clothes_shop_database.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((fileDb) => {
        if (!fileDb || !Array.isArray(fileDb.produk) || !fileDb.produk.length) return;
        const versiLokal = dbLokal?.meta?.versi || 0;
        const versiFile = fileDb?.meta?.versi || 4;
        if (!localStorage.getItem(DB_KEY) || versiFile > versiLokal) {
          simpanDb({ ...buatDatabaseAwal(), ...fileDb });
        }
      })
      .catch(() => {});
  }

  function jalankanAplikasi() {
    const tahunEl = document.getElementById("tahun");
    if (tahunEl) tahunEl.textContent = new Date().getFullYear();

    if (typeof perbaruiBadge === "function") perbaruiBadge();
    if (typeof mulaiBeranda === "function") mulaiBeranda();
    if (typeof mulaiDetail === "function") mulaiDetail();
    if (typeof mulaiKeranjang === "function") mulaiKeranjang();
  }

  function muatBerurutan(index = 0) {
    if (index >= modul.length) {
      const mulai = () => {
        sinkronFileDatabaseAwal().finally(jalankanAplikasi);
      };
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mulai);
      } else {
        mulai();
      }
      return;
    }

    const src = modul[index];
    if (document.querySelector(`script[src="${src}"]`)) {
      muatBerurutan(index + 1);
      return;
    }

    const s = document.createElement("script");
    s.src = src;
    s.onload = () => muatBerurutan(index + 1);
    s.onerror = () => muatBerurutan(index + 1);
    document.head.appendChild(s);
  }

  muatBerurutan(0);
})();