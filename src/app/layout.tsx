import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400"],
});

export const metadata: Metadata = {
  title: "Senandika Studio | Koleksi Artisan Fashion",
  description: "Temukan keindahan dalam kesederhanaan. Beli koleksi pakaian linen dan aksesoris artisan secara eksklusif.",
};

import CustomCursor from "@/components/CustomCursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="font-sans bg-[#F9F8F6] text-zinc-900 min-h-full selection:bg-black selection:text-white">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
