export type Variant = { id: string; label: string };
export type Product = {
  id: string; slug: string; name: string; price: number; basePrice: number;
  category: string; brand: string; description: string; tone: string; art: string;
  rating: number; stock: number; sold: number; image?: string; variants?: Variant[];
};

export const categories = [
  "Sepak Bola", "Lari", "Fitness", "Basket", "Badminton",
  "Outdoor", "Renang", "Sepeda", "Aksesoris",
] as const;

const sizes = (...labels: string[]): Variant[] => labels.map((label) => ({ id: label.toLowerCase().replace(/\s+/g, "-"), label }));

const item = (
  id: number, slug: string, name: string, category: string, brand: string,
  price: number, basePrice: number, tone: string, art: string,
  rating: number, stock: number, sold: number, description: string,
  variants?: Variant[],
): Product => ({
  id: `p${id}`, slug, name, price, basePrice, category, brand, tone, art,
  rating, stock, sold, description, variants,
});

const catalog: Product[] = [
  item(1, "sepatu-futsal-cgi-fly-1", "Sepatu Futsal CGI Fly 1", "Sepak Bola", "CGI Active", 349000, 449000, "#1D4ED8", "shoe", 4.8, 24, 1840, "Sepatu futsal ringan dengan upper knit yang mengikuti bentuk kaki dan outsole karet anti-slip untuk perpindahan cepat di lapangan.", sizes("39", "40", "41", "42", "43")),
  item(2, "bola-sepak-cgi-pro-match", "Bola Sepak CGI Pro Match 5", "Sepak Bola", "CGI Active", 289000, 369000, "#E8E8E8", "ball", 4.7, 31, 1260, "Bola ukuran 5 dengan panel termal dan lapisan PU tahan aus. Cocok untuk latihan klub dan pertandingan amatir."),
  item(3, "kaos-tim-cgi-home", "Kaos Tim CGI Home", "Sepak Bola", "CGI Active", 199000, 259000, "#1557E7", "jersey", 4.6, 58, 2130, "Kaos tim berbahan polyester breathable dengan sablon tim dan potongan atletik. Tersedia dalam empat ukuran.", sizes("S", "M", "L", "XL")),
  item(4, "celana-sepak-bola-cgi", "Celana Pendek Sepak Bola CGI", "Sepak Bola", "CGI Active", 149000, 199000, "#111827", "shorts", 4.5, 66, 980, "Celana pendek ringan dengan karet pinggang dan dua saku. Hem anti-iris agar nyaman saat berlari."),
  item(5, "kaus-kaki-futsal-antislip", "Kaus Kaki Futsal Anti-Slip (3 pcs)", "Sepak Bola", "CGI Active", 89000, 119000, "#334155", "socks", 4.6, 74, 1520, "Tiga pasang kaus kaki futsal dengan bantalan tumit dan lapisan karet di telapak untuk cengkeraman ekstra."),
  item(6, "pelindung-tubuh-futsal-cgi", "Pelindung Tubuh Futsal CGI", "Sepak Bola", "CGI Active", 179000, 229000, "#475569", "gear", 4.7, 22, 640, "Pelindung dada dan punggung berbahan busa berdensitas tinggi dengan jaring ventilasi, ringan dipakai saat duel."),

  item(7, "sepatu-lari-cgi-speedrunner-2", "Sepatu Lari CGI SpeedRunner 2", "Lari", "CGI Active", 599000, 799000, "#2563EB", "shoe", 4.9, 18, 2310, "Sepatu lari harian dengan bantalan busah responsif dan upper mesh berongga. Stabil untuk lintasan aspal maupun treadmill.", sizes("39", "40", "41", "42", "43", "44")),
  item(8, "sepatu-trail-cgi-ridge", "Sepatu Trail CGI Ridge", "Lari", "CGI Active", 679000, 849000, "#166534", "shoe", 4.8, 12, 870, "Outsole agresif dengan tapak 5 mm untuk medan bebatuan. Pelindung jempol dan kain ripstop menahan gesekan.", sizes("40", "41", "42", "43")),
  item(9, "kaos-lari-dry-fit-cgi", "Kaos Lari Dry-Fit CGI", "Lari", "CGI Active", 159000, 219000, "#0EA5E9", "jersey", 4.7, 80, 1960, "Kaos lari quick-dry dengan jahitan flatlock dan panel reflektif untuk visibilitas saat lari malam.", sizes("S", "M", "L", "XL")),
  item(10, "celana-lari-compression-cgi", "Celana Lari Compression CGI", "Lari", "CGI Active", 189000, 249000, "#1F2937", "shorts", 4.6, 52, 1140, "Celana kompresi dengan kantong ponsel di samping dan karet pinggang lebar. Mendukung otot saat lari jarak jauh.", sizes("S", "M", "L", "XL")),
  item(11, "jam-gps-lari-cgi-pulse", "Jam GPS Lari CGI Pulse", "Lari", "CGI Sports", 1299000, 1599000, "#0F172A", "watch", 4.9, 9, 430, "Jam olahraga dengan GPS bawaan, pengukur detak jantung, dan baterai hingga 12 hari. Tahan air hingga 5 ATM."),
  item(12, "botol-minum-lari-750", "Botol Minum Lari 750 ml", "Lari", "CGI Active", 99000, 139000, "#0891B2", "bottle", 4.5, 90, 1420, "Botol soft flask 750 ml yang bisa dilipat, mudah dimasukkan ke sabuk lari, dan dilengkapi tutup gigitan."),

  item(13, "dumbbell-adjustable-10kg", "Dumbbell Set 10 kg Adjustable", "Fitness", "CGI Strength", 449000, 599000, "#334155", "dumbbell", 4.8, 20, 1180, "Satu set dumbbell yang bisa diatur dari 2,5 sampai 10 kg per buah. Pelat baja dengan lapisan anti-karat."),
  item(14, "matras-yoga-tpe-8mm", "Matras Yoga TPE 8 mm", "Fitness", "CGI Strength", 219000, 299000, "#7C3AED", "mat", 4.7, 42, 1640, "Matras yoga TPE tebal 8 mm dengan permukaan anti-slip dan garis panduan pose. Ringan dan mudah digulung.", sizes("Ungu", "Biru", "Hijau")),
  item(15, "resistance-band-set-5", "Resistance Band Set (5 pcs)", "Fitness", "CGI Strength", 129000, 169000, "#DB2777", "band", 4.6, 68, 1320, "Lima pita latihan dengan tingkat resistensi berbeda, cocok untuk melatih lengan, kaki, dan inti tubuh di rumah."),
  item(16, "papan-push-up-premium", "Papan Push-Up Premium", "Fitness", "CGI Strength", 149000, 199000, "#1E293B", "pushup", 4.7, 36, 920, "Papan push-up kayu dengan gagang empuk dan empat bantalan anti-slip. Melatih dada dan lengan dengan posisi stabil."),
  item(17, "kettlebell-12kg", "Kettlebell 12 kg", "Fitness", "CGI Strength", 359000, 459000, "#111827", "kettlebell", 4.8, 15, 610, "Kettlebell besi cor berlapis bubuk dengan pegangan lebar dan dasar rata agar aman diletakkan.", sizes("8 kg", "12 kg", "16 kg")),
  item(18, "tank-top-gym-cgi", "Tank Top Gym CGI", "Fitness", "CGI Strength", 119000, 159000, "#0F766E", "jersey", 4.5, 72, 1480, "Tank top potongan atletik dari kain quick-dry. Fabrik ringan dan tidak menempel saat berkeringat.", sizes("S", "M", "L", "XL")),

  item(19, "bola-basket-cgi-indoor-7", "Bola Basket CGI Indoor 7", "Basket", "CGI Active", 329000, 419000, "#C2410C", "ball", 4.8, 26, 1340, "Bola basket ukuran 7 dengan permukaan mikrofiber yang memberi cengkeraman baik dan pantulan konsisten di dalam ruangan."),
  item(20, "sepatu-basket-cgi-air-court", "Sepatu Basket CGI Air Court", "Basket", "CGI Active", 749000, 949000, "#B91C1C", "shoe", 4.9, 11, 760, "Sepatu basket dengan bantalan udara di tumit, outsole herringbone, dan collar empuk untuk menahan pergelangan.", sizes("40", "41", "42", "43", "44")),
  item(21, "kaos-basket-oversized", "Kaos Basket Oversized", "Basket", "CGI Active", 179000, 239000, "#7F1D1D", "jersey", 4.6, 54, 890, "Kaos basket lengan pendek dengan potongan longgar dan sablon nomor di punggung. Bahan katun-polyester."),
  item(22, "pelindung-pergelangan-2", "Pelindung Pergelangan (2 pcs)", "Basket", "CGI Active", 99000, 129000, "#64748B", "gear", 4.5, 88, 1050, "Sepasang wristband neoprene yang memberi dukungan dan menyerap keringat saat menembak atau menggiring."),
  item(23, "jaring-ring-basket-portable", "Jaring Ring Basket Portable", "Basket", "CGI Sports", 299000, 399000, "#EA580C", "hoop", 4.4, 14, 380, "Ring basket portabel dengan jaring nilon dan penjepit tiang. Mudah dipasang untuk latihan di halaman."),

  item(24, "raket-badminton-cgi-carbon-900", "Raket Badminton CGI Carbon 900", "Badminton", "CGI Active", 649000, 849000, "#1D4ED8", "racket", 4.9, 16, 1120, "Raket karbon grafit ringan dengan keseimbangan head-heavy untuk smash bertenaga. Sudah termasuk senar dan grip."),
  item(25, "raket-badminton-cgi-lite-500", "Raket Badminton CGI Lite 500", "Badminton", "CGI Active", 399000, 529000, "#2563EB", "racket", 4.7, 30, 940, "Raket entry-level yang ringan dan mudah dikendalikan, cocok untuk pemula dan latihan kontrol."),
  item(26, "kok-bulu-ayam-12", "Kok Bulu Ayam (12 pcs)", "Badminton", "CGI Active", 139000, 179000, "#F8FAFC", "shuttle", 4.6, 64, 2080, "Dua belas kok bulu ayam dengan pita karet kuat dan penerbangan stabil untuk latihan maupun pertandingan."),
  item(27, "sepatu-badminton-cgi-court", "Sepatu Badminton CGI Court", "Badminton", "CGI Active", 459000, 599000, "#0F172A", "shoe", 4.8, 21, 780, "Sepatu lapangan dengan sol karet non-marking, bantalan tumit, dan upper yang kuat untuk gerakan menyamping.", sizes("39", "40", "41", "42", "43")),
  item(28, "tas-raket-badminton", "Tas Raket Badminton", "Badminton", "CGI Active", 219000, 289000, "#1E3A8A", "bag", 4.5, 38, 660, "Tas raket berkapasitas dua batang dengan kompartemen sepatu dan tali bahu empuk."),

  item(29, "tenda-kemah-cgi-camp-2", "Tenda Kemah CGI Camp 2", "Outdoor", "CGI Outdoor", 899000, 1199000, "#15803D", "tent", 4.8, 8, 290, "Tenda dua orang dengan rangka aluminium, flysheet anti-air 3000 mm, dan jendela ventilasi di kedua sisi."),
  item(30, "carrier-hiking-45l", "Carrier Hiking 45 L", "Outdoor", "CGI Outdoor", 459000, 599000, "#166534", "backpack", 4.7, 19, 520, "Tas Gunung 45 liter dengan sandaran berbusa, sabuk pinggang, dan penutup hujan bawaan.", sizes("Hijau", "Hitam", "Coklat")),
  item(31, "kompor-portable-outdoor", "Kompor Portable Outdoor", "Outdoor", "CGI Outdoor", 279000, 359000, "#52525B", "stove", 4.6, 27, 410, "Kompor gas portabel dengan sistem piezo dan pengatur api presisi. Termasuk kotak penyimpanan keras."),
  item(32, "lampu-headlamp-led", "Lampu Headlamp LED", "Outdoor", "CGI Outdoor", 129000, 179000, "#EAB308", "light", 4.5, 56, 730, "Headlamp LED dengan tiga mode cahaya dan baterai isi ulang. Tahan percikan air untuk aktivitas malam."),
  item(33, "jaket-windbreaker-cgi", "Jaket Windbreaker CGI", "Outdoor", "CGI Outdoor", 299000, 399000, "#0369A1", "jacket", 4.7, 34, 860, "Jaket ringan penahan angin dengan lapisan dalam mesh dan hood bisa disimpan di saku.", sizes("S", "M", "L", "XL")),
  item(34, "botol-termos-1l", "Botol Termos 1 L", "Outdoor", "CGI Outdoor", 159000, 209000, "#0F766E", "bottle", 4.6, 48, 690, "Botol stainless berlapis vakum yang menjaga minuman hangat 12 jam atau dingin 24 jam."),

  item(35, "kacamata-renang-antifog", "Kacamata Renang Anti-Fog", "Renang", "CGI Aqua", 119000, 159000, "#0891B2", "goggles", 4.7, 62, 1710, "Kacamata renang dengan lensa anti-kabut, pelindung UV, dan tali silikon yang bisa disesuaikan."),
  item(36, "baju-renang-pria-wave", "Baju Renang Pria CGI Wave", "Renang", "CGI Aqua", 189000, 249000, "#1D4ED8", "swimwear", 4.6, 44, 970, "Celana renang pria cepat kering dengan lapisan dalam dan pinggang elastis nyaman.", sizes("S", "M", "L", "XL")),
  item(37, "baju-renang-wanita-dive", "Baju Renang Wanita CGI Dive", "Renang", "CGI Aqua", 239000, 319000, "#7C3AED", "swimwear", 4.8, 28, 840, "Baju renang satu potong dengan potongan atletik dan kain tahan klorin untuk pemakaian rutin.", sizes("S", "M", "L", "XL")),
  item(38, "topi-renang-5pcs", "Topi Renang (5 pcs)", "Renang", "CGI Aqua", 79000, 99000, "#334155", "cap", 4.5, 70, 1230, "Lima topi renang silikon elastis yang melindungi rambut dan mengurangi gesekan di air."),
  item(39, "handuk-mikrofiber-renang", "Handuk Microfiber Renang", "Renang", "CGI Aqua", 99000, 139000, "#38BDF8", "towel", 4.6, 54, 760, "Handuk microfiber super menyerap dan cepat kering, ukuran 70×140 cm, lengkap dengan kantong jinjing."),

  item(40, "helm-sepeda-cgi-aero", "Helm Sepeda CGI Aero", "Sepeda", "CGI Ride", 199000, 269000, "#DC2626", "helmet", 4.8, 35, 1390, "Helm sepeda dengan 18 lubang angin, busa EPS, dan tali pengunci yang bisa disetel.", sizes("S", "M", "L")),
  item(41, "sepeda-lipat-cgi-fold-16", "Sepeda Lipat CGI Fold 16", "Sepeda", "CGI Ride", 2899000, 3499000, "#1E40AF", "bicycle", 4.9, 6, 210, "Sepeda lipat 16 inci dengan rangka aluminium, 7 percepatan, dan rem cakram depan-belakang."),
  item(42, "lampu-depan-sepeda-led", "Lampu Depan Sepeda LED", "Sepeda", "CGI Ride", 89000, 119000, "#F59E0B", "light", 4.5, 82, 1080, "Lampu depan LED dengan tiga mode dan baterai isi ulang USB. Mudah dipasang tanpa alat."),
  item(43, "sarung-tangan-sepeda", "Sarung Tangan Sepeda", "Sepeda", "CGI Ride", 99000, 129000, "#111827", "gloves", 4.6, 60, 690, "Sarung tangan setengah jari dengan bantalan gel di telapak untuk mengurangi getaran saat bersepeda.", sizes("M", "L", "XL")),
  item(44, "botol-sepeda-600ml", "Botol Sepeda 600 ml", "Sepeda", "CGI Ride", 79000, 109000, "#0EA5E9", "bottle", 4.4, 96, 1340, "Botol minum 600 ml dengan tutup push-pull dan badan eggnog yang pas di rak sepeda."),

  item(45, "tas-gym-cgi-duffle-30", "Tas Gym CGI Duffle 30 L", "Aksesoris", "CGI Sports", 279000, 359000, "#1F2937", "bag", 4.7, 33, 1020, "Tas gym 30 liter dengan kompartemen sepatu terpisah, saku basah, dan tali bahu empuk."),
  item(46, "tumbler-stainless-700ml", "Tumbler Stainless 700 ml", "Aksesoris", "CGI Sports", 149000, 199000, "#0F766E", "bottle", 4.8, 58, 1880, "Tumbler stainless dua lapis dengan sedotan dan tutup anti-tumpah. Menjaga suhu hingga 12 jam.", sizes("Biru", "Hitam", "Putih")),
  item(47, "skipping-rope-speed", "Skipping Rope Speed", "Aksesoris", "CGI Strength", 69000, 89000, "#DB2777", "rope", 4.6, 94, 2240, "Tali skipping ringan dengan bantalan bola di gagang sehingga putarannya cepat dan mulus."),
  item(48, "topi-olahraga-cgi", "Topi Olahraga CGI", "Aksesoris", "CGI Sports", 99000, 139000, "#1557E7", "cap", 4.5, 76, 830, "Topi olahraga berbahan ringan dengan panel ventilasi dan sablon CGI Sports di depan.", sizes("Hitam", "Biru", "Abu")),
  item(49, "sabuk-angkat-beban-cgi-lift", "Sabuk Angkat Beban CGI Lift", "Aksesoris", "CGI Strength", 189000, 249000, "#1E293B", "gear", 4.7, 41, 720, "Sabuk angkat beban berbahan neoprena tebal dengan pengunci logam dan jahitan reinforced untuk angkatan berat.", sizes("S", "M", "L", "XL")),
];

