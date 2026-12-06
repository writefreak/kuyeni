import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KUYENI Store Admin",
  description: "Store operations and catalog management interface for KUYENI.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      className={`${plusJakarta.variable} ${inter.variable} min-h-screen bg-bg-primary text-text-primary font-body antialiased selection:bg-accent-soft selection:text-text-primary`}
    >
      <body>{children}</body>
    </html>
  );
}
