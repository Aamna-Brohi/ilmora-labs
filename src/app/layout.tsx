import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_URL } from "@/lib/utils";

const sora = localFont({ src: "../fonts/sora.woff2", variable: "--font-sora", weight: "100 800", display: "swap" });
const manrope = localFont({ src: "../fonts/manrope.woff2", variable: "--font-manrope", weight: "200 800", display: "swap" });

const title = "ILMORA Labs | Educational Technology & Digital Transformation";
const description = "ILMORA Labs empowers academies and educational institutions through intelligent software, academy management systems, assessment automation and digital transformation.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title, description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: "ILMORA Labs", type: "website", locale: "en_PK", images: [{ url: "/images/logo.png", width: 700, height: 206, alt: "ILMORA Labs logo" }] },
  twitter: { card: "summary", title, description, images: ["/images/logo.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
