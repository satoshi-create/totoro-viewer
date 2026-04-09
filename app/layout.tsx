import type { Metadata } from "next";
import { Geist, Geist_Mono, Zen_Antique_Soft, Zen_Kaku_Gothic_New } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-zen-kaku",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const zenAntiqueSoft = Zen_Antique_Soft({
  variable: "--font-zen-antique-soft",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Totoro Viewer",
  description: "Landscape OS MVP (prototype port)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${zenKaku.variable} ${zenAntiqueSoft.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
