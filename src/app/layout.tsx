import type { Metadata } from "next";
import { Inter, Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Layout from "@/components/layout/Layout";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "Bunyaat – Handcrafted Crochet. Redefined.",
  description: "Experience the art of slow luxury with our handcrafted crochet pieces. Each stitch tells a story of patience, intricacy, and timelessness.",
  keywords: "crochet, handmade, artisan, luxury, sustainable fashion, handcrafted",
  authors: [{ name: "Bunyaat" }],
  openGraph: {
    title: "Bunyaat – Handcrafted Crochet. Redefined.",
    description: "Experience the art of slow luxury with our handcrafted crochet pieces.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} ${montserrat.variable} antialiased`}
      >
        <Layout>{children}</Layout>
      </body>
    </html>
  );
}
