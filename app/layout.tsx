import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NorthVail — Websites That Grow Businesses",
    template: "%s | NorthVail",
  },
  description:
    "Premium websites and AI automation solutions for ambitious businesses. We design, build, and optimize digital experiences that drive real results.",
  keywords: [
    "web design",
    "AI automation",
    "SEO optimization",
    "website development",
    "digital agency",
    "NorthVail",
  ],
  authors: [{ name: "NorthVail" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://northvail.com",
    siteName: "NorthVail",
    title: "NorthVail — Websites That Grow Businesses",
    description:
      "Premium websites and AI automation solutions for ambitious businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NorthVail — Websites That Grow Businesses",
    description:
      "Premium websites and AI automation solutions for ambitious businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-gray-950 text-white antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
