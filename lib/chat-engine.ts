import { products, categories, getProduct, type Product } from "./products";
import { articles, events, brandProfiles } from "./content";
import { shippingOptions, shippingCost, FREE_SHIPPING_FROM, paymentGroups } from "./shipping";
import { activeVouchers, findVoucher, validateVoucher, type VoucherLine } from "./vouchers";
import { rupiah } from "./format";
import type { CartLine } from "./cart";
import type { Order } from "./store";

export type ChatAction = { label: string; href?: string; prompt?: string };
export type ChatProduct = {
  slug: string; name: string; price: number; rating: number; stock: number;
};
export type ChatMessage = {
  id: string; from: "user" | "bot"; text: string; at: string;
  products?: ChatProduct[]; actions?: ChatAction[]; suggestions?: string[];
};
export type Reply = { text: string; products?: ChatProduct[]; actions?: ChatAction[]; suggestions?: string[] };
export type ChatContext = {
  name?: string; cartLines: CartLine[]; cartSubtotal: number; orders: Order[]; lastSlugs: string[];
};

const STATUS: Record<string, string> = {
  pending_payment: "Menunggu pembayaran", paid: "Dibayar", processing: "Diproses",
  shipped: "Dikirim", delivered: "Sampai", cancelled: "Dibatalkan",
};

const STOP = new Set([
  "yang", "yg", "di", "ke", "dari", "untuk", "saya", "aku", "kak", "min", "mbak", "tolong",
  "kasih", "cari", "cariin", "carikan", "ada", "punya", "produk", "barang", "tentang", "seputar",
  "gimana", "bagaimana", "apa", "bisa", "boleh", "minta", "mau", "ingin", "pengen", "beli",
  "belanja", "rekomendasi", "rekomendasikan", "pilih", "pilihin", "mana", "satu", "dua", "tiga",
  "bagus", "terbaik", "murah", "termurah", "termahal", "terlaris", "populer", "laris", "rating",
  "tertinggi", "sih", "dong", "nih", "iya", "halo", "hai", "terima", "makasih", "jenis", "tipe",
]);

const CATEGORY_ALIASES: Record<string, string[]> = {
  "Sepak Bola": ["sepak bola", "sepakbola", "futsal", "bola sepak", "kaos tim", "jersey tim"],
  Lari: ["lari", "running", "runner", "jogging", "trail"],
  Fitness: ["fitness", "gym", "angkat beban", "dumbbell", "yoga", "kettlebell", "resistance"],
  Basket: ["basket", "bola basket", "basketball"],
  Badminton: ["badminton", "bulu tangkis", "bulutangkis", "raket", "kok"],
  Outdoor: ["outdoor", "hiking", "camping", "kemah", "tenda", "carrier", "headlamp"],
  Renang: ["renang", "swim", "swimming", "kolam renang"],
  Sepeda: ["sepeda", "cycling", "bersepeda", "bike"],
  Aksesoris: ["aksesoris", "tumbler", "tas gym", "skipping", "sabuk angkat"],
};

const SYNONYMS: Record<string, string[]> = {
  running: ["lari"], jogging: ["lari"], trail: ["lari"], gym: ["fitness"],
  workout: ["fitness"], basketball: ["basket"], swimming: ["renang"], swim: ["renang"],
  cycling: ["sepeda"], bike: ["sepeda"], hiking: ["outdoor"], camping: ["outdoor"],
  sepatu: ["shoe"], bola: ["ball"], raket: ["racket"], tas: ["bag"], botol: ["bottle"],
  helm: ["helmet"], kok: ["shuttle"], jam: ["watch"], matras: ["mat"], pita: ["band"],
  baju: ["kaos", "jersey"], kaus: ["kaos"], celana: ["shorts"], topi: ["cap"],
};

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
const card = (p: Product): ChatProduct => ({ slug: p.slug, name: p.name, price: p.price, rating: p.rating, stock: p.stock });
const linkAction = (label: string, href: string): ChatAction => ({ label, href });
const promptAction = (label: string, prompt: string): ChatAction => ({ label, prompt });

