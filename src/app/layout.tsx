import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HikeRent - Sewa Peralatan Hiking Mudah & Cepat",
  description: "Platform rental peralatan hiking terpercaya di Purworejo. Sewa gear outdoor berkualitas dengan harga terjangkau. Tenda, carrier, sepatu gunung, sleeping bag, dan lainnya.",
  keywords: ["hiking", "rental", "peralatan hiking", "sewa tenda", "sewa carrier", "gunung", "outdoor", "Indonesia", "HikeRent"],
  authors: [{ name: "HikeRent Team" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🏔️</text></svg>",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster position="top-left" richColors />
      </body>
    </html>
  );
}
