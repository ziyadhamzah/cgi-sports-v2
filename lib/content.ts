export type SportTile = {
  name: string;
  category: string;
  tagline: string;
  art: string;
  color: string;
};

export const sportTiles: SportTile[] = [
  { name: "Sepak Bola & Futsal", category: "Sepak Bola", tagline: "Sepatu, bola, dan seragam lapangan", art: "ball", color: "#010B16" },
  { name: "Lari", category: "Lari", tagline: "Dari aspal sampai lintasan trail", art: "shoe", color: "#122433" },
  { name: "Fitness & Gym", category: "Fitness", tagline: "Peralatan latihan untuk rumah", art: "dumbbell", color: "#0B1B2A" },
  { name: "Basket", category: "Basket", tagline: "Main lebih percaya diri", art: "hoop", color: "#00121F" },
  { name: "Badminton", category: "Badminton", tagline: "Raket, kok, dan sepatu court", art: "racket", color: "#152A38" },
  { name: "Outdoor & Hiking", category: "Outdoor", tagline: "Siap untuk petualangan berikutnya", art: "tent", color: "#0D2030" },
  { name: "Renang", category: "Renang", tagline: "Perlengkapan air yang nyaman", art: "goggles", color: "#001724" },
  { name: "Sepeda", category: "Sepeda", tagline: "Aksesori ride harianmu", art: "bicycle", color: "#00060D" },
];

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  minutes: number;
  date: string;
  art: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "memilih-sepatu-lari", title: "Panduan Memilih Sepatu Lari yang Pas",
    excerpt: "Kenali tipe kaki, jarak lari, dan bantalan yang cocok sebelum membeli sepatu baru.",
    category: "Panduan Lari", minutes: 6, date: "12 November 2026", art: "shoe",
    body: [
      "Sepatu lari yang tepat tidak hanya soal tampilan. Yang paling penting adalah kecocokan antara bentuk kaki, gaya lari, dan permukaan lintasan yang kamu pakai.",
      "Mulai dari mengetahui tipe kaki. Jika lengkung kaki tinggi, pilih sepatu dengan bantalan merata dan bagian tengah yang tidak terlalu kaku. Untuk kaki datar, carilah sepatu dengan dukungan lengkung yang lebih tegas.",
      "Untuk lari harian di aspal, sepatu road dengan bantalan empuk memberi kenyamanan. Jika lintasan banyak bebatuan atau tanah, pilih sepatu trail dengan tapak yang lebih agresif.",
      "Coba sepatu pada siang atau sore hari saat kaki sedikit membengkak. Sisakan ruang sekitar satu sentimeter di depan jari dan pastikan tumit tidak terangkat saat melangkah.",
      "Terakhir, ganti sepatu setelah sekitar 500–800 kilometer pemakaian. Bantalan yang sudah padat bisa menambah risiko cedera pada lutut dan pergelangan.",
    ],
  },
  {
    slug: "ukuran-bola-sepak", title: "Ukuran Bola Sepak: Mana yang Harus Dipilih?",
    excerpt: "Perbedaan bola ukuran 3, 4, dan 5 untuk latihan anak sampai pertandingan dewasa.",
    category: "Panduan Sepak Bola", minutes: 4, date: "5 November 2026", art: "ball",
    body: [
      "Bola ukuran 5 adalah standar pertandingan dewasa, dengan lingkar sekitar 68–70 cm dan berat 410–450 gram.",
      "Bola ukuran 4 biasa dipakai anak usia 8–12 tahun, sementara ukuran 3 cocok untuk usia prasekolah atau latihan keterampilan dasar.",
      "Untuk futsal, bola ukuran 4 dengan pantulan lebih rendah memberi kontrol lebih baik di lapangan yang lebih kecil.",
      "Perhatikan juga bahan kulitnya. Bola berlapis PU lebih tahan aus untuk lapangan sintetis, sedangkan bola termal memiliki jahitan lebih sedikit sehingga lebih stabil saat terkena air.",
    ],
  },
  {
    slug: "latihan-rumah-tanpa-alat", title: "Latihan Kekuatan di Rumah Tanpa Alat Berat",
    excerpt: "Rangkaian sederhana push-up, squat, dan plank untuk menjaga konsistensi latihan.",
    category: "Fitness", minutes: 7, date: "28 Oktober 2026", art: "dumbbell",
    body: [
      "Konsistensi lebih penting daripada peralatan mahal. Dengan berat badan saja, kamu sudah bisa melatih seluruh kelompok otot utama.",
      "Mulai dengan tiga gerakan dasar: push-up untuk dada dan lengan, squat untuk kaki, serta plank untuk otot inti. Lakukan tiga rangkaian dengan 10–15 repetisi per gerakan.",
      "Tambahkan resistance band jika ingin menambah beban tanpa membeli dumbbell. Pita latihan mudah dibawa dan bisa dipakai untuk melatih punggung serta bahu.",
      "Jangan lupa pemanasan lima menit dan pendinginan. Latihan yang aman adalah latihan yang bisa kamu jalani terus-menerus.",
    ],
  },
  {
    slug: "rawat-raket-badminton", title: "Cara Merawat Raket agar Senar Lebih Awet",
    excerpt: "Tips menyimpan raket, mengganti grip, dan menjaga tegangan senar.",
    category: "Badminton", minutes: 5, date: "20 Oktober 2026", art: "racket",
    body: [
      "Senar raket akan kehilangan tegangan seiring pemakaian. Sebagai panduan, ganti senar setiap 1–2 bulan untuk pemain aktif.",
      "Simpan raket di tas berlapis saat tidak dipakai dan hindari menaruhnya di bawah barang berat. Perubahan suhu ekstrem juga bisa mempercepat kerusakan frame.",
      "Grip yang lembap membuat raket mudah terpeleset. Ganti grip ketika permukaannya sudah mulai licin, biasanya setiap 2–4 minggu.",
      "Jika frame terlihat retak, segera hentikan pemakaian. Kerusakan kecil pada karbon bisa melebar saat smash berikutnya.",
    ],
  },
  {
    slug: "persiapan-hiking-pertama", title: "Checklist Hiking Pertama yang Tidak Boleh Terlewat",
    excerpt: "Dari carrier dan sepatu sampai air minum, siapkan semuanya sebelum berangkat.",
    category: "Outdoor", minutes: 8, date: "14 Oktober 2026", art: "tent",
    body: [
      "Untuk pendakian pertama, pilih rute dengan tingkat kesulitan ringan dan waktu tempuh di bawah enam jam.",
      "Bawa carrier yang pas di punggung, jaket penahan angin, botol minum, lampu, serta perlengkapan pertolongan pertama. Coba pakai semuanya di rumah sebelum berangkat.",
      "Sepatu yang sudah terpakai jauh lebih aman daripada sepatu baru. Hindari membeli sepatu hiking tepat sebelum pendakian.",
      "Sampaikan rencana rute dan estimasi waktu pulang ke orang terdekat. Gunakan aplikasi peta offline karena sinyal tidak selalu tersedia.",
    ],
  },
  {
    slug: "panduan-ukuran-helm-sepeda", title: "Panduan Ukuran Helm Sepeda yang Aman",
    excerpt: "Cara mengukur kepala dan mengecek posisi helm sebelum bersepeda.",
    category: "Sepeda", minutes: 4, date: "2 Oktober 2026", art: "helmet",
    body: [
      "Ukur lingkar kepala dengan pita pengukur melintasi dahi sekitar dua sentimeter di atas alis.",
      "Helm yang pas duduk rata, tidak miring ke belakang, dan tidak bisa digeser dengan mudah. Tali harus membentuk huruf V di bawah telinga.",
      "Jika ragu di antara dua ukuran, pilih yang lebih kecil dan sesuaikan dengan talinya. Helm yang terlalu longgar tidak melindungi saat jatuh.",
      "Ganti helm setelah mengalami benturan, meski terlihat tidak rusak. Busa EPS dirancang untuk menyerap energi sekali pakai.",
    ],
  },
];

