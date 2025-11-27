import type { Metadata } from "next";
import { Oswald, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import Toast from "@/components/ui/Toast";
import Cursor from "@/components/ui/Cursor";
import { CartProvider } from "@/context/CartContext";
import { CursorProvider } from "@/context/CursorContext";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KINETIC // WORLDWIDE",
  description: "Engineered specifically for the post-industrial landscape.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${oswald.variable} ${spaceGrotesk.variable} antialiased bg-[#F2F2F2] text-[#0A0A0A]`}
      >
        <CartProvider>
          <CursorProvider>
            <div className="noise-bg"></div>
            <Cursor />
            <Navbar />
            <CartDrawer />
            <main className="pt-20 min-h-screen flex flex-col">
              {children}
            </main>
            <Footer />
            <Toast />
          </CursorProvider>
        </CartProvider>
      </body>
    </html>
  );
}