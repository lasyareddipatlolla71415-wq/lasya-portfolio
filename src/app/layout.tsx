
import type { Metadata } from "next";

import {
  Cormorant_Garamond,
  Inter,
} from "next/font/google";

import "./globals.css";

import Navbar from "@/components/Navbar";
import ThemeProvider from "@/components/ThemeProvider";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Patlolla Lasya Reddi | Portfolio",
  description:
    "Computer Science Undergraduate | AI & Software Development. Explore my projects, research, technical skills and professional journey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased`}
      >
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