export type EventItem = {
  id: string;
  title: string;
  date: string;
  city: string;
  venue: string;
  category: string;
  participants: number;
  capacity: number;
  fee: number;
  description: string;
};

export const events: EventItem[] = [
  { id: "cgi-run-5k", title: "CGI Sports Fun Run 5K", date: "Sabtu, 12 Desember 2026", city: "Bandung", venue: "Gedung Sate", category: "Lari", participants: 842, capacity: 1000, fee: 75000, description: "Lari santai 5 km untuk semua usia dengan merchandise eksklusif dan sesi pemanasan bersama pelatih." },
  { id: "futsal-night", title: "Futsal Night Challenge", date: "Jumat, 18 Desember 2026", city: "Jakarta", venue: "Lapangan Senayan", category: "Sepak Bola", participants: 96, capacity: 128, fee: 50000, description: "Turnamen futsal amatir enam tim dengan format knockout dan hadiah voucher belanja." },
  { id: "yoga-sunrise", title: "Sunrise Yoga & Coffee", date: "Minggu, 10 Januari 2027", city: "Yogyakarta", venue: "Taman Krida", category: "Fitness", participants: 120, capacity: 200, fee: 35000, description: "Sesi yoga pagi selama 60 menit dilanjutkan kopi dan diskusi sehat bersama komunitas." },
  { id: "badminton-clinic", title: "Badminton Skill Clinic", date: "Sabtu, 23 Januari 2027", city: "Surabaya", venue: "GOR Tambaksari", category: "Badminton", participants: 54, capacity: 80, fee: 60000, description: "Klinik teknik smash dan footwork bersama pelatih bersertifikat, terbuka untuk pemula." },
  { id: "bike-tour", title: "CGI Ride City Tour", date: "Minggu, 7 Februari 2027", city: "Semarang", venue: "Taman Diponegoro", category: "Sepeda", participants: 210, capacity: 300, fee: 0, description: "Bersepeda santai 12 km keliling kota, lengkap dengan pos minum dan foto bersama." },
];

