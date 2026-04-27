import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mall of America | The Ultimate Destination Experience",
  description:
    "Explore North America's largest retail and entertainment destination. 5.6M sq ft, 520+ stores, 42M+ annual visitors. Leasing, sponsorship, and event opportunities.",
  keywords: [
    "Mall of America",
    "retail leasing",
    "sponsorship",
    "event venue",
    "entertainment destination",
    "Bloomington Minnesota",
  ],
  openGraph: {
    title: "Mall of America | The Ultimate Destination Experience",
    description:
      "North America's largest retail and entertainment destination. Discover leasing, sponsorship, and event opportunities.",
    type: "website",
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
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg-primary text-text-primary">
        {children}
      </body>
    </html>
  );
}
