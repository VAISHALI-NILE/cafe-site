import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "One O Eight Lifestyle Cafe | Luxury Wellness & Brunch in Koregaon Park, Pune",
  description: "Experience mindful living at One O Eight Lifestyle Cafe. Enjoy premium brunch, healthy dragon bowls, and a peaceful atmosphere in the heart of Koregaon Park, Pune.",
  keywords: ["cafe in Koregaon Park", "healthy cafe Pune", "brunch cafe Pune", "aesthetic cafe Pune", "vegan cafe Pune", "work friendly cafe Pune"],
  openGraph: {
    title: "One O Eight Lifestyle Cafe | Luxury Wellness & Brunch",
    description: "Slow Mornings. Beautiful Conversations. Mindful Food.",
    type: "website",
    locale: "en_IN",
    url: "https://oneoeightcafe.com",
    siteName: "One O Eight Lifestyle Cafe",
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
      className={`${cormorant.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-brand-olive/20 selection:text-brand-olive">
        {children}
      </body>
    </html>
  );
}
