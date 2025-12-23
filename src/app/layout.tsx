import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-deployment-url.vercel.app"),
  title: {
    default: "ApniSec | Cyber Security & VAPT Services",
    template: "%s | ApniSec",
  },
  description:
    "Enterprise-grade cybersecurity assessments, including VAPT, Cloud Security, and Reteam Assessments.",
  openGraph: {
    title: "ApniSec",
    description: "Protecting your digital assets with advanced assessments.",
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
