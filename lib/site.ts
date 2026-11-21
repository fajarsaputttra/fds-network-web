export const site = {
  name: "FDS Network",
  fullName: "Future Data Speed & IT Solutions",
  whatsappNumber: "6285789787530",
  phoneLabel: "0857-8978-7530",
  instagram: "futuredataspeednetwork",
  tiktok: "aboutinformatics",
  // Lokasi perusahaan (ubah sesuai alamat Anda). Titik ini juga jadi pusat koneksi di globe.
  // Cara ambil koordinat: klik kanan lokasi di Google Maps, klik angka koordinat untuk menyalin.
  address: "Bandar Lampung, Lampung",
  lat: -5.4292,
  lng: 105.261,
  mapDelta: 0.01, // makin kecil makin zoom
};

export const waLink = (text = "Halo FDS Network, saya ingin konsultasi kebutuhan jaringan/IT.") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