function parseBudget(raw: string): number | null {
  if (!/(rp|rb|ribu|budget|di bawah|maks|max|juta|\bjt\b|\bk\b)/i.test(raw)) return null;
  const m = raw.replace(/\./g, "").match(/(\d+)\s*(rb|ribu|k|jt|juta)?/i);
  if (!m) return null;
  const unit = (m[2] ?? "").toLowerCase();
  const mult = unit === "jt" || unit === "juta" ? 1_000_000 : unit ? 1_000 : 1;
  return Number(m[1]) * mult;
}

function scoreProduct(p: Product, tokens: string[], categoryHits: string[]): number {
  let score = categoryHits.includes(p.category) ? 6 : 0;
  const name = norm(p.name), slug = norm(p.slug), brand = norm(p.brand), category = norm(p.category);
  const body = norm(`${p.category} ${p.description}`);
  for (const token of tokens) {
    const alts = [token, ...(SYNONYMS[token] ?? [])];
    if (!alts.some((a) => body.includes(a) || name.includes(a) || slug.includes(a) || brand.includes(a))) continue;
    if (alts.some((a) => name.includes(a))) score += 5;
    else if (alts.some((a) => slug.includes(a))) score += 4;
    else if (alts.some((a) => brand.includes(a))) score += 3;
    else if (alts.some((a) => category.includes(a))) score += 3;
    else score += 1;
  }
  return score;
}

type SearchResult = { items: Product[]; total: number; category?: string; budget: number | null };

function searchProducts(raw: string): SearchResult {
  const q = norm(raw);
  const tokens = q.split(" ").filter((t) => t.length > 2 && !STOP.has(t) && !/^\d+$/.test(t));
  const cats: string[] = categories.filter((c) => CATEGORY_ALIASES[c].some((a) => q.includes(a)));
  const budget = parseBudget(raw);
  const scored = products
    .map((p) => ({ p, score: scoreProduct(p, tokens, [...cats]) }))
    .filter((x) => (cats.length ? cats.includes(x.p.category) : x.score > 0) && (!budget || x.p.price <= budget));
  const mode = /termurah|murah|hemat|budget/.test(q) ? "cheap"
    : /terlaris|populer|laris/.test(q) ? "sold"
    : /rating|tertinggi|terbaik/.test(q) ? "rating" : "relevance";
  scored.sort((a, b) => {
    if (mode === "cheap") return a.p.price - b.p.price || b.score - a.score;
    if (mode === "sold") return b.p.sold - a.p.sold || b.score - a.score;
    if (mode === "rating") return b.p.rating - a.p.rating || b.p.sold - a.p.sold;
    return b.score - a.score || b.p.sold - a.p.sold;
  });
  return { items: scored.slice(0, 4).map((x) => x.p), total: scored.length, category: cats[0], budget };
}

function catalogHref(r: SearchResult, raw: string): string {
  const params = new URLSearchParams();
  if (r.category) params.set("kategori", r.category);
  const words = norm(raw).split(" ").filter((t) => t.length > 2 && !STOP.has(t) && !/^\d+$/.test(t) && !/(rb|ribu|juta|jt)/.test(t));
  if (!r.category && words.length) params.set("q", words.slice(0, 3).join(" "));
  if (r.budget && !r.category) params.set("max", String(r.budget));
  const qs = params.toString();
  return qs ? `/products?${qs}` : "/products";
}

function productReply(raw: string, ctx: ChatContext): Reply {
  const r = searchProducts(raw);
  if (!r.items.length) {
    return {
      text: "Belum menemukan produk yang cocok. Coba sebutkan olahraganya atau kategorinya, misalnya “sepatu lari”, “raket badminton”, atau “perlengkapan gym”.",
      actions: [linkAction("Buka katalog", "/products")],
      suggestions: ["Sepatu lari", "Raket badminton", "Peralatan gym", "Voucher aktif"],
    };
  }
  const intro = r.category
    ? `Untuk kategori ${r.category}, saya temukan ${r.total} produk. Ini ${r.items.length} yang paling relevan:`
    : r.budget
      ? `Dengan budget sekitar ${rupiah(r.budget)}, saya temukan ${r.total} pilihan. Ini ${r.items.length} di antaranya:`
      : `Saya temukan ${r.total} produk yang cocok. Ini ${r.items.length} di antaranya:`;
  const list = r.items.map((p, i) => `${i + 1}. ${p.name} — ${rupiah(p.price)} · ⭐ ${p.rating} · stok ${p.stock}`).join("\n");
  const more = r.total > r.items.length ? `\n\nMasih ada ${r.total - r.items.length} produk lain di katalog.` : "";
  return {
    text: `${intro}\n\n${list}${more}`,
    products: r.items.map(card),
    actions: [linkAction("Lihat semua hasil", catalogHref(r, raw))],
    suggestions: ["Yang paling murah", "Cek stoknya", "Bandingkan", "Metode pembayaran"],
  };
}

