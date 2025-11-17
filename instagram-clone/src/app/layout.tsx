import type { Metadata, Viewport } from "next";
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
  title: "InstaSphere | Social storytelling reimagined",
  description:
    "A modern Instagram-inspired experience for sharing photos, stories, and creativity in motion.",
  metadataBase: new URL("https://agentic-dbbc1c1d.vercel.app"),
  openGraph: {
    title: "InstaSphere",
    description:
      "Capture moments, share stories, and explore inspiring creators in this Instagram-style social feed.",
    url: "https://agentic-dbbc1c1d.vercel.app",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517816428104-797678c7cf0f?w=1200&auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "InstaSphere social feed preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InstaSphere",
    description:
      "A polished Instagram-like app built with Next.js + Tailwind, ready for storytelling.",
    images: [
      "https://images.unsplash.com/photo-1517816428104-797678c7cf0f?w=1200&auto=format&fit=crop&q=80",
    ],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0e" },
    { media: "(prefers-color-scheme: light)", color: "#111827" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
