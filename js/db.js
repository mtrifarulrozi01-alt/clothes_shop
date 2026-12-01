/* Modul database & helper utama clothes_shop (terintegrasi 80 produk awal) */
const NAMA_TOKO = "clothes_shop";
const NOMOR_WA = "6281234567890";
const BIAYA_LAYANAN = 1000;
const GRATIS_ONGKIR_MIN = 300000;

const DB_KEY = "clothes_shop_db_v4";

const UKURAN = ["S", "M", "L", "XL"];
const MIN_QTY_BUNDLE = 2;
const DISKON_BUNDLE = 20000;

const KURIR = {
  "Reguler (J&T / JNE)": { ongkir: 15000, estimasi: "Estimasi 2–4 hari kerja" },
  "Express (SiCepat BEST)": { ongkir: 28000, estimasi: "Estimasi 1–2 hari kerja" },
  "Instant / Same Day": { ongkir: 40000, estimasi: "Tiba di hari yang sama (area kota)" }
};

const VOUCHER = {
  HEMAT10: { tipe: "persen", nilai: 10, ket: "Diskon 10% dari subtotal" },
  ONGKIRFREE: { tipe: "ongkir", nilai: 0, ket: "Gratis ongkir reguler" }
};

const SIZE_CHART = {
  S: "LD 92 cm · Pjg 66 cm",
  M: "LD 98 cm · Pjg 69 cm",
  L: "LD 104 cm · Pjg 72 cm",
  XL: "LD 110 cm · Pjg 75 cm"
};

const METODE_BAYAR = {
  "Transfer Bank BCA": "No. Rek: 1234567890 a.n. clothes_shop",
  "Transfer Bank Mandiri": "No. Rek: 1400098765432 a.n. clothes_shop",
  "QRIS (Semua E-Wallet & M-Banking)": "Kode bayar QRIS tampil di invoice setelah checkout",
  "COD (Bayar di Tempat)": "Bayar tunai ke kurir saat barang sampai"
};

const DAFTAR_BRAND = [
  "AeroCraft", "Alder & Co", "Atlas Thread", "Aura Loom", "Banyan Wear",
  "Beacon Knit", "Birch Goods", "Breeze Linen", "Canyon Denim", "Cedar & Pine",
  "Coastline", "Crestline", "Cypress Lab", "Dawn Apparel", "Delta Supply",
  "Dune Studio", "Echo Cotton", "Elm & Oak", "Ember Street", "Evergreen Co",
  "Fable Mode", "Fieldcraft", "Fjord Knit", "Flint & Forge", "Gale Outfitters",
  "Glade Wear", "Harbor Loom", "Haven Thread", "Horizon Co", "Ivy & Stone",
  "Juniper Goods", "Kestrel Lab", "Kinfolk Studio", "Loom & Reed", "Maple Street",
  "Meadow Co", "Meridian Wear", "Mistral Supply", "Monarch Knit", "Moss & Clay",
  "Northstar Co", "Oasis Thread", "Ochre Studio", "Orchard Wear", "Pacific Loom",
  "Pebble & Co", "Pinecrest", "Prairie Goods", "Ridgeway", "Riverbank Co",
  "Sandstone Lab", "Sequoia Wear", "Solstice Co", "Summit Thread", "Timberline",
  "Umber Goods", "Vale Studio", "Vesper Loom", "Vista Wear", "Waverly Co",
  "Willow & Co", "Windward Lab", "Woodland Thread", "Zephyr Mode", "Alderbrook",
  "Brindle Goods", "Clover Loom", "Driftwood Co", "Fallow Wear", "Hawthorne Lab",
  "Kestrel & Co", "Linden Studio", "Marigold Thread", "Rowan Apparel", "Sable Loom",
  "Tamarack Co", "Thistle Goods", "Verdant Lab", "Wren & Reed", "Yarrow Wear"
];

const KOLEKSI_FOTO = [
  "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1564257631407-4deb25f9c8e7?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80"
];

