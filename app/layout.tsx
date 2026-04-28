import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "HDDCoin Store — Official Merchandise",
  description: "The official HDDCoin merchandise store is coming soon. T-shirts, hoodies, hats, and more for the HDDCoin community.",
  keywords: ["HDDCoin", "cryptocurrency", "merchandise", "store", "blockchain", "crypto apparel"],
  openGraph: {
    title: "HDDCoin Store — Official Merchandise",
    description: "The official HDDCoin merchandise store is coming soon.",
    url: "https://store.hddcoin.org",
    siteName: "HDDCoin Store",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="https://hddcoin.org/wp-content/uploads/2021/11/favicon.png" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
