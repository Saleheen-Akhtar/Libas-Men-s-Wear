import type { Metadata } from "next";
import { Playfair_Display, Anton, Roboto_Mono } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Libas Men's Wear",
  description: "Elevate your style with crafted menswear.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${anton.variable} ${robotoMono.variable} antialiased bg-brand-bg text-brand-text-primary`}>
        {children}
      </body>
    </html>
  );
}