const PALET_WARNA = [
  [
    { nama: "Hitam", hex: "#1c1c1c" },
    { nama: "Krem", hex: "#e6dcc8" },
    { nama: "Sage", hex: "#7c9486" }
  ],
  [
    { nama: "Navy", hex: "#233247" },
    { nama: "Putih", hex: "#f6f5f0" },
    { nama: "Khaki", hex: "#c7b293" }
  ],
  [
    { nama: "Zaitun", hex: "#5a6346" },
    { nama: "Cokelat", hex: "#6e4f3a" },
    { nama: "Abu Tua", hex: "#3b3e42" }
  ],
  [
    { nama: "Terracotta", hex: "#b5654d" },
    { nama: "Ivory", hex: "#f3efe6" },
    { nama: "Slate", hex: "#4d6475" }
  ]
];

const VARIASI_MODEL = [
  { nama: "Kemeja Linen Lengan Panjang", tipe: "Baju", kat: "Pria", harga: 189000, coret: 239000, bahan: "55% Linen, 45% Katun" },
  { nama: "Kaos Katun Heavyweight", tipe: "Baju", kat: "Unisex", harga: 119000, coret: 145000, bahan: "100% Katun Combed 20s" },
  { nama: "Blus Katun Kerah Rebah", tipe: "Baju", kat: "Wanita", harga: 165000, coret: 199000, bahan: "Katun Poplin Adem" },
  { nama: "Celana Chino Potongan Lurus", tipe: "Celana", kat: "Pria", harga: 229000, coret: 269000, bahan: "Katun Twill Stretch" },
  { nama: "Kardigan Rajut Ringan", tipe: "Baju", kat: "Wanita", harga: 215000, coret: 265000, bahan: "Benang Rajut Ringan" },
  { nama: "Jaket Overshirt Kanvas", tipe: "Baju", kat: "Unisex", harga: 275000, coret: 315000, bahan: "Kanvas Katun" },
  { nama: "Celana Kulot Lipit Jatuh", tipe: "Celana", kat: "Wanita", harga: 185000, coret: 225000, bahan: "Kain Jatuh Lembut" },
  { nama: "Kaos Polo Rajut Harian", tipe: "Baju", kat: "Pria", harga: 159000, coret: 189000, bahan: "Katun Rajut Pique" },
  { nama: "Kemeja Oxford Kerah Kancing", tipe: "Baju", kat: "Pria", harga: 199000, coret: 245000, bahan: "Katun Oxford Tebal" },
  { nama: "Hoodie Fleece Oversize", tipe: "Baju", kat: "Unisex", harga: 249000, coret: 299000, bahan: "Cotton Fleece 330gsm" },
  { nama: "Tunik Linen Lengan Serut", tipe: "Baju", kat: "Wanita", harga: 179000, coret: 219000, bahan: "Linen Rami Halus" },
  { nama: "Celana Kargo Saku Samping", tipe: "Celana", kat: "Unisex", harga: 239000, coret: 289000, bahan: "Ripstop Katun Kuat" },
  { nama: "Kemeja Flanel Kotak Kasual", tipe: "Baju", kat: "Pria", harga: 175000, coret: 215000, bahan: "Flanel Katun Lembut" },
  { nama: "Kaos Graphic Print Harian", tipe: "Baju", kat: "Unisex", harga: 129000, coret: 159000, bahan: "Katun Combed 24s" },
  { nama: "Celana Bahan Kantor Slim Fit", tipe: "Celana", kat: "Pria", harga: 219000, coret: 259000, bahan: "Poly-Viscose Anti Kusut" },
  { nama: "Celana Jogger Katun Santai", tipe: "Celana", kat: "Unisex", harga: 169000, coret: 205000, bahan: "Baby Terry Adem" },
  { nama: "Kemeja Koko Bordir Minimalis", tipe: "Baju", kat: "Pria", harga: 195000, coret: 235000, bahan: "Katun Toyobo" },
  { nama: "Celana Wide Leg Pinggang Karet", tipe: "Celana", kat: "Wanita", harga: 189000, coret: 229000, bahan: "Woven Linen Blend" },
  { nama: "Jaket Coach Parasut Ringan", tipe: "Baju", kat: "Unisex", harga: 259000, coret: 309000, bahan: "Taslan Windbreaker" },
  { nama: "Celana Denim Straight Klasik", tipe: "Celana", kat: "Unisex", harga: 245000, coret: 295000, bahan: "Denim 12oz Raw" }
];

