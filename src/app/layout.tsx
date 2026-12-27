import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const title = "Cortiq AI: paste a link, get a video script";
const description =
  "Cortiq AI reads a YouTube video, a file or a web page and drafts a short-form video script from it. A project by Rehan Shakir.";

// Vercel sets this at build time to the project's production address.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(
    host.startsWith("localhost") ? `http://${host}` : `https://${host}`,
  ),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Cortiq AI",
    type: "website",
    images: [{ url: "/demo-poster.jpg", width: 1600, height: 900 }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-night font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
