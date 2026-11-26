import { categories, products } from "./products";

export type Review = {
  id: string;
  productSlug: string;
  name: string;
  city?: string;
  rating: number;
  variant?: string;
  text: string;
  date: string;
  reply?: string;
  active?: string;
  userId?: string;
  verified?: boolean;
};

const avg = (nums: number[]) => (nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0);
const sinceYear = 2021;

export const store = {
  name: "CGI Sports",
  handle: "cgisports",
  verified: true,
  since: String(sinceYear),
  location: "Bandung, Jawa Barat",
  // Statistik di bawah dihitung dari katalog produk (bukan angka rekaan).
  rating: avg(products.map((p) => p.rating)),
  productCount: products.length,
  itemsSold: products.reduce((n, p) => n + p.sold, 0),
  joined: `${new Date().getFullYear() - sinceYear} tahun lalu`,
  categories: [...categories],
  desc: "Toko perlengkapan olahraga untuk lari, fitness, sepak bola, badminton, basket, renang, dan outdoor. Produk dipilih dari merek tepercaya, dicek satu per satu, lalu dikirim ke seluruh Indonesia.",
};

export const seedReviews: Review[] = [
  { id: "seed-r1", productSlug: "sepatu-futsal-cgi-fly-1", name: "Rangga Pratama", city: "Bandung", rating: 5, variant: "42", text: "Solnya pakai di lapangan futsal lumayan awet, grip bagus waktu gerak menyamping. Bantalan tumitnya juga nyaman buat main dua jam.", date: "18 Nov 2026", verified: true, active: "Dipakai 3 minggu" },
  { id: "seed-r2", productSlug: "sepatu-futsal-cgi-fly-1", name: "Dimas Saputra", city: "Jakarta", rating: 4, variant: "41", text: "Sepatunya ringan dan sesuai foto. Awalnya agak kaku, tapi setelah dipakai tiga kali mulai enak. Pengiriman cepat.", date: "9 Nov 2026", verified: true, reply: "Terima kasih mas Dimas! Kami kirim tambahan kaos kaki anti-slip untuk next order.", active: "Dipakai 2 minggu" },
  { id: "seed-r3", productSlug: "sepatu-futsal-cgi-fly-1", name: "Fajar Nugroho", city: "Semarang", rating: 5, variant: "43", text: "Sudah langganan beli di sini. Kualitas tetap konsisten, dus aman, dan resinya jelas. Recommended buat yang main futsal rutin.", date: "28 Okt 2026", verified: true },
  { id: "seed-r4", productSlug: "sepatu-lari-cgi-speedrunner-2", name: "Nadia Putri", city: "Yogyakarta", rating: 5, variant: "39", text: "Buat lari 10 km ringan banget, nggak bikin kaki panas. Upper-nya ngikutin bentuk kaki setelah beberapa kali pakai.", date: "21 Nov 2026", verified: true, active: "Dipakai 5 kali lari" },
  { id: "seed-r5", productSlug: "sepatu-lari-cgi-speedrunner-2", name: "Arif Wibowo", city: "Malang", rating: 5, variant: "41", text: "Sesuai deskripsi, sol empuk tapi tetap responsif. Saya pakai untuk interval dan tempo, nyaman.", date: "4 Nov 2026", verified: true },
  { id: "seed-r6", productSlug: "sepatu-lari-cgi-speedrunner-2", name: "Sinta Maharani", city: "Surabaya", rating: 4, variant: "38", text: "Warnanya bagus dan ringan. Saya kasih 4 bintang karena box-nya sedikit penyok, tapi produknya aman.", date: "17 Okt 2026", verified: true, reply: "Maaf kak, kemasannya kami perbaiki. Terima kasih sudah memberi masukan." },
  { id: "seed-r7", productSlug: "raket-badminton-cgi-carbon-900", name: "Bagas Prakoso", city: "Bandung", rating: 5, variant: "4U", text: "Head-heavy-nya pas buat smash, senar bawaan juga sudah enak. Grip tidak licin meski main tiga game berturut.", date: "15 Nov 2026", verified: true, active: "Dipakai 1 bulan" },
  { id: "seed-r8", productSlug: "raket-badminton-cgi-carbon-900", name: "Rina Oktaviani", city: "Denpasar", rating: 4, variant: "4U", text: "Raket ringan dan finishing rapi. Cuma saja saya perlu ganti grip karena preferensi pribadi.", date: "2 Nov 2026", verified: true },
  { id: "seed-r9", productSlug: "dumbbell-adjustable-10kg", name: "Yoga Firmansyah", city: "Bekasi", rating: 5, variant: "10 kg", text: "Praktis buat latihan di rumah. Rentang beban bisa diatur, kunci pengaman terasa solid, dan nggak bikin lantai tergores.", date: "12 Nov 2026", verified: true },
  { id: "seed-r10", productSlug: "dumbbell-adjustable-10kg", name: "Maya Kartika", city: "Tangerang", rating: 4, variant: "10 kg", text: "Kualitas oke untuk pemula. Sedikit berat di pengiriman, tapi sesuai berat yang diiklankan.", date: "25 Okt 2026", verified: true },
  { id: "seed-r11", productSlug: "matras-yoga-tpe-8mm", name: "Putri Alya", city: "Bandung", rating: 5, variant: "8 mm", text: "Bantalan cukup tebal buat lantai keramik, tidak licin, dan mudah digulung. Aroma baru juga cepat hilang.", date: "7 Nov 2026", verified: true },
  { id: "seed-r12", productSlug: "botol-minum-lari-750", name: "Rizky Aditya", city: "Medan", rating: 3, variant: "750 ml", text: "Kapasitasnya pas dan tutupnya anti-tetes. Cuma dot minumnya agak kaku di hari pertama.", date: "19 Okt 2026", verified: true, reply: "Terima kasih kak! Kami sudah catat masukan untuk batch berikutnya." },
  { id: "seed-r13", productSlug: "bola-sepak-cgi-pro-match", name: "Ilham Maulana", city: "Palembang", rating: 5, variant: "Size 5", text: "Bola dengan pantulan konsisten, jahitan rapi, dan tidak berat saat dipukul. Dipakai latihan klub tiga kali seminggu.", date: "16 Nov 2026", verified: true, active: "Dipakai 1 bulan" },
  { id: "seed-r14", productSlug: "bola-sepak-cgi-pro-match", name: "Aditya Pranata", city: "Bandung", rating: 4, variant: "Size 5", text: "Kualitas oke untuk harga sekian. Inflasi pertama perlu sabar, setelah itu bentuknya stabil.", date: "30 Okt 2026", verified: true },
  { id: "seed-r15", productSlug: "bola-basket-cgi-indoor-7", name: "Kevin Suryana", city: "Jakarta", rating: 5, variant: "Size 7", text: "Grip-nya enak meski tangan sedikit berkeringat. Cocok buat latihan indoor.", date: "13 Nov 2026", verified: true },
  { id: "seed-r16", productSlug: "bola-basket-cgi-indoor-7", name: "Bima Ramadhan", city: "Depok", rating: 4, variant: "Size 7", text: "Sesuai foto, warna tidak mudah kusam. Cuma saya harapkan pompa mini ikut dikirim.", date: "22 Okt 2026", verified: true, reply: "Masukan kami catat, kak. Pompa mini sudah kami tambahkan untuk paket berikutnya." },
  { id: "seed-r17", productSlug: "tas-gym-cgi-duffle-30", name: "Raka Ananda", city: "Surabaya", rating: 5, variant: "30 L", text: "Muat sepatu, baju, dan botol. Kompartemen basahnya sangat membantu setelah latihan.", date: "10 Nov 2026", verified: true },
  { id: "seed-r18", productSlug: "tas-gym-cgi-duffle-30", name: "Tania Wulandari", city: "Malang", rating: 4, variant: "30 L", text: "Bahannya tebal dan talinya kuat. Resleting bagian depan agak keras di awal.", date: "1 Nov 2026", verified: true },
  { id: "seed-r19", productSlug: "sepatu-basket-cgi-air-court", name: "Reza Firmansyah", city: "Bandung", rating: 5, variant: "42", text: "Bantalan tumitnya empuk buat lompat, tapi tetap stabil saat pivot. Desainnya juga keren.", date: "20 Nov 2026", verified: true, active: "Dipakai 2 minggu" },
  { id: "seed-r20", productSlug: "sepatu-basket-cgi-air-court", name: "Gilang Perdana", city: "Bogor", rating: 4, variant: "43", text: "Nyaman untuk main outdoor. Saya kasih 4 karena upper-nya agak panas setelah main lama.", date: "6 Nov 2026", verified: true },
  { id: "seed-r21", productSlug: "sepatu-trail-cgi-ridge", name: "Ayu Lestari", city: "Yogyakarta", rating: 5, variant: "39", text: "Solnya menggigit waktu tanah basah. Sudah saya bawa pendakian ringan dan tetap nyaman.", date: "11 Nov 2026", verified: true },
  { id: "seed-r22", productSlug: "sepatu-trail-cgi-ridge", name: "Dwi Handoko", city: "Semarang", rating: 4, variant: "41", text: "Perlindungan jempol bagus. Cuma perlu break-in sekitar dua pemakaian sebelum benar-benar enak.", date: "24 Okt 2026", verified: true },
  { id: "seed-r23", productSlug: "kaus-kaki-futsal-antislip", name: "Salman Alfarizi", city: "Medan", rating: 5, variant: "39-42", text: "Karet bawahnya benar-benar membantu cengkeraman di lantai. Harga segini worth it.", date: "5 Nov 2026", verified: true },
  { id: "seed-r24", productSlug: "kaus-kaki-futsal-antislip", name: "Alif Ramadani", city: "Padang", rating: 4, variant: "43-46", text: "Bahan tidak gampang bau dan jahitannya rapi. Saya beli dua pasang sekalian.", date: "18 Okt 2026", verified: true },
];

export function ratingSummary(list: Review[]) {
  const total = list.length;
  const avgVal = total ? list.reduce((n, x) => n + x.rating, 0) / total : 0;
  const stars = [5, 4, 3, 2, 1].map((s) => ({ star: s, count: list.filter((x) => x.rating === s).length }));
  const recommend = total ? Math.round((list.filter((x) => x.rating >= 4).length / total) * 100) : 0;
  const verified = list.filter((x) => x.verified).length;
  return { total, avg: avgVal, stars, recommend, verified };
}