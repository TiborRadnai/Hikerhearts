import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { BackToTopButton } from "@/components/layout/BackToTopButton";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hikerhearts.com"),
  title: {
    default: "HikerHearts — Trails, City Walks & Travel Journal",
    template: "%s | HikerHearts",
  },
  description:
    "A slow-paced travel journal of mountain hikes, scenic walks, and everyday discoveries across Madeira, the Alps, and beyond.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "HikerHearts — Trails, City Walks & Travel Journal",
    description:
      "A slow-paced travel journal of mountain hikes, scenic walks, and everyday discoveries across Madeira, the Alps, and beyond.",
    url: "/",
    siteName: "HikerHearts",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HikerHearts — Trails, City Walks & Travel Journal",
    description:
      "A slow-paced travel journal of mountain hikes, scenic walks, and everyday discoveries across Madeira, the Alps, and beyond.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink selection:bg-sage/40">
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <ScrollProgressBar />
        <BackToTopButton />
        <Footer />
      </body>
    </html>
  );
}