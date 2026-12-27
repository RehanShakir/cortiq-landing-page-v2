import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Vercel sets this to the project's production address.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const title = "Cortiq AI: turn ideas into short-form video scripts";
const description =
  "Cortiq AI reads a YouTube video, a web page or a file, then writes a script for YouTube Shorts, TikToks and Reels. A personal project by Rehan Shakir.";

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description,
  authors: [{ name: "Rehan Shakir", url: "https://www.rehanshakir.com" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Cortiq AI",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cortiq AI: turn ideas into viral scripts in seconds",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#111827",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="font-sans antialiased bg-gray-900 text-white">
        {children}
      </body>
    </html>
  );
}
