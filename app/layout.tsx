import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Paper Company™ — This Company Does Not Exist.",
  description:
    "A fictional company making real clothes for people tired of real brands. Bankruptcy filing in progress.",
  openGraph: {
    title: "Paper Company™",
    description: "This Company Does Not Exist.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paper Company™",
    description: "This Company Does Not Exist.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${mono.variable} ${serif.variable}`}>
      <body className="antialiased bg-white text-black">
        <CartProvider>
          <Header />
          <CartDrawer />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