function stockReply(list: Product[]): Reply {
  const text = list.map((p) => `• ${p.name}: ${p.stock} pcs${p.stock < 15 ? " (stok menipis)" : " (tersedia)"}`).join("\n");
  return {
    text: `Berikut stok terkini dari katalog:\n${text}\n\nStok diperbarui setiap hari. Produk dengan stok menipis sebaiknya segera diamankan ya.`,
    products: list.map(card),
    actions: list.length === 1 ? [linkAction("Lihat produk", `/products/${list[0].slug}`)] : undefined,
    suggestions: ["Yang paling murah", "Ukuran yang tersedia", "Metode pembayaran"],
  };
}

function detailReply(p: Product): Reply {
  const variants = p.variants?.length ? `Varian: ${p.variants.map((v) => v.label).join(", ")}.` : "Produk ini hanya tersedia dalam satu tipe.";
  return {
    text: `${p.name}\n${rupiah(p.price)}${p.basePrice > p.price ? ` (hemat ${rupiah(p.basePrice - p.price)})` : ""} · ⭐ ${p.rating} · stok ${p.stock}\n\n${p.description}\n\n${variants}`,
    products: [card(p)],
    actions: [linkAction("Lihat detail produk", `/products/${p.slug}`), promptAction("Cek stoknya", "Cek stoknya")],
    suggestions: ["Ukuran yang tersedia", "Bandingkan", "Ongkir ke kota saya"],
  };
}

function followUpReply(q: string, slugs: string[]): Reply {
  const list = slugs.map(getProduct).filter((p): p is Product => Boolean(p));
  if (!list.length) return productReply(q, { name: "", cartLines: [], cartSubtotal: 0, orders: [], lastSlugs: [] });
  if (/banding/.test(q)) {
    return {
      text: `Perbandingan ${list.length} produk terakhir:\n${list.map((p) => `• ${p.name}: ${rupiah(p.price)} · ⭐ ${p.rating} · stok ${p.stock} · ${p.category}`).join("\n")}`,
      products: list.slice(0, 3).map(card),
      actions: [linkAction("Buka halaman bandingkan", "/bandingkan")],
      suggestions: ["Yang paling murah", "Yang rating tertinggi", "Cek stoknya"],
    };
  }
  if (/stok/.test(q)) return stockReply(list);
  if (/ukuran|varian|size/.test(q)) {
    return {
      text: list.map((p) => `• ${p.name}: ${p.variants?.length ? p.variants.map((v) => v.label).join(", ") : "tanpa pilihan varian"}`).join("\n"),
      products: list.map(card),
      suggestions: ["Cek stoknya", "Lihat detail", "Metode pembayaran"],
    };
  }
  if (/harga|berapa/.test(q)) {
    return {
      text: list.map((p) => `• ${p.name}: ${rupiah(p.price)}${p.basePrice > p.price ? ` (diskon dari ${rupiah(p.basePrice)})` : ""}`).join("\n"),
      products: list.map(card),
      suggestions: ["Yang paling murah", "Voucher aktif", "Total keranjang saya"],
    };
  }
  if (/murah/.test(q)) {
    const cheapest = [...list].sort((a, b) => a.price - b.price)[0];
    return {
      text: `Yang paling terjangkau dari pilihan tadi adalah ${cheapest.name} seharga ${rupiah(cheapest.price)}.`,
      products: [card(cheapest)],
      actions: [linkAction("Lihat produk", `/products/${cheapest.slug}`)],
      suggestions: ["Cek stoknya", "Ukuran yang tersedia", "Voucher aktif"],
    };
  }
  if (/rating|tertinggi|terbaik/.test(q)) {
    const best = [...list].sort((a, b) => b.rating - a.rating)[0];
    return {
      text: `Dengan rating tertinggi, saya sarankan ${best.name} (⭐ ${best.rating}, ${rupiah(best.price)}).`,
      products: [card(best)],
      actions: [linkAction("Lihat produk", `/products/${best.slug}`)],
      suggestions: ["Cek stoknya", "Bandingkan", "Ongkir ke kota saya"],
    };
  }
  const index = /kedua/.test(q) ? 1 : /ketiga/.test(q) ? 2 : 0;
  return detailReply(list[Math.min(index, list.length - 1)]);
}

