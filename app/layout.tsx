import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Highland Park Plumbing & Heating | Expert Plumbers in Highland Park, NJ",
  description: "Highland Park Plumbing & Heating provides professional plumbing services in Highland Park, NJ. 24/7 emergency service, licensed & insured. Call (732) 777-1141.",
  keywords: "plumber, plumbing, Highland Park, NJ, emergency plumber, water heater repair, drain cleaning, leak detection",
  openGraph: {
    title: "Highland Park Plumbing & Heating | Expert Plumbers",
    description: "Trusted plumbing professionals serving Highland Park, NJ. Available 24/7 for emergencies.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
