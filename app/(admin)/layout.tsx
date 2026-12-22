// import type { Metadata } from "next";
// import { Inter, Plus_Jakarta_Sans } from "next/font/google";
// import { ClerkProvider } from "@clerk/nextjs";
// import "../globals.css";

// const plusJakarta = Plus_Jakarta_Sans({
//   subsets: ["latin"],
//   variable: "--font-plus-jakarta",
//   display: "swap",
// });

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
//   weight: ["400", "500", "600"],
//   display: "swap",
// });

// export const metadata: Metadata = {
//   title: "KUYENI Store Admin",
//   description: "Store operations and catalog management interface for KUYENI.",
//   robots: {
//     index: false,
//     follow: false,
//   },
// };

// export default async function AdminRootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   await requireAdmin();

//   return (
//     <ClerkProvider>
//       <html
//         className={`${plusJakarta.variable} ${inter.variable} bg-bg-primary`}
//       >
//         <body>{children}</body>
//       </html>
//     </ClerkProvider>
//   );
// }

import type { Metadata } from "next";
import { requireAdmin } from "../../lib/auth/requireAdmin";

export const metadata: Metadata = {
  title: "YEHKARA Store Admin",
  description: "Store operations and catalog management interface for YEHKARA.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return <>{children}</>;
}