const productPhotos: Record<string, string> = {
  "sepatu-futsal-cgi-fly-1": "sepatu-futsal-indoor.jpg",
  "bola-sepak-cgi-pro-match": "bola-sepak-match-grade.jpg",
  "kaos-tim-cgi-home": "kaus-tim-sepak-bola.jpg",
  "sepatu-lari-cgi-speedrunner-2": "sepatu-lari-lightweight.jpg",
  "sepatu-trail-cgi-ridge": "sepatu-trail-grip-pro.jpg",
  "kaos-lari-dry-fit-cgi": "jersey-training-breathable.jpg",
  "jam-gps-lari-cgi-pulse": "jam-tangan-gps-running.jpg",
  "botol-minum-lari-750": "botol-minum-sport-750ml.jpg",
  "dumbbell-adjustable-10kg": "dumbbell-adjustable-20kg.jpg",
  "matras-yoga-tpe-8mm": "matras-yoga-anti-slip.jpg",
  "resistance-band-set-5": "resistance-band-set-5-level.jpg",
  "kettlebell-12kg": "kettlebell-cast-iron-12kg.jpg",
  "tank-top-gym-cgi": "jersey-training-breathable.jpg",
  "bola-basket-cgi-indoor-7": "bola-basket-outdoor-grip.jpg",
  "sepatu-basket-cgi-air-court": "sepatu-basket-cushion.jpg",
  "jaring-ring-basket-portable": "ring-basket-portable.jpg",
  "raket-badminton-cgi-carbon-900": "raket-badminton-carbon-pro.jpg",
  "raket-badminton-cgi-lite-500": "raket-badminton-pemula.jpg",
  "kok-bulu-ayam-12": "kok-bulu-tangkis-premier-12pcs.jpg",
  "sepatu-badminton-cgi-court": "sepatu-badminton-anti-slip.jpg",
  "tenda-kemah-cgi-camp-2": "tenda-camping-2-orang.jpg",
  "carrier-hiking-45l": "ransel-hiking-40l.jpg",
  "lampu-headlamp-led": "headlamp-led-rechargeable.jpg",
  "lampu-depan-sepeda-led": "headlamp-led-rechargeable.jpg",
  "botol-sepeda-600ml": "botol-minum-sport-750ml.jpg",
  "tumbler-stainless-700ml": "botol-minum-sport-750ml.jpg",
  "celana-sepak-bola-cgi": "jersey-training-breathable.jpg",
  "kaus-kaki-futsal-antislip": "sepatu-futsal-indoor.jpg",
  "pelindung-tubuh-futsal-cgi": "jersey-training-breathable.jpg",
  "celana-lari-compression-cgi": "jersey-training-breathable.jpg",
  "papan-push-up-premium": "yoga-block-foam-set.jpg",
  "kaos-basket-oversized": "kaus-tim-sepak-bola.jpg",
  "pelindung-pergelangan-2": "resistance-band-set-5-level.jpg",
  "tas-raket-badminton": "ransel-hiking-40l.jpg",
  "kompor-portable-outdoor": "produk-baru.jpg",
  "jaket-windbreaker-cgi": "jersey-training-breathable.jpg",
  "botol-termos-1l": "botol-minum-sport-750ml.jpg",
  "kacamata-renang-antifog": "produk-baru.jpg",
  "baju-renang-pria-wave": "jersey-training-breathable.jpg",
  "baju-renang-wanita-dive": "jersey-training-breathable.jpg",
  "topi-renang-5pcs": "produk-baru.jpg",
  "handuk-mikrofiber-renang": "produk-baru.jpg",
  "helm-sepeda-cgi-aero": "produk-baru.jpg",
  "sepeda-lipat-cgi-fold-16": "produk-baru.jpg",
  "sarung-tangan-sepeda": "resistance-band-set-5-level.jpg",
  "tas-gym-cgi-duffle-30": "ransel-hiking-40l.jpg",
  "skipping-rope-speed": "resistance-band-set-5-level.jpg",
  "topi-olahraga-cgi": "produk-baru.jpg",
  "sabuk-angkat-beban-cgi-lift": "barbell-set-30kg-home-gym.jpg",
};

