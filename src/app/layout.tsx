import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SvgSprite } from "@/components/SvgSprite";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SiteHeader } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { pageMeta, publicAsset } from "@/data/site";

const aspekta = localFont({
  src: "../../public/fonts/aspekta-variable.woff2",
  variable: "--font-aspekta",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: pageMeta.home.title,
    template: "%s",
  },
  description: pageMeta.home.description,
  icons: {
    icon: [
      { url: publicAsset("/assets/images/favicon-light.png"), media: "(prefers-color-scheme: light)" },
      { url: publicAsset("/assets/images/favicon-dark.png"), media: "(prefers-color-scheme: dark)" },
    ],
    apple: publicAsset("/assets/images/apple-touch-icon.png"),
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
    <html lang="en" className={aspekta.variable}>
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
