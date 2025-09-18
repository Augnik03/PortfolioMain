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
  title: "Interactive Terminal Portfolio",
  description: "A minimalist, interactive portfolio website featuring a functional terminal interface. Built with Next.js, TypeScript, and Tailwind CSS.",
  keywords: ["portfolio", "developer", "terminal", "interactive", "nextjs", "typescript"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: 'Augnik Banerjee – Portfolio',
    description: 'Dual-view portfolio with interactive terminal and polished GUI.',
    url: 'https://your-domain.com/',
    siteName: 'Augnik Portfolio',
    images: [
      {
        url: '/og-cover.png',
        width: 1200,
        height: 630,
        alt: 'Augnik Portfolio Preview',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Augnik Banerjee – Portfolio',
    description: 'Dual-view portfolio with interactive terminal and polished GUI.',
    images: ['/og-cover.png'],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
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
