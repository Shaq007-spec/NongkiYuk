import prisma from '../src/lib/prisma'; 

async function main() {
  console.log('Memulai proses seeding dengan dukungan waktu real-time...');

  // 1. BERSIHKAN DATA LAMA
  await prisma.booking.deleteMany({}); // ✅ penting ditambah
  await prisma.place.deleteMany({}); 
  await prisma.tempatFasilitas.deleteMany({});
  await prisma.tempatKategori.deleteMany({});
  await prisma.tempat.deleteMany({});
  await prisma.kategori.deleteMany({});
  await prisma.fasilitas.deleteMany({});
  await prisma.kampus.deleteMany({});

  console.log('Data lama berhasil dibersihkan.');

  // 2. BUAT DATA KAMPUS (Top 20 Indonesia dengan koordinat geografis akurat)
  const listKampus = [
    {
      id_kampus: "KMP-TELU-01",
      nama_kampus: "Telkom University",
      alamat_kampus: "Jl. Telekomunikasi No. 1, Bojongsoang, Bandung, Jawa Barat",
      latitude: -6.9731,
      longitude: 107.6306,
    },
    {
      id_kampus: "KMP-UI-02",
      nama_kampus: "Universitas Indonesia (UI)",
      alamat_kampus: "Kampus UI Depok, Pondok Cina, Kec. Beji, Kota Depok, Jawa Barat",
      latitude: -6.3606,
      longitude: 106.8272,
    },
    {
      id_kampus: "KMP-UGM-03",
      nama_kampus: "Universitas Gadjah Mada (UGM)",
      alamat_kampus: "Bulaksumur, Caturtunggal, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta",
      latitude: -7.7681,
      longitude: 110.3786,
    },
    {
      id_kampus: "KMP-ITB-04",
      nama_kampus: "Institut Teknologi Bandung (ITB)",
      alamat_kampus: "Jl. Ganesa No. 10, Lb. Siliwangi, Kec. Coblong, Kota Bandung, Jawa Barat",
      latitude: -6.8915,
      longitude: 107.6106,
    },
    {
      id_kampus: "KMP-IPB-05",
      nama_kampus: "IPB University (IPB)",
      alamat_kampus: "Jl. Raya Dramaga, Babakan, Kec. Dramaga, Kabupaten Bogor, Jawa Barat",
      latitude: -6.5562,
      longitude: 106.7243,
    },
    {
      id_kampus: "KMP-UNAIR-06",
      nama_kampus: "Universitas Airlangga (UNAIR)",
      alamat_kampus: "Jl. Mayjen Prof. Dr. Moestopo No. 47, Pacar Kembang, Kec. Tambaksari, Kota Surabaya, Jawa Timur",
      latitude: -7.2676,
      longitude: 112.7844,
    },
    {
      id_kampus: "KMP-ITS-07",
      nama_kampus: "Institut Teknologi Sepuluh Nopember (ITS)",
      alamat_kampus: "Jl. Teknik Kimia, Keputih, Kec. Sukolilo, Kota Surabaya, Jawa Timur",
      latitude: -7.2824,
      longitude: 112.7949,
    },
    {
      id_kampus: "KMP-UNPAD-08",
      nama_kampus: "Universitas Padjadjaran (UNPAD)",
      alamat_kampus: "Jl. Raya Bandung Sumedang KM.21, Hegarmanah, Kec. Jatinangor, Kabupaten Sumedang, Jawa Barat",
      latitude: -6.9265,
      longitude: 107.7744,
    },
    {
      id_kampus: "KMP-UNDIP-09",
      nama_kampus: "Universitas Diponegoro (UNDIP)",
      alamat_kampus: "Jl. Prof. Sudarto No. 13, Tembalang, Kec. Tembalang, Kota Semarang, Jawa Tengah",
      latitude: -7.0494,
      longitude: 110.4392,
    },
    {
      id_kampus: "KMP-UB-10",
      nama_kampus: "Universitas Brawijaya (UB)",
      alamat_kampus: "Jl. Veteran, Ketawanggede, Kec. Lowokwaru, Kota Malang, Jawa Timur",
      latitude: -7.9526,
      longitude: 112.6144,
    },
    {
      id_kampus: "KMP-UNHAS-11",
      nama_kampus: "Universitas Hasanuddin (UNHAS)",
      alamat_kampus: "Jl. Perintis Kemerdekaan KM.10, Tamalanrea Indah, Kec. Tamalanrea, Kota Makassar, Sulawesi Selatan",
      latitude: -5.1328,
      longitude: 119.4883,
    },
    {
      id_kampus: "KMP-UNS-12",
      nama_kampus: "Universitas Sebelas Maret (UNS)",
      alamat_kampus: "Jl. Ir Sutami No. 36, Kentingan, Kec. Jebres, Kota Surakarta, Jawa Tengah",
      latitude: -7.5587,
      longitude: 110.8569,
    },
    {
      id_kampus: "KMP-UPI-13",
      nama_kampus: "Universitas Pendidikan Indonesia (UPI)",
      alamat_kampus: "Jl. Dr. Setiabudi No. 229, Isola, Kec. Sukasari, Kota Bandung, Jawa Barat",
      latitude: -6.8610,
      longitude: 107.5946,
    },
    {
      id_kampus: "KMP-USU-14",
      nama_kampus: "Universitas Sumatera Utara (USU)",
      alamat_kampus: "Jl. Dr. T. Mansur No. 9, Padang Bulan, Kec. Medan Baru, Kota Medan, Sumatera Utara",
      latitude: 3.5649,
      longitude: 98.6560,
    },
    {
      id_kampus: "KMP-USK-15",
      nama_kampus: "Universitas Syiah Kuala (USK)",
      alamat_kampus: "Jl. Teuku Nyak Arief No. 441, Kopelma Darussalam, Kec. Syiah Kuala, Kota Banda Aceh, Aceh",
      latitude: 5.5702,
      longitude: 95.3695,
    },
    {
      id_kampus: "KMP-UNAND-16",
      nama_kampus: "Universitas Andalas (UNAND)",
      alamat_kampus: "Limau Manis, Kec. Pauh, Kota Padang, Sumatera Barat",
      latitude: -0.9141,
      longitude: 100.4619,
    },
    {
      id_kampus: "KMP-UNSRI-17",
      nama_kampus: "Universitas Sriwijaya (UNSRI)",
      alamat_kampus: "Jl. Raya Palembang - Prabumulih KM.32, Timbangan, Kec. Indralaya, Kabupaten Ogan Ilir, Sumatera Selatan",
      latitude: -3.2185,
      longitude: 104.6506,
    },
    {
      id_kampus: "KMP-UNY-18",
      nama_kampus: "Universitas Negeri Yogyakarta (UNY)",
      alamat_kampus: "Jl. Colombo No. 1, Karang Malang, Caturtunggal, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta",
      latitude: -7.7736,
      longitude: 110.3868,
    },
    {
      id_kampus: "KMP-BINUS-19",
      nama_kampus: "Universitas Bina Nusantara (BINUS)",
      alamat_kampus: "Jl. K. H. Syahdan No. 9, Palmerah, Kec. Palmerah, Kota Jakarta Barat, Daerah Khusus Ibukota Jakarta",
      latitude: -6.2241,
      longitude: 106.7826,
    },
    {
      id_kampus: "KMP-UMY-20",
      nama_kampus: "Universitas Muhammadiyah Yogyakarta (UMY)",
      alamat_kampus: "Jl. Brawijaya, Geblagan, Tamantirto, Kec. Kasihan, Kabupaten Bantul, Daerah Istimewa Yogyakarta",
      latitude: -7.8118,
      longitude: 110.3218,
    }
  ];

  for (const k of listKampus) {
    await prisma.kampus.create({ data: k });
  }

  const kampusTelU = await prisma.kampus.findUnique({
    where: { id_kampus: "KMP-TELU-01" },
  });
  if (!kampusTelU) {
    throw new Error("Telkom University campus KMP-TELU-01 failed to seed.");
  }

  // 3. BUAT DATA KATEGORI
  const katKafe = await prisma.kategori.create({ data: { id_kategori: "KAT-1", nama_kategori: "Kafe" } });
  const katWarkop = await prisma.kategori.create({ data: { id_kategori: "KAT-2", nama_kategori: "Warkop" } });
  const katRestoran = await prisma.kategori.create({ data: { id_kategori: "KAT-3", nama_kategori: "Restoran" } });
  const katWorkspace = await prisma.kategori.create({ data: { id_kategori: "KAT-4", nama_kategori: "Workspace" } });
  const katWarteg = await prisma.kategori.create({ data: { id_kategori: "KAT-5", nama_kategori: "Warteg" } });
  const katAngkringan = await prisma.kategori.create({ data: { id_kategori: "KAT-6", nama_kategori: "Angkringan" } });

  // 4. BUAT DATA FASILITAS
  const fasWifi = await prisma.fasilitas.create({ data: { id_fasilitas: "FAS-1", nama_fasilitas: "WiFi Cepat (Up to 50Mbps)" } });
  const fasColokan = await prisma.fasilitas.create({ data: { id_fasilitas: "FAS-2", nama_fasilitas: "Banyak Stopkontak" } });
  const fasAC = await prisma.fasilitas.create({ data: { id_fasilitas: "FAS-3", nama_fasilitas: "Ruangan Full AC" } });
  const fasSmoking = await prisma.fasilitas.create({ data: { id_fasilitas: "FAS-4", nama_fasilitas: "Area Smoking" } });
  const fasMushola = await prisma.fasilitas.create({ data: { id_fasilitas: "FAS-5", nama_fasilitas: "Mushola Bersih" } });

  // 5. DATA TEMPAT
  const dataTempat = [
    {
      id: "TMP-001",
      nama: "Plumeria Cafe & Creative Space",
      alamat: "Jl. Cikawao, dekat area Bojongsoang",
      w_buka: "10:00", w_tutup: "22:00", text_buka: "10:00 - 22:00",
      harga: "Rp 25.000 - Rp 60.000",
      kategori: katKafe.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasColokan.id_fasilitas, fasAC.id_fasilitas, fasMushola.id_fasilitas],
      rating: 4.8, review: "Sangat nyaman untuk nugas", voucher: "PROMO10K",
      gambar: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop",
      menu_text: "Signature Coffee, Warm Croissant, Premium Matcha Latte, Chocolate Waffle, Spaghetti Carbonara"
    },
    {
      id: "TMP-002",
      nama: "Warkop ADD (Area Dalam)",
      alamat: "Kawasan Kost Telkom University, Sukabirus",
      w_buka: "00:00", w_tutup: "23:59", text_buka: "24 Jam",
      harga: "Rp 5.000 - Rp 20.000",
      kategori: katWarkop.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasSmoking.id_fasilitas],
      rating: 4.2, review: "Tempat nongkrong legendaris", voucher: null,
      gambar: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
      menu_text: "Indomie Goreng Double, Indomie Rebus Telur, Kopi Susu ADD, Es Teh Manis Jumbo, Nutrisari Dingin"
    },
    {
      id: "TMP-003",
      nama: "Ruang Delapan Workspace",
      alamat: "Jl. Terusan Buah Batu No. 120",
      w_buka: "08:00", w_tutup: "23:00", text_buka: "08:00 - 23:00",
      harga: "Mulai Rp 35.000 / Hari",
      kategori: katWorkspace.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasColokan.id_fasilitas, fasAC.id_fasilitas],
      rating: 4.9, review: "Internet sangat kencang", voucher: "WORKFREE",
      gambar: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop",
      menu_text: "Ice Americano, Creamy Cafe Latte, Cold Brew Coffee, Crispy French Fries, Classic Sandwich"
    },
    {
      id: "TMP-004",
      nama: "Tom Sushi Trans Studio Mall",
      alamat: "Lantai 2 TSM, Jl. Gatot Subroto, Bandung",
      w_buka: "10:00", w_tutup: "21:00", text_buka: "10:00 - 21:00",
      harga: "Rp 15.000 - Rp 50.000 / Plate",
      kategori: katRestoran.id_kategori,
      fasilitas: [fasAC.id_fasilitas],
      rating: 4.5, review: "Sushi murah tapi enak", voucher: "SUSHI5",
      gambar: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=800&auto=format&fit=crop",
      menu_text: "Salmon Mentaki Sushi, Tuna Salad Roll, Chicken Gyoza, Ebi Tempura, Hot Miso Soup"
    },

    // ===== TEMPAT TAMBAHAN (Rekomendasi sekitar Telkom University) =====
    // Setiap tempat punya konfigurasi `meja` agar bisa langsung dibooking.
    {
      id: "TMP-005",
      nama: "Warteg Bahari Sukabirus",
      alamat: "Jl. Sukabirus No. 21, Citeureup, Dayeuhkolot",
      w_buka: "06:00", w_tutup: "22:00", text_buka: "06:00 - 22:00",
      harga: "Rp 8.000 - Rp 20.000",
      kategori: katWarteg.id_kategori,
      fasilitas: [fasMushola.id_fasilitas],
      rating: 4.6, review: "Porsi banyak, harga mahasiswa banget", voucher: "HEMAT2K",
      lat: -6.9762, lng: 107.6318,
      gambar: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop",
      menu_text: "Nasi Rames, Ayam Goreng Lengkuas, Telur Balado, Orek Tempe, Sayur Sop, Es Teh Manis",
      meja: [{ lantai: "Lantai 1", tipe: "INDOOR", jumlah: 4, kapasitas: 4 }]
    },
    {
      id: "TMP-006",
      nama: "Warteg Mamoka Sukapura",
      alamat: "Jl. Sukapura No. 8, Dayeuhkolot",
      w_buka: "00:00", w_tutup: "23:59", text_buka: "24 Jam",
      harga: "Rp 7.000 - Rp 18.000",
      kategori: katWarteg.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasColokan.id_fasilitas],
      rating: 4.4, review: "Buka 24 jam, penyelamat begadang", voucher: null,
      lat: -6.9741, lng: 107.6355,
      gambar: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
      menu_text: "Nasi Telur Dadar, Ikan Tongkol Balado, Tumis Kangkung, Perkedel Kentang, Teh Tawar Hangat",
      meja: [{ lantai: "Lantai 1", tipe: "INDOOR", jumlah: 3, kapasitas: 4 }]
    },
    {
      id: "TMP-007",
      nama: "Warteg Sederhana Bojongsoang",
      alamat: "Jl. Raya Bojongsoang No. 54, Bojongsoang",
      w_buka: "06:00", w_tutup: "21:00", text_buka: "06:00 - 21:00",
      harga: "Rp 10.000 - Rp 22.000",
      kategori: katWarteg.id_kategori,
      fasilitas: [fasMushola.id_fasilitas, fasSmoking.id_fasilitas],
      rating: 4.3, review: "Lauknya lengkap dan selalu fresh", voucher: null,
      lat: -6.9805, lng: 107.6372,
      gambar: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
      menu_text: "Nasi Ayam Bakar, Cumi Hitam, Sayur Asem, Tempe Mendoan, Es Jeruk",
      meja: [
        { lantai: "Lantai 1", tipe: "INDOOR", jumlah: 3, kapasitas: 4 },
        { lantai: "Teras Luar", tipe: "OUTDOOR_TAMAN", jumlah: 2, kapasitas: 6 }
      ]
    },
    {
      id: "TMP-008",
      nama: "Kopi Nalar Sukapura",
      alamat: "Jl. Sukapura Raya No. 17, Dayeuhkolot",
      w_buka: "09:00", w_tutup: "23:00", text_buka: "09:00 - 23:00",
      harga: "Rp 15.000 - Rp 40.000",
      kategori: katKafe.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasColokan.id_fasilitas, fasAC.id_fasilitas],
      rating: 4.7, review: "Tenang, cocok buat skripsian", voucher: "NALAR15",
      lat: -6.9718, lng: 107.6340,
      gambar: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop",
      menu_text: "Kopi Susu Gula Aren, V60 Manual Brew, Matcha Latte, Roti Bakar Cokelat Keju, Kentang Goreng",
      meja: [
        { lantai: "Lantai 1", tipe: "INDOOR", jumlah: 4, kapasitas: 2 },
        { lantai: "Lantai 2", tipe: "OUTDOOR_BALKON", jumlah: 3, kapasitas: 4 }
      ]
    },
    {
      id: "TMP-009",
      nama: "Teras Senja Coffee & Eatery",
      alamat: "Jl. Ciganitri No. 33, Cipagalo, Bojongsoang",
      w_buka: "11:00", w_tutup: "23:59", text_buka: "11:00 - 23:59",
      harga: "Rp 20.000 - Rp 55.000",
      kategori: katKafe.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasSmoking.id_fasilitas, fasMushola.id_fasilitas],
      rating: 4.6, review: "View sunset-nya juara, live music tiap malam minggu", voucher: "SENJA10",
      lat: -6.9680, lng: 107.6402,
      gambar: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop",
      menu_text: "Es Kopi Senja, Chocolate Frappe, Nasi Goreng Kampung, Chicken Wings, Pisang Goreng Keju",
      meja: [
        { lantai: "Lantai 1", tipe: "INDOOR", jumlah: 3, kapasitas: 4 },
        { lantai: "Rooftop", tipe: "OUTDOOR_BALKON", jumlah: 4, kapasitas: 4 }
      ]
    },
    {
      id: "TMP-010",
      nama: "Kedai Kopi Ruang Temu",
      alamat: "Jl. Telekomunikasi, Terusan Buah Batu, Sukapura",
      w_buka: "08:00", w_tutup: "22:00", text_buka: "08:00 - 22:00",
      harga: "Rp 12.000 - Rp 35.000",
      kategori: katKafe.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasColokan.id_fasilitas, fasAC.id_fasilitas, fasMushola.id_fasilitas],
      rating: 4.5, review: "Dekat kampus, colokan di tiap meja", voucher: null,
      lat: -6.9705, lng: 107.6290,
      gambar: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=800&auto=format&fit=crop",
      menu_text: "Americano, Cappuccino, Taro Latte, Croffle Original, Mie Goreng Spesial",
      meja: [{ lantai: "Lantai 1", tipe: "INDOOR", jumlah: 6, kapasitas: 2 }]
    },
    {
      id: "TMP-011",
      nama: "Ayam Geprek Juara PGA",
      alamat: "Ruko PGA, Jl. Telekomunikasi, Bojongsoang",
      w_buka: "10:00", w_tutup: "22:00", text_buka: "10:00 - 22:00",
      harga: "Rp 13.000 - Rp 30.000",
      kategori: katRestoran.id_kategori,
      fasilitas: [fasAC.id_fasilitas, fasWifi.id_fasilitas],
      rating: 4.5, review: "Sambalnya bisa pilih level, nagih", voucher: "GEPREK3K",
      lat: -6.9758, lng: 107.6280,
      gambar: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop",
      menu_text: "Ayam Geprek Sambal Bawang, Ayam Geprek Mozzarella, Nasi Putih, Es Teh Leci, Kulit Crispy",
      meja: [{ lantai: "Lantai 1", tipe: "INDOOR", jumlah: 5, kapasitas: 4 }]
    },
    {
      id: "TMP-012",
      nama: "Bakso & Mie Ayam Pak Kumis",
      alamat: "Jl. Sukabirus Dalam No. 5, Citeureup",
      w_buka: "09:00", w_tutup: "21:00", text_buka: "09:00 - 21:00",
      harga: "Rp 12.000 - Rp 28.000",
      kategori: katRestoran.id_kategori,
      fasilitas: [fasMushola.id_fasilitas],
      rating: 4.6, review: "Kuahnya gurih, bakso uratnya mantap", voucher: null,
      lat: -6.9774, lng: 107.6330,
      gambar: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop",
      menu_text: "Bakso Urat Jumbo, Mie Ayam Bakso, Bakso Mercon, Pangsit Goreng, Es Campur",
      meja: [{ lantai: "Lantai 1", tipe: "INDOOR", jumlah: 5, kapasitas: 4 }]
    },
    {
      id: "TMP-013",
      nama: "Saung Sunda Ciganitri",
      alamat: "Jl. Ciganitri Raya No. 88, Cipagalo, Bojongsoang",
      w_buka: "10:00", w_tutup: "21:00", text_buka: "10:00 - 21:00",
      harga: "Rp 25.000 - Rp 75.000",
      kategori: katRestoran.id_kategori,
      fasilitas: [fasMushola.id_fasilitas, fasSmoking.id_fasilitas],
      rating: 4.7, review: "Cocok buat makan bareng keluarga atau organisasi", voucher: "SAUNG20",
      lat: -6.9662, lng: 107.6421,
      gambar: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
      menu_text: "Nasi Liwet Komplit, Gurame Bakar, Ayam Bakar Madu, Karedok, Sayur Asem, Es Kelapa Muda",
      meja: [
        { lantai: "Saung", tipe: "OUTDOOR_TAMAN", jumlah: 4, kapasitas: 8 },
        { lantai: "Lantai 1", tipe: "INDOOR", jumlah: 3, kapasitas: 4 }
      ]
    },
    {
      id: "TMP-014",
      nama: "Warkop Bang Jali 24 Jam",
      alamat: "Jl. Sukapura Gg. Mawar, Dayeuhkolot",
      w_buka: "00:00", w_tutup: "23:59", text_buka: "24 Jam",
      harga: "Rp 4.000 - Rp 18.000",
      kategori: katWarkop.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasColokan.id_fasilitas, fasSmoking.id_fasilitas],
      rating: 4.4, review: "WiFi kenceng buat mabar, kopinya murah", voucher: null,
      lat: -6.9733, lng: 107.6368,
      gambar: "https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop",
      menu_text: "Kopi Hitam Tubruk, Indomie Telor Kornet, Roti Bakar, Susu Jahe, Gorengan",
      meja: [
        { lantai: "Lantai 1", tipe: "INDOOR", jumlah: 3, kapasitas: 4 },
        { lantai: "Teras Luar", tipe: "OUTDOOR_TAMAN", jumlah: 2, kapasitas: 6 }
      ]
    },
    {
      id: "TMP-015",
      nama: "Warkop Ngebul Sukabirus",
      alamat: "Jl. Sukabirus No. 47, Citeureup",
      w_buka: "15:00", w_tutup: "23:59", text_buka: "15:00 - 23:59",
      harga: "Rp 5.000 - Rp 15.000",
      kategori: katWarkop.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasSmoking.id_fasilitas],
      rating: 4.2, review: "Tempat ngobrol santai sampai pagi", voucher: null,
      lat: -6.9769, lng: 107.6309,
      gambar: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=800&auto=format&fit=crop",
      menu_text: "Kopi Susu Saset, Mie Rebus Cabe Rawit, Nasi Telor, Wedang Jahe, Pisang Bakar",
      meja: [{ lantai: "Lantai 1", tipe: "OUTDOOR_TAMAN", jumlah: 4, kapasitas: 4 }]
    },
    {
      id: "TMP-016",
      nama: "Kolaborasi Coworking Space",
      alamat: "Jl. Terusan Buah Batu No. 210, Bandung",
      w_buka: "07:00", w_tutup: "22:00", text_buka: "07:00 - 22:00",
      harga: "Mulai Rp 25.000 / 4 Jam",
      kategori: katWorkspace.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasColokan.id_fasilitas, fasAC.id_fasilitas, fasMushola.id_fasilitas],
      rating: 4.8, review: "Ada ruang meeting & printer, sangat produktif", voucher: "KOLAB5",
      lat: -6.9620, lng: 107.6355,
      gambar: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
      menu_text: "Free Flow Air Mineral, Kopi Tubruk, Teh Hangat, Snack Box, Roti Isi",
      meja: [
        { lantai: "Lantai 1", tipe: "INDOOR", jumlah: 6, kapasitas: 1 },
        { lantai: "Lantai 2", tipe: "INDOOR", jumlah: 2, kapasitas: 8 }
      ]
    },
    {
      id: "TMP-017",
      nama: "Angkringan Mas Gondrong",
      alamat: "Jl. Raya Bojongsoang, depan Gerbang Belakang Tel-U",
      w_buka: "17:00", w_tutup: "23:59", text_buka: "17:00 - 23:59",
      harga: "Rp 2.000 - Rp 15.000",
      kategori: katAngkringan.id_kategori,
      fasilitas: [fasSmoking.id_fasilitas],
      rating: 4.5, review: "Nasi kucing & sate usus juara, suasana lesehan", voucher: null,
      lat: -6.9790, lng: 107.6296,
      gambar: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop",
      menu_text: "Nasi Kucing, Sate Usus, Sate Telur Puyuh, Gorengan, Wedang Jahe, Kopi Joss",
      meja: [{ lantai: "Lesehan", tipe: "OUTDOOR_TAMAN", jumlah: 5, kapasitas: 4 }]
    },
    {
      id: "TMP-018",
      nama: "Angkringan Jogja Ciganitri",
      alamat: "Jl. Ciganitri No. 12, Cipagalo, Bojongsoang",
      w_buka: "16:00", w_tutup: "23:59", text_buka: "16:00 - 23:59",
      harga: "Rp 3.000 - Rp 20.000",
      kategori: katAngkringan.id_kategori,
      fasilitas: [fasWifi.id_fasilitas, fasSmoking.id_fasilitas, fasMushola.id_fasilitas],
      rating: 4.3, review: "Wedang uwuh-nya otentik, harga bersahabat", voucher: "ANGKRING1K",
      lat: -6.9671, lng: 107.6398,
      gambar: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop",
      menu_text: "Nasi Bakar Teri, Sate Ati Ampela, Tahu Bacem, Wedang Uwuh, Es Teh Kampul",
      meja: [
        { lantai: "Lesehan", tipe: "OUTDOOR_TAMAN", jumlah: 3, kapasitas: 6 },
        { lantai: "Lantai 1", tipe: "INDOOR", jumlah: 2, kapasitas: 4 }
      ]
    }
  ];

  // INSERT TEMPAT + PLACE
  for (const item of dataTempat) {
    await prisma.tempat.create({
      data: {
        id_tempat: item.id,
        nama_tempat: item.nama,
        alamat: item.alamat,
        waktu_buka: item.w_buka,
        waktu_tutup: item.w_tutup,
        jam_buka: item.text_buka,
        kisaran_harga: item.harga,
        id_kampus: kampusTelU.id_kampus,
        ...(item.lat !== undefined && item.lng !== undefined
          ? { latitude: item.lat, longitude: item.lng }
          : {}),
        gambar: item.gambar,
        menu_text: item.menu_text,
        kategori: {
          create: { id_kategori: item.kategori }
        },
        fasilitas: {
          create: item.fasilitas.map((id) => ({
            id_fasilitas: id
          }))
        }
      }
    });

    await prisma.place.create({
      data: {
        name: item.nama,
        rating: item.rating,
        review: item.review,
        voucher: item.voucher,
        id_kampus: kampusTelU.id_kampus,
        tempatId: item.id
      }
    });

    console.log(`Berhasil insert: ${item.nama}`);
  }

  // 5b. SEED MEJA (Tables configuration)
  console.log("Memulai seeding data meja/lantai...");
  const mejasData = [
    // Plumeria Cafe (TMP-001)
    { nomor_meja: "Meja 01", nama_lantai: "Lantai 1", tipe_lantai: "INDOOR", kapasitas_kursi: 4, x: 25, y: 35, tempatId: "TMP-001" },
    { nomor_meja: "Meja 02", nama_lantai: "Lantai 1", tipe_lantai: "INDOOR", kapasitas_kursi: 4, x: 50, y: 35, tempatId: "TMP-001" },
    { nomor_meja: "Meja 03", nama_lantai: "Lantai 1", tipe_lantai: "INDOOR", kapasitas_kursi: 2, x: 75, y: 35, tempatId: "TMP-001" },
    { nomor_meja: "Meja 04", nama_lantai: "Lantai 2", tipe_lantai: "OUTDOOR_BALKON", kapasitas_kursi: 2, x: 35, y: 45, tempatId: "TMP-001" },
    { nomor_meja: "Meja 05", nama_lantai: "Lantai 2", tipe_lantai: "OUTDOOR_BALKON", kapasitas_kursi: 4, x: 65, y: 45, tempatId: "TMP-001" },

    // Warkop ADD (TMP-002)
    { nomor_meja: "Meja 01", nama_lantai: "Lantai 1", tipe_lantai: "OUTDOOR_TAMAN", kapasitas_kursi: 4, x: 30, y: 40, tempatId: "TMP-002" },
    { nomor_meja: "Meja 02", nama_lantai: "Lantai 1", tipe_lantai: "OUTDOOR_TAMAN", kapasitas_kursi: 6, x: 70, y: 40, tempatId: "TMP-002" },

    // Ruang Delapan Workspace (TMP-003)
    { nomor_meja: "Meja 01", nama_lantai: "Lantai 1", tipe_lantai: "INDOOR", kapasitas_kursi: 2, x: 20, y: 35, tempatId: "TMP-003" },
    { nomor_meja: "Meja 02", nama_lantai: "Lantai 1", tipe_lantai: "INDOOR", kapasitas_kursi: 4, x: 50, y: 35, tempatId: "TMP-003" },
    { nomor_meja: "Meja 03", nama_lantai: "Lantai 1", tipe_lantai: "INDOOR", kapasitas_kursi: 2, x: 80, y: 35, tempatId: "TMP-003" },

    // Tom Sushi (TMP-004)
    { nomor_meja: "Meja 01", nama_lantai: "Lantai 1", tipe_lantai: "INDOOR", kapasitas_kursi: 4, x: 35, y: 45, tempatId: "TMP-004" },
    { nomor_meja: "Meja 02", nama_lantai: "Lantai 1", tipe_lantai: "INDOOR", kapasitas_kursi: 4, x: 65, y: 45, tempatId: "TMP-004" },
  ];

  // Generate meja otomatis untuk tempat tambahan (yang punya konfigurasi `meja`)
  for (const item of dataTempat) {
    if (!item.meja) continue;
    let nomor = 1;
    for (const grup of item.meja) {
      const perBaris = Math.min(grup.jumlah, 4);
      for (let i = 0; i < grup.jumlah; i++) {
        const kolom = i % perBaris;
        const baris = Math.floor(i / perBaris);
        mejasData.push({
          nomor_meja: `Meja ${String(nomor).padStart(2, "0")}`,
          nama_lantai: grup.lantai,
          tipe_lantai: grup.tipe,
          kapasitas_kursi: grup.kapasitas,
          x: Math.round(((kolom + 1) * 100) / (perBaris + 1)),
          y: 30 + baris * 30,
          tempatId: item.id,
        });
        nomor++;
      }
    }
  }

  for (const m of mejasData) {
    await prisma.meja.create({ data: m });
  }
  console.log("Seeding data meja selesai!");

  // 6. SEED BOOKING 
  const semuaTempat = await prisma.tempat.findMany();
  const user = await prisma.user.findFirst();

  // Ambil meja contoh dari Plumeria Cafe untuk di-booking
  const mejaPlumeria = await prisma.meja.findFirst({
    where: { tempatId: "TMP-001" },
  });

  if (semuaTempat.length > 0 && mejaPlumeria) {
    // Booking contoh 1: 10:00 - 12:00
    await prisma.booking.create({
      data: {
        tanggal: new Date(),
        jam: "10:00 - 12:00",
        jam_mulai: "10:00",
        jam_selesai: "12:00",
        nama: "Putri",
        nomor: "081234567890",
        tempatId: "TMP-001",
        mejaId: mejaPlumeria.id,
        lantai: "Lantai 1 — Indoor",
        nomorMeja: mejaPlumeria.nomor_meja,
        userId: user?.id || null,
        status: "accepted",
      },
    });

    // Booking contoh 2: 14:00 - 16:00
    await prisma.booking.create({
      data: {
        tanggal: new Date(),
        jam: "14:00 - 16:00",
        jam_mulai: "14:00",
        jam_selesai: "16:00",
        nama: "Budi",
        nomor: "089876543210",
        tempatId: "TMP-001",
        mejaId: mejaPlumeria.id,
        lantai: "Lantai 1 — Indoor",
        nomorMeja: mejaPlumeria.nomor_meja,
        userId: user?.id || null,
        status: "accepted",
      },
    });

    console.log("Seed booking berhasil!");
  }

  console.log('Seeding selesai! Database siap digunakan.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });