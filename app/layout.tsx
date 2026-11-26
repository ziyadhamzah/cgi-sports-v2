import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { StoreProvider } from "@/lib/store";
import { AuthProvider } from "@/lib/auth";
import { WishlistProvider } from "@/lib/wishlist";
import { ChatProvider } from "@/lib/chat";
import { ReviewsProvider } from "@/lib/review-store";
import { NotifyProvider } from "@/lib/notify";
import { CompareProvider } from "@/lib/compare";
import { AddressProvider } from "@/lib/addresses";
import { PriceWatchProvider } from "@/lib/pricewatch";
import { ThemeProvider } from "@/lib/theme";
import CompareBar from "@/components/CompareBar";
import Toast from "@/components/Toast";
import ChatWidget from "@/components/ChatWidget";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
export const metadata: Metadata = {
  title: { default: "CGI Sports", template: "%s · CGI Sports" },
  description: "Perlengkapan olahraga pilihan untuk lari, fitness, sepak bola, badminton, dan petualangan Anda.",
};
export const viewport: Viewport = { themeColor: "#010B16" };

const themeScript = `try{var t=localStorage.getItem('cgi-sports.theme.v1');var d=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body className="font-sans">
        <ThemeProvider>
        <AuthProvider>
          <NotifyProvider>
            <WishlistProvider>
              <PriceWatchProvider>
                <CartProvider>
                  <StoreProvider>
                    <ChatProvider>
                      <CompareProvider>
                      <AddressProvider>
                      <ReviewsProvider>
                        <a href="#konten" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-sm focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white">Lewati ke konten</a>
                        <Navbar /><main id="konten">{children}</main><Footer /><CompareBar /><Toast /><ChatWidget /></ReviewsProvider>
                      </AddressProvider>
                      </CompareProvider>
                    </ChatProvider>
                  </StoreProvider>
                </CartProvider>
              </PriceWatchProvider>
            </WishlistProvider>
          </NotifyProvider>
        </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