export type Testimonial = { name: string; city: string; sport: string; rating: number; text: string };

export const testimonials: Testimonial[] = [
  { name: "Rizky Pratama", city: "Bandung", sport: "Lari", rating: 5, text: "Sepatu SpeedRunner 2 nyaman dipakai untuk lari 10 km. Pengiriman cepat dan packing rapi." },
  { name: "Nadia Putri", city: "Jakarta", sport: "Fitness", rating: 5, text: "Matras yoga dan resistance band-nya sesuai deskripsi. Sekarang latihan di rumah jauh lebih mudah." },
  { name: "Bagas Wicaksono", city: "Surabaya", sport: "Sepak Bola", rating: 4, text: "Bola Pro Match 5 punya pantulan yang konsisten. Harga oke untuk latihan klub." },
  { name: "Salsa Amelia", city: "Yogyakarta", sport: "Renang", rating: 5, text: "Kacamata renangnya tidak berembun dan talinya tidak meninggalkan bekas." },
  { name: "Fajar Nugroho", city: "Semarang", sport: "Sepeda", rating: 5, text: "Helm Aero ringan dan lubang anginnya cukup banyak. Pas banget buat ride harian." },
  { name: "Dewi Anggraini", city: "Denpasar", sport: "Outdoor", rating: 4, text: "Carrier 45 L muat untuk pendakian dua hari. Kompartemen bawahnya sangat membantu." },
];

export type BrandProfile = { name: string; tagline: string; color: string; focus: string };

export const brandProfiles: BrandProfile[] = [
  { name: "CGI Active", tagline: "Perlengkapan lapangan dan lari harian", color: "#010B16", focus: "Sepak Bola · Lari · Basket · Badminton" },
  { name: "CGI Strength", tagline: "Latihan kekuatan yang praktis di rumah", color: "#122433", focus: "Fitness · Aksesoris" },
  { name: "CGI Outdoor", tagline: "Dukung petualangan berikutnya", color: "#0D2030", focus: "Outdoor · Hiking" },
  { name: "CGI Aqua", tagline: "Nyaman di dalam air", color: "#001724", focus: "Renang" },
  { name: "CGI Ride", tagline: "Aksesori bersepeda untuk setiap perjalanan", color: "#152A38", focus: "Sepeda" },
  { name: "CGI Sports", tagline: "Peralatan inti untuk semua olahraga", color: "#00060D", focus: "Semua kategori" },
];

export const siteStats = [
  { value: "49", label: "Produk pilihan" },
  { value: "9", label: "Kategori olahraga" },
  { value: "24k+", label: "Pelanggan aktif" },
  { value: "34", label: "Kota tujuan" },
];