function cartReply(ctx: ChatContext): Reply {
  if (!ctx.cartLines.length) {
    return {
      text: "Keranjang Anda masih kosong. Mau saya bantu cari produk yang cocok dulu?",
      actions: [linkAction("Buka katalog", "/products")],
      suggestions: ["Sepatu lari", "Perlengkapan gym", "Voucher aktif"],
    };
  }
  const list = ctx.cartLines.map((l) => `• ${l.name}${l.variant ? ` (${l.variant})` : ""} × ${l.qty} = ${rupiah(l.price * l.qty)}`).join("\n");
  const ship = shippingCost("reguler", ctx.cartSubtotal);
  return {
    text: `Isi keranjang Anda:\n${list}\n\nSubtotal ${rupiah(ctx.cartSubtotal)} · estimasi ongkir Reguler ${ship === 0 ? "GRATIS" : rupiah(ship)} · total sementara ${rupiah(ctx.cartSubtotal + ship)}.`,
    actions: [linkAction("Lihat keranjang", "/cart"), linkAction("Lanjut checkout", "/checkout")],
    suggestions: ["Ongkir ke kota saya", "Voucher aktif", "Metode pembayaran"],
  };
}

function shippingReply(q: string, ctx: ChatContext): Reply {
  const city = q.match(/\b(jakarta|bandung|surabaya|yogyakarta|semarang|malang|medan|denpasar|makassar|palembang|bekasi|bogor|tangerang|depok|padang)\b/)?.[1];
  const far = /luar jawa|kalimantan|sumatera|sulawesi|papua|maluku|aceh|bali|nusa tenggara|medan|palembang|padang|denpasar|makassar/.test(q);
  const subtotal = ctx.cartSubtotal;
  const rows = shippingOptions.map((o) => {
    const cost = shippingCost(o.id, subtotal);
    const eta = far && o.id === "reguler" ? "3–7 hari" : far && o.id === "ekonomi" ? "5–9 hari"
      : city && o.id === "sameday" && !/jakarta|bekasi|bogor|tangerang|depok/.test(city) ? "Hanya Jabodetabek"
        : o.eta;
    return `• ${o.courier} ${o.name}: ${cost === 0 ? "GRATIS" : rupiah(cost)} · ${eta}`;
  }).join("\n");
  const note = subtotal >= FREE_SHIPPING_FROM
    ? `\n\nSubtotal keranjang Anda ${rupiah(subtotal)}, jadi Reguler GRATIS.`
    : subtotal > 0
      ? `\n\nSubtotal keranjang ${rupiah(subtotal)}. Tambah belanja ${rupiah(FREE_SHIPPING_FROM - subtotal)} untuk gratis ongkir Reguler.`
      : "";
  const dest = city ? ` ke ${city[0].toUpperCase()}${city.slice(1)}` : far ? " ke luar Jawa" : "";
  const hint = city || far ? "" : "\n\nSebutkan kota tujuan, misalnya “ongkir ke Bandung”, agar estimasinya lebih tepat.";
  return {
    text: `Estimasi pengiriman${dest} (harga dihitung ulang saat checkout):\n${rows}${note}${hint}`,
    actions: [linkAction("Pilih kurir di checkout", "/checkout")],
    suggestions: ["Metode pembayaran", "Voucher aktif", "Total keranjang saya"],
  };
}

