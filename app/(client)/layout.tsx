import type { Metadata } from "next";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";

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
  metadataBase: new URL("https://yehkara.vercel.app"),
  title: "YEHKARA | Premium Everyday Products with Fast Delivery",
  description:
    "Shop verified tech essentials, smart living gear, car gadgets, wellness aids, apparel, kicks, and kids toys on YEKARA.COM.",
  openGraph: {
    title: "YEHKARA.COM | Everyday Essentials Delivered to Your Door",
    description:
      "Browse curated categories across tech, home, auto, wellness, and lifestyle from YEKARA",
    url: "/",
    siteName: "YEHKARA",
    type: "website",
  },
};

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