export const products: Product[] = catalog.map((p) => ({
  ...p,
  image: productPhotos[p.slug] ? `/products/${productPhotos[p.slug]}` : undefined,
}));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

const recency = new Map(products.map((p, i) => [p.id, i] as const));

export const priceBounds = products.reduce(
  (acc, p) => ({ min: Math.min(acc.min, p.price), max: Math.max(acc.max, p.price) }),
  { min: Infinity, max: 0 },
);

export const brands = [...new Set(products.map((p) => p.brand))].sort();

export type SortKey = "relevan" | "terbaru" | "murah" | "mahal" | "rating" | "terlaris";
export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "relevan", label: "Paling relevan" },
  { value: "terlaris", label: "Terlaris" },
  { value: "terbaru", label: "Terbaru" },
  { value: "rating", label: "Rating tertinggi" },
  { value: "murah", label: "Harga terendah" },
  { value: "mahal", label: "Harga tertinggi" },
];

export type ProductQuery = {
  q?: string;
  kategori?: string;
  merek?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sort?: SortKey;
  page?: number;
  perPage?: number;
};

const termsOf = (q: string) => q.trim().toLowerCase().split(/\s+/).filter(Boolean);

const relevance = (p: Product, terms: string[]) => {
  if (!terms.length) return 0;
  const name = p.name.toLowerCase();
  const category = p.category.toLowerCase();
  const brand = p.brand.toLowerCase();
  const desc = p.description.toLowerCase();
  let score = 0;
  for (const t of terms) {
    if (name === t) score += 6;
    else if (name.startsWith(t)) score += 4;
    else if (name.includes(t)) score += 3;
    if (category.includes(t)) score += 2;
    if (brand.includes(t)) score += 2;
    if (desc.includes(t)) score += 1;
  }
  return score;
};

