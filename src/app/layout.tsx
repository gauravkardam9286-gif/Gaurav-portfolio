import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://gaurav-portfolio-hackode2.vercel.app/";
const OG_IMAGE = {
  url: "/images/og-preview.jpg",
  width: 1200,
  height: 630,
  alt: "Gaurav Kardam | Personal Portfolio",
  type: "image/jpeg",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Gaurav Kardam | Personal Portfolio",
  description:
    "B.Tech ECE Student at RKGIT | Python Programmer | Electronics, Embedded Systems and VLSI Enthusiast.",
  alternates: {
    canonical: SITE_URL,
  },
  keywords: [
    "Gaurav Kardam",
    "ECE Student",
    "RKGIT",
    "AKTU",
    "Python",
    "C Programming",
    "Embedded Systems",
    "VLSI",
    "Semiconductor Technology",
    "Arduino Uno",
  ],
  authors: [{ name: "Gaurav Kardam" }],
  openGraph: {
    title: "Gaurav Kardam | Personal Portfolio",
    description:
      "Explore my projects, skills, education and learning journey.",
    url: SITE_URL,
    siteName: "Gaurav Kardam Portfolio",
    locale: "en_IN",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaurav Kardam | Personal Portfolio",
    description:
      "Explore my projects, skills, education and learning journey.",
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: "#e9eef5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-[#e9eef5] text-slate-900 selection:bg-blue-700/20">
        {children}
      </body>
    </html>
  );
}
