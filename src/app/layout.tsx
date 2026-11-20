import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";
import AuthModal from "@/components/auth/AuthModal";
import WalletRechargeModal from "@/components/wallet/WalletRechargeModal";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jai Satyguru Jyotish | Vedic Kundli, Live Chat & Voice Consultation",
  description: "Jai Satyguru Jyotish — Generate free Vedic Janam Kundli, check Manglik & Kaal Sarp Dosha, and consult Vinod Kumar Joshi via live chat & audio call.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-background text-foreground min-h-screen selection:bg-primary/30 selection:text-white flex flex-col`}
      >
        <AuthProvider>
          <Navbar />
          {children}
          <Footer />
          <AuthModal />
          <WalletRechargeModal />
        </AuthProvider>
      </body>
    </html>
  );
}
