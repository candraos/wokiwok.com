import localFont from "next/font/local";
import { Roboto, Source_Sans_3 } from "next/font/google";

import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { siteMeta } from "@/data/site-content";

import "./globals.css";

const displayFont = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700"],
});

const bodyFont = Roboto({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700"],
});

const accentFont = localFont({
  src: "../font/Karate.ttf",
  variable: "--font-accent",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://wokiwok.com"),
  title: {
    default: "WokiWok Asian Food",
    template: "%s | WokiWok",
  },
  description: siteMeta.description,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} ${accentFont.variable}`}
    >
      <body className="min-h-screen bg-paper bg-paper-texture font-body text-ink antialiased">
        <div className="relative flex min-h-screen flex-col overflow-x-hidden">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
