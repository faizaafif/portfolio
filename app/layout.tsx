import type { Metadata, Viewport } from "next";
import { Inter, Pixelify_Sans, Space_Mono } from "next/font/google";
import { seo } from "@/lib/content";
import { timeOfDayScript } from "@/lib/wallpaperStore";
import "./globals.css";

const pixel = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-pixel",
  display: "swap",
});
const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});
const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

// Absolute base URL for Open Graph images. Set NEXT_PUBLIC_SITE_URL once the domain is known;
// on Vercel the production URL is picked up automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  openGraph: {
    type: "website",
    title: seo.title,
    description: seo.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Faiza's desktop-OS portfolio with Welcome.exe open",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1F2430",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the head script adds data-tod to <html> before React loads.
    <html
      lang="en"
      className={`${pixel.variable} ${mono.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Pick the day / evening / night wallpaper from the visitor's clock before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: timeOfDayScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
