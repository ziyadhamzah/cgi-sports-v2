import { products } from "./products";

export type ServiceItem = {
  title: string;
  desc: string;
  image: string;
  href: string;
  tag: string;
};

export const services: ServiceItem[] = [
  { title: "Booking lapangan", desc: "Pesan lapangan futsal, basket, dan badminton dekatmu dalam beberapa klik.", image: "/images/services/booking-lapangan.jpg", href: "/event", tag: "Komunitas" },
  { title: "Personal trainer", desc: "Latihan bersama pelatih bersertifikat yang disesuaikan dengan targetmu.", image: "/images/services/personal-trainer.jpg", href: "/chat", tag: "Latihan" },
  { title: "Service raket", desc: "Ganti senar, grip, dan perbaiki raket supaya performanya kembali maksimal.", image: "/images/services/service-raket.jpg", href: "/chat", tag: "Perawatan" },
  { title: "Servis sepatu", desc: "Bersihkan, ganti outsole, dan rawat sepatu olahraga favoritmu.", image: "/images/services/servis-sepatu.jpg", href: "/chat", tag: "Perawatan" },
];

export type Bundle = {
  title: string;
  subtitle: string;
  items: string[];
  price: number;
  normal: number;
  image: string;
  href: string;
  tone: string;
};

export const bundles: Bundle[] = [
  {
    title: "Starter Lari",
    subtitle: "Semua yang kamu butuhkan untuk mulai lari",
    items: ["Sepatu lari", "Kaos dry-fit", "Botol 750 ml"],
    price: 749000, normal: 857000,
    image: "/products/sepatu-lari-lightweight.jpg", href: "/products?kategori=Lari", tone: "#010B16",
  },
  {
    title: "Paket Gym Rumah",
    subtitle: "Latihan kekuatan tanpa perlu keluar rumah",
    items: ["Dumbbell adjustable", "Matras yoga", "Resistance band"],
    price: 749000, normal: 797000,
    image: "/products/dumbbell-adjustable-20kg.jpg", href: "/products?kategori=Fitness", tone: "#122433",
  },
  {
    title: "Kit Badminton",
    subtitle: "Siap main langsung dari hari pertama",
    items: ["Raket karbon", "Kok 12 pcs", "Sepatu court"],
    price: 999000, normal: 1247000,
    image: "/products/raket-badminton-carbon-pro.jpg", href: "/products?kategori=Badminton", tone: "#0D2030",
  },
];

export type Curator = {
  name: string;
  focus: string;
  products: number;
  rating: number;
  image: string;
};

const countCategory = (...names: string[]) => products.filter((p) => names.includes(p.category)).length;

export const curators: Curator[] = [
  { name: "CGI Official Store", focus: "Semua kategori", products: products.length, rating: 4.9, image: "/images/sellers/cgi-official-store.jpg" },
  { name: "Home Gym Corner", focus: "Fitness & gym", products: countCategory("Fitness"), rating: 4.8, image: "/images/sellers/home-gym-corner.jpg" },
  { name: "Raket & Rekan", focus: "Badminton", products: countCategory("Badminton"), rating: 4.9, image: "/images/sellers/raket-dan-rekan.jpg" },
  { name: "Trail & Camp", focus: "Outdoor & hiking", products: countCategory("Outdoor"), rating: 4.7, image: "/images/sellers/trail-and-camp.jpg" },
];

export const homeFaqs = [
  { q: "Bagaimana cara memilih ukuran sepatu?", a: "Ukur panjang kaki dari tumit sampai jari terpanjang, lalu cocokkan dengan tabel ukuran di halaman Panduan. Jika ragu, pilih satu ukuran di atas ukuran harianmu." },
  { q: "Berapa lama pesanan sampai?", a: "Pesanan diproses 1 hari kerja. Estimasi pengiriman 2–4 hari (Reguler), 4–7 hari (Ekonomi), atau hari ini untuk Same Day di Jabodetabek." },
  { q: "Apakah produk di CGI Sports original?", a: "Ya. Semua produk berasal dari merek resmi atau distributor terverifikasi dan diperiksa sebelum dikemas." },
  { q: "Boleh retur jika ukuran tidak cocok?", a: "Boleh dalam 2×24 jam setelah diterima, selama produk belum dipakai dan label masih utuh. Ajukan melalui halaman Bantuan." },
  { q: "Metode pembayaran apa saja?", a: "QRIS, transfer bank (BCA, BRI, BNI, Mandiri), dan e-wallet (GoPay, OVO, DANA, ShopeePay). Pembayaran pada demo ini disimulasikan." },
];
