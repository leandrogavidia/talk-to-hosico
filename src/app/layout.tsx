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
  title: "Talk to Hosico",
  description: "Hosico's AI chatbot",
  icons: [
    { rel: "apple-touch-icon", url: "/hosico-avatar.png" },
    { rel: "icon", url: "/hosico-avatar.png" },

  ],
  twitter: {
    card: "summary_large_image",
    site: "@Hosico_on_sol",
    creator: "@Hosico_on_sol",
    title: "Hosico",
    description: "Out of the trenches, the star child was born. Shoot for the stars. ✨",
    images: {
      url: "/hosico-banner.png",
      alt: "Hosico",
      username: "@Hosico_on_sol",
      width: 1920,
      height: 1080,
      type: "image/png",
    },
  },
  openGraph: {
    title: "Hosico",
    description: "Out of the trenches, the star child was born. Shoot for the stars. ✨",
    url: "https://talk-to-hosico.vercel.app/",
    type: "website",
    locale: "en",
    siteName: "Hosico",
    images: {
      url: "/hosico-banner.png",
      alt: "Hosico",
      width: 1920,
      height: 1080,
      type: "image/png",
    },
  }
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
