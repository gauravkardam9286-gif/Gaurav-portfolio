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

export const metadata: Metadata = {
  title: "Gaurav Kardam — ECE Student, Python Learner & Embedded Systems",
  description:
    "Personal portfolio of Gaurav Kardam, Electronics and Communication Engineering student at Raj Kumar Goel Institute of Technology (RKGIT), affiliated with AKTU.",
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
    title: "Gaurav Kardam — Personal Engineering Portfolio",
    description:
      "Electronics and Communication Engineering student at RKGIT (AKTU) interested in programming, Python, electronics, embedded systems, VLSI, and semiconductor technology.",
    type: "website",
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
