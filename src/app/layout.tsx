import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MessengerWidget } from "@/components/integrations/messenger-widget";

import "./globals.css";

const brandSans = Plus_Jakarta_Sans({
  variable: "--font-brand-sans",
  subsets: ["latin"],
});

const brandMono = JetBrains_Mono({
  variable: "--font-brand-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Laundry Shop Name | Premium Wash & Fold",
    template: "%s | Laundry Shop Name",
  },
  description:
    "Premium wash & fold, dry cleaning, and home pickup laundry service with online booking and instant price calculator.",
  openGraph: {
    title: "Laundry Shop Name",
    description:
      "Fresh clothes delivered to your door. Book premium wash & fold, ironing, dry cleaning, and home pickup in minutes.",
    type: "website",
    url: "https://laundryshopname.com",
  },
  metadataBase: new URL("https://laundryshopname.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${brandSans.variable} ${brandMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)]`}
      >
        <div className="relative min-h-screen bg-gradient-to-b from-white via-mist to-white">
          <SiteHeader />
          <main className="pb-20 pt-8">{children}</main>
          <SiteFooter />
        </div>
        <MessengerWidget />
      </body>
    </html>
  );
}
