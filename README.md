# CGI Sports
Toko perlengkapan olahraga berbasis Next.js 14 + TypeScript + Tailwind. Jalankan: `npm install && npm run dev`.

## Halaman
- Beranda `/`, katalog `/products`, detail produk `/products/[slug]`
- Keranjang `/cart`, checkout `/checkout`, pesanan `/orders` + `/orders/[id]`, lacak pengiriman `/lacak`
- Toko `/toko`, akun `/account`, bantuan `/bantuan`, masuk/daftar `/login`
- Merek `/merek`, panduan & tips `/panduan` + `/panduan/[slug]`, event komunitas `/event`
- Wishlist `/wishlist`, bandingkan `/bandingkan`, notifikasi `/notifications`, chat `/chat`

## Katalog
49 produk dalam 9 kategori: Sepak Bola, Lari, Fitness, Basket, Badminton, Outdoor, Renang, Sepeda, dan Aksesoris. Sumber data ada di `lib/products.ts`, lengkap dengan merek, varian ukuran, harga, stok, dan kunci ilustrasi. Foto produk asli ada di `public/products/` dan dipetakan lewat `productPhotos` di `lib/products.ts`; `components/ProductImage.tsx` merender foto tersebut langsung (bukan ilustrasi/SVG animasi).

## Database (opsional)
Tanpa `.env.local`, aplikasi berjalan memakai localStorage. Untuk mengaktifkan Supabase, jalankan `supabase/schema.sql` di SQL Editor, lalu salin `.env.local.example` menjadi `.env.local` dan isi `NEXT_PUBLIC_SUPABASE_URL` serta `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Setelah itu auth dan pesanan pindah ke Supabase. Seed katalog: `node scripts/gen-seed.mjs`.

## Catatan demo
Pembayaran, status kurir, pendaftaran event, dan buletin disimulasikan di perangkat pengguna. Harga, stok, dan diskon tetap dihitung ulang dari katalog saat checkout. Panel admin simulasi tersedia untuk akun admin (mode localStorage memberi akses admin agar alur demo bisa diuji).

## Verifikasi
`npm run build` menjalankan lint dan pengecekan tipe bawaan Next.js. Tidak ada skrip lint/tes terpisah di proyek ini.
