import type { Metadata } from "next";
import { Geist, Cormorant_Garamond } from "next/font/google";
import { PageReveal } from "@/lib/animations";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: {
    default: "RAKU",
    template: "%s | RAKU",
  },
  description:
    "Luxury handcrafted alpaca garments from Peru. Timeless pieces woven by artisan communities and designed for the world.",
  keywords: [
    "alpaca",
    "Peru",
    "luxury",
    "handcrafted",
    "artisan",
    "Raku",
    "baby alpaca",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${cormorant.variable} antialiased`}
    >
      <body>
        <PageReveal />
        {children}
      </body>
    </html>
  );
}