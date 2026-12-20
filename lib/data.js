// Mock UMKM data — realistic entries around Jakarta
export const mockUmkm = [
  {
    id: "mock-1",
    nama: "Warung Bu Tien",
    kategori: "makanan",
    deskripsi:
      "Nasi padang legendaris sejak 1998. Rendang dan sate Padang favorit warga sekitar.",
    produk: ["Rendang", "Sate Padang", "Nasi Campur", "Es Teh", "Kerupuk"],
    alamat: "Jl. Kenanga No. 12, Kebayoran Baru, Jakarta Selatan",
    telepon: "0812-3456-7890",
    instagram: "warteng.buten",
    lat: -6.2139,
    lng: 106.8225,
  },
  {
    id: "mock-2",
    nama: "Kopi Lantjong",
    kategori: "minuman",
    deskripsi:
      "Kopi lokal dari biji pilihan petani Jawa Timur. Menyeduh V60 dan Tubruk.",
    produk: ["Kopi V60", "Kopi Tubruk", "Kopi Susu Gula Aren", "Croissant"],
    alamat: "Jl. Cendana No. 5, Kebayoran Baru, Jakarta Selatan",
    telepon: "0813-2211-4455",
    instagram: "kopilantjong",
    lat: -6.2182,
    lng: 106.8198,
  },
  {
    id: "mock-3",
    nama: "Batik Bu Rina",
    kategori: "kerajinan",
    deskripsi:
      "Batik tulis dan cap dengan motif khas Jakarta. Bisa custom desain.",
    produk: ["Batik Tulis", "Batik Cap", "Kemeja Batik", "Tas Batik"],
    alamat: "Jl. Mampang Prapatan Raya No. 88, Mampang Prapatan, Jakarta Selatan",
    telepon: "0817-9988-7766",
    instagram: "batikbubin",
    lat: -6.2441,
    lng: 106.8244,
  },
  {
    id: "mock-4",
    nama: "Snack Ayo",
    kategori: "makanan",
    deskripsi:
      "Snack ringan dan camilan rumahan: keripik, kurma, dan kue tradisional.",
    produk: ["Keripik Singkong", "Keripik Pisang", "Kue Basah", "Kurma"],
    alamat: "Jl. Tebet Raya No. 45, Tebet, Jakarta Selatan",
    telepon: "0812-1100-9988",
    instagram: "snackayo",
    lat: -6.2178,
    lng: 106.8438,
  },
  {
    id: "mock-5",
    nama: "Toko Emas Cak Tono",
    kategori: "layanan",
    deskripsi:
      "Jasa repair perhiasan, beli-tukar emas, dan pembuatan kalung custom.",
    produk: ["Repair Perhiasan", "Beli-Tukar Emas", "Kalung Custom", "Cincin"],
    alamat: "Jl. Matraman Raya No. 200, Matraman, Jakarta Timur",
    telepon: "0811-5566-7788",
    instagram: "tokomejasktono",
    lat: -6.1822,
    lng: 106.8861,
  },
  {
    id: "mock-6",
    nama: "Kue Rumahan Mbak Sari",
    kategori: "makanan",
    deskripsi:
      "Kue basah harian: bolu, brownies, cupcake. Terima order ulang tahun & hantaran.",
    produk: ["Bolu", "Brownies", "Cupcake", "Kue Ulang Tahun"],
    alamat: "Jl. Pecenging No. 12, Pulo Gadung, Jakarta Timur",
    telepon: "0813-7788-1122",
    instagram: "kuerumahansari",
    lat: -6.1788,
    lng: 106.8811,
  },
  {
    id: "mock-7",
    nama: "Teh Puyuh & Mie",
    kategori: "minuman",
    deskripsi:
      "Teh tarik dan mie ayam legendaris. Buka 24 jam, tempat nongkrong murah.",
    produk: ["Teh Tarik", "Mie Ayam", "Bakso", "Indomie Goreng"],
    alamat: "Jl. Kemang Raya No. 3, Kemang, Jakarta Selatan",
    telepon: "0812-4455-6677",
    instagram: "tehpuyuhmie",
    lat: -6.2485,
    lng: 106.8087,
  },
  {
    id: "mock-8",
    nama: "Tukang Sepatu Pak Dedi",
    kategori: "layanan",
    deskripsi:
      "Tukang sepatu keliling dan fixed shop. Jasa poles, ganti sol, jahit tas.",
    produk: ["Poles Sepatu", "Ganti Sol", "Jahit Tas", "Perbaikan Tas"],
    alamat: "Jl. Cipete Raya No. 7, Cilandak, Jakarta Selatan",
    telepon: "0815-3344-2211",
    instagram: "tukanngsepatuspkdedi",
    lat: -6.2361,
    lng: 106.8159,
  },
  {
    id: "mock-9",
    nama: "Aneka Kerasik Pak RT",
    kategori: "kerajinan",
    deskripsi:
      "Kerajinan rotan dan bambu: tas, tempat sampah, rak. Bisa pesan custom.",
    produk: ["Tas Rotan", "Tempat Sampah", "Rak Buku", "Seser"],
    alamat: "Jl. Cipete No. 99, Cilandak, Jakarta Selatan",
    telepon: "0812-9988-5544",
    instagram: "anekarisanan",
    lat: -6.2391,
    lng: 106.8141,
  },
  {
    id: "mock-10",
    nama: "Lodho Mama",
    kategori: "makanan",
    deskripsi:
      "Lodho (sate lilit) khas Palembang. Bisa delivery area Jakarta Selatan.",
    produk: ["Lodho Sapi", "Lodho Ayam", "Sate Lilit", "Pencit"],
    alamat: "Jl. Tegal Mampang No. 3, Tegal Alor, Mampang Prapatan, Jakarta Selatan",
    telepon: "0817-2233-4455",
    instagram: "lodhomama",
    lat: -6.2421,
    lng: 106.8271,
  },
];

export const kategoriList = [
  { id: "makanan", label: "Makanan & Minuman" },
  { id: "minuman", label: "Minuman" },
  { id: "kerajinan", label: "Kerajinan" },
  { id: "fashion", label: "Fashion" },
  { id: "layanan", label: "Layanan" },
];

// Haversine distance in km
export function jarakKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export const defaultCenter = { lat: -6.2139, lng: 106.8225 }; // Kebayoran Baru, Jakarta
