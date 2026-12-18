import type React from "react";
import type { Metadata } from "next";
import { lexend } from "@/components/landing/shared/font";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/next";
import { NuqsAdapter } from "nuqs/adapters/next/app";

export const metadata: Metadata = {
  title: "Twiga - AI Teaching Companion for Tanzanian Educators",
  description:
    "Empowering Tanzanian teachers with AI-powered lesson support, resources, and guidance through WhatsApp. Meta Llama Impact Grant Award Winner 2024.",
  icons: {
    icon: "/logos/twiga_icon.png",
    apple: "/logos/twiga_icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lexend.variable} scroll-smooth antialiased`}
    >
      <body>
        <NuqsAdapter>{children}</NuqsAdapter>
        <Toaster position="top-center" />
        <Analytics />
      </body>
    </html>
  );
}