function buatTabelProdukAwal() {
  return DAFTAR_BRAND.map((brand, idx) => {
    const v = VARIASI_MODEL[idx % VARIASI_MODEL.length];
    const selisihHarga = (idx % 6) * 5000;
    const harga = v.harga + selisihHarga;
    const coret = v.coret + selisihHarga;
    const stok = ((idx * 4) % 19) + 2;
    const gambar = KOLEKSI_FOTO[(idx * 3 + Math.floor(idx / 5)) % KOLEKSI_FOTO.length];

    return {
      id: idx + 1,
      sku: `CS-${String(idx + 1).padStart(3, "0")}`,
      brand,
      nama: `${brand} — ${v.nama}`,
      tipe: v.tipe,
      kat: v.kat,
      harga,
      coret,
      stok,
      bahan: v.bahan,
      gambar,
      warna: PALET_WARNA[idx % PALET_WARNA.length]
    };
  });
}

function buatDatabaseAwal() {
  return {
    meta: { namaDb: DB_KEY, versi: 4, dibuatPada: "2026-12-01T22:11:00+07:00" },
    produk: buatTabelProdukAwal(),
    keranjang: [],
    favorit: [],
    voucherAktif: "",
    profilPembeli: { nama: "", telepon: "", kota: "", kodepos: "", alamat: "" },
    ulasan: [
      {
        id: "ULS-1",
        produkId: 1,
        nama: "Dika",
        rating: 5,
        komentar: "Bahannya adem dan jatuh rapi dipakai seharian.",
        tanggal: "2026-11-20"
      }
    ],
    pesanan: []
  };
}

function muatDb() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      const awal = buatDatabaseAwal();
      simpanDb(awal);
      return awal;
    }
    const parsed = JSON.parse(raw);
    const awal = buatDatabaseAwal();
    return {
      ...awal,
      ...parsed,
      produk: Array.isArray(parsed.produk) && parsed.produk.length ? parsed.produk : awal.produk,
      keranjang: Array.isArray(parsed.keranjang) ? parsed.keranjang : [],
      favorit: Array.isArray(parsed.favorit) ? parsed.favorit : [],
      ulasan: Array.isArray(parsed.ulasan) ? parsed.ulasan : awal.ulasan,
      pesanan: Array.isArray(parsed.pesanan) ? parsed.pesanan : [],
      profilPembeli: { ...awal.profilPembeli, ...(parsed.profilPembeli || {}) }
    };
  } catch {
    const awal = buatDatabaseAwal();
    simpanDb(awal);
    return awal;
  }
}

