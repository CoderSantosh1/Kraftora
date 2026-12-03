import type { Metadata } from "next";
import { Source_Serif_4, Inter } from "next/font/google";
import "./globals.css";
import { brand } from "@/lib/data";

const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif-family", weight: ["400", "500", "600", "700"] });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans-family" });

export const metadata: Metadata = {
  title: brand.siteTitle,
  description: brand.description,
  icons: { icon: brand.favicon },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
