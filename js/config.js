/* Pengaturan tampilan. Kunci = nilai kolom "kategori" di data.js. */
window.GRUP = {
  "Hidangan Utama & Lauk Berkuah": { label: "Hidangan Utama & Lauk Berkuah", warna: "#e9a23b" },
  "Olahan Ikan Asin & Lauk Kering": { label: "Olahan Ikan Asin & Lauk Kering", warna: "#2a9d8f" },
  "Aneka Sate": { label: "Aneka Sate", warna: "#c8475a" },
  "Kue Tradisional & Camilan Manis": { label: "Kue Tradisional & Camilan Manis", warna: "#c85aa0" },
  "Minuman Khas": { label: "Minuman Khas", warna: "#3a86c8" },
  "Bumbu & Pelengkap Rasa": { label: "Bumbu & Pelengkap Rasa", warna: "#6b8f3a" }
};

/* Peralihan: nama kategori lama otomatis dipindah ke kelompok baru. Boleh dihapus setelah kolom kategori di spreadsheet diperbarui. */
window.KATEGORI_LAMA = {
  "Makanan berkuah": "Hidangan Utama & Lauk Berkuah",
  "Makanan nasi": "Hidangan Utama & Lauk Berkuah",
  "Olahan ikan asin / oleh-oleh": "Olahan Ikan Asin & Lauk Kering",
  "Olahan ikan / oleh-oleh": "Olahan Ikan Asin & Lauk Kering",
  "Makanan bakar / sate": "Aneka Sate",
  "Makanan olahan kerang": "Aneka Sate",
  "Jajanan tradisional": "Kue Tradisional & Camilan Manis"
};

window.PROYEK = {
  judul: "Gastronomi Kabupaten Pangandaran",
  paragraf: [
    "Kabupaten Pangandaran berada di pesisir selatan Jawa Barat dan menghadap Samudra Hindia. Wilayah ini dibentuk pada 25 Oktober 2012 melalui Undang-Undang Nomor 21 Tahun 2012, setelah memisahkan diri dari Kabupaten Ciamis, dengan ibu kota di Kecamatan Parigi. Sebagai kabupaten termuda di Jawa Barat, Pangandaran mencakup 10 kecamatan dengan luas sekitar 1.010 kilometer persegi.",
    "Letaknya di antara laut dan perbukitan membentuk kuliner yang khas. Hasil tangkapan nelayan bertemu dengan rempah dari pegunungan, seperti pada Pindang Gunung, sup ikan berkuah kuning dengan kecombrang. Di pesisirnya juga diolah Jambal Roti, ikan asin yang menjadi oleh-oleh ikon Pangandaran.",
    "Tradisi hajatan dan pasar tradisional menjaga hidangan seperti soto, sate, nasi liwet jolem, dan jajanan seperti cocorot tetap hidup. Peta ini mengumpulkan kuliner tersebut beserta lokasinya agar mudah ditemukan wisatawan, pelaku usaha, dan siapa pun yang ingin mengenal rasa Pangandaran."
  ],
  pembuat: "Indah Shania 2303491"
};

/* Sumber data dari Google Sheets (tab Gastronomi dan tab Lokasi, diterbitkan sebagai CSV).
   Isi kedua tautan di bawah satu kali. Jika dikosongkan, website memakai js/data.js. */
window.SUMBER_DATA = { gastronomi: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQiPk2bR3wYcRcwNFRrlwefhWHTIIwkKHMgkCDdB-VdI10x8XrMG-SEyA6X3nYEK4LZiCZIlG99pzQd/pub?gid=669917757&single=true&output=csv", lokasi: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQiPk2bR3wYcRcwNFRrlwefhWHTIIwkKHMgkCDdB-VdI10x8XrMG-SEyA6X3nYEK4LZiCZIlG99pzQd/pub?gid=1426907792&single=true&output=csv" };