export function queryProducts(query: ProductQuery = {}) {
  const {
    q = "", kategori, merek, minPrice, maxPrice, minRating,
    sort = "relevan", page = 1, perPage = 12,
  } = query;
  const terms = termsOf(q);

  const list = products.filter((p) => {
    if (kategori && p.category !== kategori) return false;
    if (merek && p.brand !== merek) return false;
    if (minPrice != null && p.price < minPrice) return false;
    if (maxPrice != null && p.price > maxPrice) return false;
    if (minRating != null && p.rating < minRating) return false;
    if (terms.length) {
      const hay = `${p.name} ${p.category} ${p.brand} ${p.description}`.toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return false;
    }
    return true;
  });

  switch (sort) {
    case "murah": list.sort((a, b) => a.price - b.price); break;
    case "mahal": list.sort((a, b) => b.price - a.price); break;
    case "rating": list.sort((a, b) => b.rating - a.rating || b.sold - a.sold); break;
    case "terlaris": list.sort((a, b) => b.sold - a.sold); break;
    case "terbaru": list.sort((a, b) => (recency.get(b.id) ?? 0) - (recency.get(a.id) ?? 0)); break;
    default:
      if (terms.length) list.sort((a, b) => relevance(b, terms) - relevance(a, terms) || b.sold - a.sold);
      else list.sort((a, b) => b.sold - a.sold);
  }

  const total = list.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const safePage = Math.min(Math.max(1, page), pages);
  const items = list.slice((safePage - 1) * perPage, safePage * perPage);
  return { items, total, page: safePage, pages, perPage };
}

export const bestSellers = (n = 8) => [...products].sort((a, b) => b.sold - a.sold).slice(0, n);
export const newArrivals = (n = 8) => [...products].sort((a, b) => (recency.get(b.id) ?? 0) - (recency.get(a.id) ?? 0)).slice(0, n);

export function suggestProducts(q: string, limit = 6) {
  const terms = termsOf(q);
  if (!terms.length) return [];
  return [...products]
    .map((p) => ({ p, s: relevance(p, terms) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || b.p.sold - a.p.sold)
    .slice(0, limit)
    .map((x) => x.p);
}

export function searchProducts(q: string, cat?: string, sort?: SortKey) {
  return queryProducts({ q, kategori: cat, sort, perPage: products.length }).items;
}
