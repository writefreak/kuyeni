import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "../globals.css";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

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
  metadataBase: new URL("https://kuyeni.vercel.app"),
  title: "KUYENI | Premium Everyday Products with Fast Delivery",
  description:
    "Shop verified tech essentials, smart living gear, car gadgets, wellness aids, apparel, kicks, and kids toys on KUYENI.COM. Pay 30% to confirm your order and 70% on delivery.",
  openGraph: {
    title: "KUYENI.COM | Everyday Essentials Delivered to Your Door",
    description:
      "Browse curated categories across tech, home, auto, wellness, and lifestyle. Order in seconds with 30% commitment deposit.",
    url: "/",
    siteName: "KUYENI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
