import type { Metadata } from "next";
import "@/styles/globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "PT Anugerah Urip Tehnik 88 | Jasa Karoseri Kendaraan Komersial",
    template: "%s | PT Anugerah Urip Tehnik 88"
  },
  description:
    "Jasa pembuatan karoseri kendaraan komersial: box besi, wing box, bak, dump, tangki, dan modifikasi armada untuk kebutuhan industri.",
  alternates: {
    canonical: "/"
  },
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "jasa karoseri",
    "karoseri truk",
    "karoseri kendaraan komersial",
    "karoseri tangki",
    "karoseri dump truck",
    "karoseri wing box",
    "PT Anugerah Urip Tehnik 88"
  ],
  openGraph: {
    title: "PT Anugerah Urip Tehnik 88",
    description: "Karoseri kendaraan komersial modern, presisi, dan siap mendukung operasional bisnis.",
    url: siteConfig.url,
    siteName: "PT Anugerah Urip Tehnik 88",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/hero-karoseri.png",
        width: 1200,
        height: 800,
        alt: "PT Anugerah Urip Tehnik 88 jasa karoseri kendaraan komersial"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "PT Anugerah Urip Tehnik 88 | Jasa Karoseri Kendaraan Komersial",
    description: "Jasa pembuatan karoseri kendaraan komersial modern, presisi, dan profesional.",
    images: ["/images/hero-karoseri.png"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className="font-body">
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
