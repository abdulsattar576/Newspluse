import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

 export const metadata: Metadata = {
  title: "DailyDrift News – Latest Headlines",
  description: "Get the latest breaking news on business, sports, technology, and more.",
  openGraph: {
    title: "Daily News",
    description: "Get the latest breaking news on business, sports, technology, and more.",
    url: "https://yournewswebsite.com",
    siteName: "DailyDrift News",
    images: [
      { url: "/og-image.jpg", width: 1200, height: 630, alt: "Daily News" }
    ],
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
       
          <Navbar/>
  
   <main className="min-h-screen pt-16"> {/* padding to avoid overlap with fixed navbar */}
          {children}
        </main>
      </body>
    </html>
  );
}
