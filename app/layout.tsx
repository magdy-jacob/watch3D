import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://watch3d.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "CADRAN — Time, thoughtfully chosen",
  description:
    "CADRAN is a watch boutique for people who believe a watch should be chosen, not collected. Curated timepieces, considered design, and the art of precision.",
  applicationName: "CADRAN",
  keywords: ["CADRAN", "luxury watches", "watch boutique", "timepieces"],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "CADRAN",
    title: "CADRAN — Time, thoughtfully chosen",
    description:
      "Curated timepieces, considered design, and the art of precision. Make every second count.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "CADRAN — Make Every Second Count." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CADRAN — Time, thoughtfully chosen",
    description: "Curated timepieces, considered design, and the art of precision.",
    images: ["/og.png"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#040a16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-svh bg-ink text-cream antialiased">{children}</body>
    </html>
  );
}