function paymentReply(): Reply {
  const groups = paymentGroups.map((g) => `${g.title}: ${g.items.map((i) => i.label).join(", ")}`).join("\n");
  return {
    text: `Metode pembayaran yang tersedia:\n${groups}\n\nPembayaran harus diselesaikan dalam 24 jam setelah pesanan dibuat. Instruksi pembayaran muncul di halaman detail pesanan.`,
    actions: [linkAction("Lihat pesanan", "/orders"), linkAction("Checkout", "/checkout")],
    suggestions: ["Lacak pesanan", "Voucher aktif", "Berapa ongkir?"],
  };
}

function voucherReply(q: string, ctx: ChatContext): Reply {
  const match = q.toUpperCase().match(/\b[A-Z0-9]{6,20}\b/);
  const known = match ? findVoucher(match[0]) : undefined;
  if (known) {
    const lines: VoucherLine[] = ctx.cartLines.map((l) => {
      const p = getProduct(l.slug);
      return { price: p?.price ?? l.price, qty: l.qty, category: p?.category ?? "" };
    });
    if (!lines.length) {
      return {
        text: `Kode ${known.code} terdaftar: ${known.label}. ${known.terms}\n\nTambahkan produk ke keranjang dulu agar saya bisa menghitung potongannya.`,
        actions: [linkAction("Cari produk", "/products")],
        suggestions: ["Sepatu lari", "Voucher aktif", "Total keranjang saya"],
      };
    }
    const result = validateVoucher(known.code, lines);
    return {
      text: result.ok
        ? `${result.message}\n\n${known.terms}`
        : `Voucher ${known.code} belum bisa dipakai: ${result.message}\n\n${known.terms}`,
      actions: [linkAction("Pakai di checkout", "/checkout")],
      suggestions: ["Voucher lain", "Metode pembayaran", "Total keranjang saya"],
    };
  }
  const list = activeVouchers();
  return {
    text: `Voucher yang sedang aktif:\n${list.map((v) => `• ${v.code} — ${v.label} (${v.terms})`).join("\n")}\n\nMasukkan kodenya di halaman checkout, atau ketik kode di sini agar saya hitung potongannya.`,
    actions: [linkAction("Belanja memakai voucher", "/products")],
    suggestions: ["CGISPORTS10", "LARI15", "HEMAT20K"],
    products: undefined,
  };
}

function orderReply(q: string, ctx: ChatContext): Reply {
  const code = q.match(/cgi-\d{8}-\d{4}/)?.[0]?.toUpperCase();
  const resi = q.match(/\b[a-z]{2,}\d{8,}\b/i)?.[0]?.toUpperCase();
  const order: Order | undefined = code
    ? ctx.orders.find((o) => o.number.toUpperCase() === code)
    : resi
      ? ctx.orders.find((o) => o.resi?.toUpperCase() === resi)
      : ctx.orders[0];
  if (!order) {
    return {
      text: "Belum ada pesanan yang bisa saya tampilkan. Setelah membuat pesanan, nomor dan statusnya bisa Anda tanyakan di sini.",
      actions: [linkAction("Lihat pesanan", "/orders"), linkAction("Mulai belanja", "/products")],
      suggestions: ["Cara belanja", "Berapa ongkir?", "Metode pembayaran"],
    };
  }
  const items = order.lines.map((l) => `${l.name} × ${l.qty}`).join(", ");
  const resiText = order.resi ? `\nNomor resi: ${order.resi}` : "";
  return {
    text: `Pesanan ${order.number}\nStatus: ${STATUS[order.status] ?? order.status}\nProduk: ${items}\nTotal: ${rupiah(order.total)}${resiText}${order.status === "shipped" ? "\nEstimasi tiba 2–4 hari kerja sejak dikirim." : ""}`,
    actions: [linkAction("Detail pesanan", `/orders/${order.id}`), linkAction("Lacak pengiriman", "/lacak")],
    suggestions: ["Kapan sampai?", "Cara ajukan retur", "Metode pembayaran"],
  };
}