function simpanDb(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function perbaruiDb(updater) {
  const db = muatDb();
  const hasil = updater(db) || db;
  simpanDb(hasil);
  return hasil;
}

function resetDatabasePenuh() {
  const baru = buatDatabaseAwal();
  simpanDb(baru);
  return baru;
}

const rupiah = (n) => "Rp" + Number(n || 0).toLocaleString("id-ID");

const gambarUrl = (kode) => {
  if (!kode) return "";
  if (kode.startsWith("http") || kode.startsWith("./") || kode.startsWith("assets/")) return kode;
  return `https://images.unsplash.com/${kode}?auto=format&fit=crop&w=800&q=80`;
};

const dapatkanProduk = () => muatDb().produk;
const cariProduk = (id) => dapatkanProduk().find((p) => p.id === Number(id));
const warnaDefault = (p) => (p.warna && p.warna.length ? p.warna[0].nama : "Standar");
const persenDiskon = (p) => (p.coret && p.coret > p.harga ? Math.round((1 - p.harga / p.coret) * 100) : 0);

function labelStok(stok) {
  if (stok <= 0) return `<span class="stok-label menipis">Habis</span>`;
  if (stok <= 5) return `<span class="stok-label menipis">Sisa ${stok}</span>`;
  return `<span class="stok-label">Stok ${stok}</span>`;
}

const ambilKeranjang = () => muatDb().keranjang;
function simpanKeranjang(item) {
  perbaruiDb((db) => {
    db.keranjang = item;
    return db;
  });
  perbaruiBadge();
}

const ambilFavorit = () => muatDb().favorit;
function toggleFavorit(id) {
  let disimpan = false;
  perbaruiDb((db) => {
    const ada = db.favorit.includes(id);
    db.favorit = ada ? db.favorit.filter((x) => x !== id) : [...db.favorit, id];
    disimpan = !ada;
    return db;
  });
  perbaruiLabelFavorit();
  return disimpan;
}

function perbaruiLabelFavorit() {
  const el = document.getElementById("jumlah-favorit");
  if (el) el.textContent = ambilFavorit().length;
}

function ambilVoucherAktif() {
  const kode = (muatDb().voucherAktif || "").toUpperCase();
  return VOUCHER[kode] ? kode : "";
}

function simpanVoucherAktif(kode) {
  perbaruiDb((db) => {
    db.voucherAktif = kode ? kode.toUpperCase() : "";
    return db;
  });
}

const ambilRiwayat = () => muatDb().pesanan;
function simpanRiwayat(pesanan) {
  perbaruiDb((db) => {
    db.pesanan = [pesanan, ...db.pesanan].slice(0, 25);
    return db;
  });
}

function tandaiLunas(kodeOrder) {
  perbaruiDb((db) => {
    db.pesanan = db.pesanan.map((o) => (o.kode === kodeOrder ? { ...o, status: "Sudah Dibayar" } : o));
    return db;
  });
}

function hapusPesananRiwayat(kodeOrder) {
  perbaruiDb((db) => {
    db.pesanan = db.pesanan.filter((o) => o.kode !== kodeOrder);
    return db;
  });
}

function kurangiStokProduk(items) {
  perbaruiDb((db) => {
    for (const item of items) {
      const idx = db.produk.findIndex((p) => p.id === item.id);
      if (idx !== -1) {
        db.produk[idx].stok = Math.max(0, Number(db.produk[idx].stok || 0) - item.qty);
      }
    }
    return db;
  });
}

function simpanProfilPembeli(profil) {
  perbaruiDb((db) => {
    db.profilPembeli = { ...db.profilPembeli, ...profil };
    return db;
  });
}

function ambilUlasanProduk(produkId) {
  return muatDb().ulasan.filter((u) => Number(u.produkId) === Number(produkId));
}

function tambahUlasanProduk(produkId, nama, rating, komentar) {
  perbaruiDb((db) => {
    db.ulasan.unshift({
      id: "ULS-" + Date.now().toString().slice(-6),
      produkId: Number(produkId),
      nama,
      rating: Number(rating),
      komentar,
      tanggal: new Date().toLocaleDateString("id-ID")
    });
    return db;
  });
}

function perbaruiBadge() {
  const total = ambilKeranjang().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("[data-badge-keranjang]").forEach((el) => {
    el.textContent = total;
  });
}

function tambahKeKeranjang(id, ukuran = "M", warna = "Standar") {
  const produk = cariProduk(id);
  if (!produk || produk.stok <= 0) {
    tampilToast("Maaf, stok produk ini sedang habis");
    return false;
  }
  const keranjang = ambilKeranjang();
  const cocok = keranjang.find(
    (item) => item.id === id && item.ukuran === ukuran && item.warna === warna
  );
  if (cocok) {
    if (cocok.qty >= produk.stok) {
      tampilToast(`Maksimal stok tersedia (${produk.stok} pcs)`);
      return false;
    }
    cocok.qty += 1;
  } else {
    keranjang.push({ id, ukuran, warna, qty: 1 });
  }
  simpanKeranjang(keranjang);
  return true;
}

function ubahQty(id, ukuran, warna, delta) {
  const produk = cariProduk(id);
  const maks = produk ? produk.stok : 99;
  const keranjang = ambilKeranjang()
    .map((item) => {
      if (item.id === id && item.ukuran === ukuran && item.warna === warna) {
        return { ...item, qty: Math.min(maks, item.qty + delta) };
      }
      return item;
    })
    .filter((item) => item.qty > 0);
  simpanKeranjang(keranjang);
}

function hapusItem(id, ukuran, warna) {
  const keranjang = ambilKeranjang().filter(
    (item) => !(item.id === id && item.ukuran === ukuran && item.warna === warna)
  );
  simpanKeranjang(keranjang);
}

let timerToast;
function tampilToast(pesan) {
  let el = document.querySelector(".toast-toko");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast-toko";
    document.body.appendChild(el);
  }
  el.innerHTML = `<span>${pesan}</span><a href="keranjang.html">Checkout</a>`;
  el.classList.add("tampil");
  clearTimeout(timerToast);
  timerToast = setTimeout(() => el.classList.remove("tampil"), 2600);
}