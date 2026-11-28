import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SvgSprite } from "@/components/SvgSprite";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SiteHeader } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { pageMeta } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: pageMeta.home.title,
    template: "%s",
  },
  description: pageMeta.home.description,
  icons: {
    icon: [
      { url: "/assets/images/favicon-light.png", media: "(prefers-color-scheme: light)" },
      { url: "/assets/images/favicon-dark.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/assets/images/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbfbfb",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SvgSprite />
        <SmoothScroll />
        <SiteHeader />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