function returnReply(): Reply {
  return {
    text: "Untuk barang rusak, salah kirim, atau tidak sesuai deskripsi, ajukan komplain maksimal 2×24 jam setelah pesanan diterima. Sertakan nomor pesanan serta foto/video barang. Setelah disetujui, dana dikembalikan dalam 3–5 hari kerja.",
    actions: [linkAction("Baca kebijakan lengkap", "/bantuan#pengembalian"), linkAction("Hubungi kami", "/bantuan#kontak")],
    suggestions: ["Lacak pesanan", "Detail pesanan", "Cara belanja"],
  };
}

function guideReply(q: string): Reply {
  const tokens = norm(q).split(" ").filter((t) => t.length > 3 && !STOP.has(t));
  const found = articles
    .map((a) => ({ a, score: tokens.filter((t) => norm(`${a.title} ${a.excerpt} ${a.category}`).includes(t)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.a);
  if (!found.length) {
    return {
      text: "Ada panduan memilih sepatu lari, ukuran bola, latihan di rumah, perawatan raket, checklist hiking, dan ukuran helm. Mau lihat yang mana?",
      actions: [linkAction("Buka semua panduan", "/panduan")],
      suggestions: ["Panduan sepatu lari", "Ukuran helm", "Cara merawat raket"],
    };
  }
  return {
    text: `Panduan yang relevan:\n${found.map((a) => `• ${a.title} — ${a.excerpt} (${a.minutes} menit baca)`).join("\n")}`,
    actions: found.map((a) => linkAction(a.title, `/panduan/${a.slug}`)),
    suggestions: ["Panduan lain", "Rekomendasi produk", "Cara belanja"],
  };
}

function eventReply(q: string): Reply {
  const tokens = norm(q).split(" ").filter((t) => t.length > 3 && !STOP.has(t));
  const found = events.filter((e) => {
    const hay = norm(`${e.title} ${e.city} ${e.category} ${e.description}`);
    return !tokens.length || tokens.some((t) => hay.includes(t));
  }).slice(0, 3);
  return {
    text: `Event komunitas yang bisa Anda ikuti:\n${found.map((e) => `• ${e.title} — ${e.date}, ${e.city} · ${e.fee === 0 ? "Gratis" : rupiah(e.fee)}`).join("\n")}`,
    actions: [linkAction("Lihat & daftar event", "/event")],
    suggestions: ["Event lari", "Event badminton", "Rekomendasi produk"],
  };
}

function storeReply(): Reply {
  return {
    text: "CGI Sports adalah toko perlengkapan olahraga sejak 2021, berbasis di Bandung. Kami menyediakan 49 produk dalam 9 kategori, dengan cek kualitas sebelum pengiriman ke seluruh Indonesia.",
    actions: [linkAction("Profil toko", "/toko"), linkAction("Hubungi kami", "/bantuan#kontak")],
    suggestions: ["Kategori produk", "Metode pembayaran", "Jam operasional"],
    products: products.slice(0, 2).map(card),
  };
}

function brandReply(q: string): Reply | null {
  const brand = brandProfiles.find((b) => q.includes(norm(b.name)));
  if (!brand) return null;
  const items = products.filter((p) => p.brand === brand.name).slice(0, 3);
  return {
    text: `${brand.name} — ${brand.tagline}. Fokus: ${brand.focus}.`,
    products: items.map(card),
    actions: [linkAction("Lihat semua merek", "/merek"), linkAction("Lihat produk", `/products?merek=${encodeURIComponent(brand.name)}`)],
    suggestions: ["Produk terlaris", "Yang paling murah", "Ongkir ke kota saya"],
  };
}

function genericStockReply(): Reply {
  const low = [...products].sort((a, b) => a.stock - b.stock).slice(0, 3);
  return {
    text: "Stok katalog diperbarui setiap hari dan seluruh produk yang ditampilkan masih bisa dipesan. Sebutkan nama produknya agar saya cek jumlah pastinya, misalnya “stok sepatu lari”.",
    products: low.map(card),
    suggestions: ["Stok sepatu lari", "Produk terlaris", "Yang paling murah"],
  };
}

function helpReply(): Reply {
  return {
    text: "Saya bisa membantu: mencari & membandingkan produk, mengecek stok dan harga, menghitung ongkir, menjelaskan pembayaran dan voucher, merangkum isi keranjang, serta mengecek status pesanan. Tinggal ketik pertanyaan Anda.",
    suggestions: ["Cari sepatu lari", "Berapa ongkir ke Bandung?", "Voucher aktif", "Lacak pesanan"],
  };
}

function fallbackReply(): Reply {
  return {
    text: "Saya belum sepenuhnya menangkap pertanyaannya, tapi saya bisa bantu soal produk, stok, harga, ongkir, pembayaran, voucher, dan pesanan. Coba ubah kalimatnya atau pilih topik di bawah.",
    actions: [linkAction("Pusat bantuan", "/bantuan")],
    suggestions: ["Cari sepatu lari", "Berapa ongkir ke Bandung?", "Voucher aktif", "Lacak pesanan"],
  };
}

export function answer(raw: string, ctx: ChatContext): Reply {
  const q = norm(raw);
  if (!q) return fallbackReply();

  if (/^(bantuan|help|apa bisa|bisa apa|fitur apa|fungsi apa)\b/.test(q)) return helpReply();
  if (/^(halo|hai|hi|hallo|assalamu alaikum|assalamualaikum|selamat (pagi|siang|sore|malam)|permisi)\b/.test(q)) {
    const name = ctx.name?.trim().split(/\s+/)[0];
    return {
      text: `Halo${name ? `, ${name}` : ""}! Saya asisten CGI Sports. Ada yang bisa saya bantu soal perlengkapan olahraga hari ini?`,
      suggestions: ["Cari sepatu lari", "Berapa ongkir ke Bandung?", "Voucher aktif", "Lacak pesanan"],
    };
  }
  if (/\b(terima kasih|makasih|thanks|thx|selesai|sip|oke)\b/.test(q)) {
    return {
      text: "Dengan senang hati! Kalau ada pertanyaan lain, saya siap membantu lagi.",
      suggestions: ["Cari produk", "Voucher aktif", "Lacak pesanan"],
    };
  }

  const follow = /^(stoknya?|harganya?|ukurannya?|varian|detail|linknya?|banding(kan)?|pilih yang|itu|nya)\b/.test(q)
    || /^(yang|yg)\s/.test(q);
  if (follow && ctx.lastSlugs.length) return followUpReply(q, ctx.lastSlugs);

  if (/pesanan|order|resi|lacak|tracking|status pengiriman|nomor pesanan/.test(q)) return orderReply(q, ctx);
  if (/keranjang|\bcart\b|total belanja|belanjaan saya/.test(q)) return cartReply(ctx);
  if (/voucher|promo|diskon|kode (promo|diskon)|potongan/.test(q)) return voucherReply(q, ctx);
  if (/retur|pengembalian|refund|komplain|rusak|cacat|garansi|barang salah|salah kirim|tukar barang/.test(q)) return returnReply();
  if (/ongkir|ongkos kirim|pengiriman|kurir|\bjne\b|j&t|sicepat|same day|reguler|ekonomi|kapan sampai|estimasi sampai|kirim/.test(q)) return shippingReply(q, ctx);
  if (/bayar|pembayaran|transfer|qris|gopay|\bovo\b|\bdana\b|shopeepay|virtual account|\bva\b/.test(q)) return paymentReply();
  if (/panduan|tips|cara (memilih|merawat|mengukur|memakai)|artikel|ukuran (sepatu|helm|bola)/.test(q)) return guideReply(q);
  if (/event|komunitas|turnamen|klinik|fun run|daftar acara/.test(q)) return eventReply(q);
  if (/toko|kontak|cs|hubungi|jam buka|alamat toko|whatsapp|\bemail\b|tentang cgi/.test(q)) return storeReply();

  const brand = brandReply(q);
  if (brand) return brand;

  if (/stok|tersedia|ready|kosong/.test(q)) {
    const r = searchProducts(q);
    return r.items.length ? stockReply(r.items) : genericStockReply();
  }

  return productReply(raw, ctx);
}
