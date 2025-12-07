import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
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
  title: "ReviewFlow - Get More Google Reviews for Your Business",
  description:
    "Generate personalized review request messages for your customers. Turn happy clients into 5-star Google reviews.",
  keywords: [
    "google reviews",
    "review request",
    "local business",
    "reputation management",
    "customer reviews",
  ],
  openGraph: {
    title: "ReviewFlow - Get More Google Reviews",
    description:
      "Generate personalized review request messages. Turn happy clients into 5-star reviews.",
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
        <Analytics />
      </body>
    </html>
  );
}
