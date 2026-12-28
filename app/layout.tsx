import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CookieBanner from "../components/cookie-banner";
import { ClerkProvider } from "@clerk/nextjs";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://yecara.vercel.app"),
  title: "YECARA | Premium Everyday Products with Fast Delivery",
  description:
    "Shop verified tech essentials, smart living gear, car gadgets, wellness aids, apparel, kicks, and kids toys on YECARA.COM.",
  openGraph: {
    title: "YECARA.COM | Everyday Essentials Delivered to Your Door",
    description:
      "Browse curated categories across tech, home, auto, wellness, and lifestyle from YECARA",
    url: "/",
    siteName: "YECARA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${plusJakarta.variable} ${inter.variable}`}
        suppressHydrationWarning
      >
        <body>
          {children}
          {/* <CookieBanner /> */}
        </body>
      </html>
    </ClerkProvider>
  );
}
