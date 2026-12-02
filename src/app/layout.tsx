import type { Metadata } from "next";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://rangrez-gifts.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rangrez Gifts — Little Things. Big Smiles. | Indian Gifting & Lifestyle",
  description:
    "Discover colourful Indian-inspired gifts, hand-glazed ceramic mugs, illustrated stationery, festive hampers, home décor, and personalised keepsakes at Rangrez Gifts. Concept demo by Smritora.",
  keywords: [
    "Rangrez Gifts",
    "Indian gifting",
    "colourful gifts India",
    "gift hampers",
    "personalised gifts",
    "ceramic mugs",
    "stationery gifts",
    "home decor",
  ],
  openGraph: {
    title: "Rangrez Gifts — Little Things. Big Smiles.",
    description:
      "Thoughtfully picked little surprises, colourful keepsakes and gifts for every kind of celebration.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-main.jpg",
        width: 1024,
        height: 683,
        alt: "Rangrez Gifts — Handpicked Indian gifting and lifestyle collection",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#FFF8ED] text-[#292522] selection:bg-[#F2BD4B]/40 selection:text-[#292522] flex flex-col">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
