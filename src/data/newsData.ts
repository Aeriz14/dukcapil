import newsImage1 from "@/assets/fhoto-1.webp";
import newsImage2 from "@/assets/fhoto-2.jpg";
import newsImage3 from "@/assets/fhoto-3.jpg";
import newsImage4 from "@/assets/fhoto-4.jpeg";

// Helper untuk membuat URL-friendly slug
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '');

export const news = [
  // --- 4 BERITA YANG SUDAH ADA ---
  {
    image: newsImage1,
    category: "1 jam lalu",
    title: "Peluncuran Sistem E-KTP Digital Terbaru",
    description:
      "Dinas Kependudukan meluncurkan sistem E-KTP digital yang memudahkan masyarakat dalam mengakses layanan administrasi kependudukan secara online.",
    views: 1234,
    comments: 45,
    slug: slugify("Peluncuran Sistem E-KTP Digital Terbaru"),
  },
  {
    image: newsImage2,
    category: "2 jam lalu",
    title: "Peningkatan Kualitas Layanan Publik",
    description:
      "Program peningkatan kualitas layanan publik terus dilakukan untuk memberikan pengalaman terbaik bagi masyarakat Jawa Barat dalam mengurus dokumen kependudukan.",
    views: 892,
    comments: 23,
    slug: slugify("Peningkatan Kualitas Layanan Publik"),
  },
  {
    image: newsImage3,
    category: "3 jam lalu",
    title: "Workshop Digital Transformation",
    description:
      "Dinas mengadakan workshop tentang transformasi digital dalam pelayanan publik untuk meningkatkan efisiensi dan transparansi layanan.",
    views: 756,
    comments: 18,
    slug: slugify("Workshop Digital Transformation"),
  },
  {
    image: newsImage4,
    category: "4 jam lalu",
    title: "Sosialisasi Aplikasi Mobile Dukcapil",
    description:
      "Sosialisasi penggunaan aplikasi mobile Dukcapil kepada masyarakat untuk memudahkan akses layanan kependudukan kapan saja dan dimana saja.",
    views: 654,
    comments: 12,
    slug: slugify("Sosialisasi Aplikasi Mobile Dukcapil"),
  },

  // --- 8 BERITA DUMMY BARU ---
  {
    image: newsImage1, // Menggunakan gambar 1 lagi
    category: "5 jam lalu",
    title: "Optimalisasi Database Kependudukan",
    description:
      "Proses pembersihan dan optimalisasi database kependudukan dilakukan untuk menjamin validitas data NIK.",
    views: 598,
    comments: 11,
    slug: slugify("Optimalisasi Database Kependudukan"),
  },
  {
    image: newsImage2, // Menggunakan gambar 2 lagi
    category: "8 jam lalu",
    title: "Layanan Jemput Bola (PAJERO) di Kecamatan Tarogong",
    description:
      "Tim PAJERO Disdukcapil Garut aktif melakukan layanan jemput bola untuk perekaman KTP-el bagi lansia dan difabel.",
    views: 477,
    comments: 9,
    slug: slugify("Layanan Jemput Bola (PAJERO) di Kecamatan Tarogong"),
  },
  {
    image: newsImage3, // Menggunakan gambar 3 lagi
    category: "1 hari lalu",
    title: "Pelatihan Petugas Registrasi Desa se-Kabupaten Garut",
    description:
      "Sebanyak 200 petugas registrasi desa mendapatkan pelatihan terkait sistem administrasi kependudukan terbaru.",
    views: 1102,
    comments: 29,
    slug: slugify("Pelatihan Petugas Registrasi Desa se-Kabupaten Garut"),
  },
  {
    image: newsImage4, // Menggunakan gambar 4 lagi
    category: "1 hari lalu",
    title: "Integrasi Data NIK dengan Layanan BPJS Kesehatan",
    description:
      "Disdukcapil Garut berhasil mengintegrasikan data NIK untuk mempermudah pendaftaran layanan BPJS Kesehatan.",
    views: 980,
    comments: 15,
    slug: slugify("Integrasi Data NIK dengan Layanan BPJS Kesehatan"),
  },
  {
    image: newsImage2, // Menggunakan gambar 2 lagi
    category: "2 hari lalu",
    title: "Validasi Data Kependudukan Semester II 2025",
    description:
      "Rapat koordinasi persiapan validasi dan pemutakhiran data kependudukan untuk semester II tahun 2025 telah dilaksanakan.",
    views: 301,
    comments: 5,
    slug: slugify("Validasi Data Kependudukan Semester II 2025"),
  },
  {
    image: newsImage1, // Menggunakan gambar 1 lagi
    category: "2 hari lalu",
    title: "Penerapan Tanda Tangan Elektronik (TTE) pada KK",
    description:
      "Mulai bulan ini, semua Kartu Keluarga yang diterbitkan akan menggunakan Tanda Tangan Elektronik (TTE) Kepala Dinas.",
    views: 850,
    comments: 22,
    slug: slugify("Penerapan Tanda Tangan Elektronik (TTE) pada KK"),
  },
  {
    image: newsImage4, // Menggunakan gambar 4 lagi
    category: "3 hari lalu",
    title: "Gerakan Indonesia Sadar Administrasi (GISA)",
    description:
      "Disdukcapil Garut kembali menggalakkan program GISA untuk meningkatkan kesadaran masyarakat akan pentingnya dokumen kependudukan.",
    views: 732,
    comments: 19,
    slug: slugify("Gerakan Indonesia Sadar Administrasi (GISA)"),
  },
  {
    image: newsImage3, // Menggunakan gambar 3 lagi
    category: "3 hari lalu",
    title: "Resmi, Akta Kematian Kini Terbit Otomatis",
    description:
      "Inovasi baru: Saat data kematian diinput di desa, akta kematian akan otomatis diterbitkan dan dikirim ke keluarga duka.",
    views: 1540,
    comments: 55,
    slug: slugify("Resmi, Akta Kematian Kini Terbit Otomatis"),
  },
];