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
  title: "MN Consulting Partners | Policy, Strategy & Governance Consulting",
  description:
    "MN Consulting Partners helps municipalities, cultural institutions, and nonprofits design the strategies, policies, and governance frameworks that make their work sustainable. Woman-owned Canadian management consulting firm.",
  keywords: [
    "management consulting",
    "cultural policy",
    "governance review",
    "strategic planning",
    "stakeholder engagement",
    "public art policy",
    "Canadian consulting",
    "municipality consulting",
    "nonprofit consulting",
    "arts and culture",
  ],
  authors: [{ name: "MN Consulting Partners" }],
  openGraph: {
    title: "MN Consulting Partners | Policy, Strategy & Governance Consulting",
    description:
      "We help municipalities, cultural institutions, and nonprofits design the strategies, policies, and governance frameworks that make their work sustainable.",
    url: "https://mnconsultingpartners.ca",
    siteName: "MN Consulting Partners",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MN Consulting Partners — Policy, Strategy & Governance Consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MN Consulting Partners | Policy, Strategy & Governance Consulting",
    description:
      "We help municipalities, cultural institutions, and nonprofits design the strategies, policies, and governance frameworks that make their work sustainable.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  metadataBase: new URL("https://mnconsultingpartners.ca"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
