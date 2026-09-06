import type { Metadata } from "next";
import { Cormorant_Garamond, Dancing_Script, Manrope } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const script = Dancing_Script({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://svstudios.example.com"),
  title: "SV Studios | Wedding Photography & Videography in Avadi, Chennai",
  description:
    "SV Studios offers wedding photography, videography, candid photography, drone coverage and premium wedding albums in Avadi, Chennai.",
  keywords: [
    "wedding photography Avadi",
    "wedding photographer Avadi",
    "wedding photography Chennai",
    "wedding videography Chennai",
    "candid wedding photography Chennai",
    "wedding photographer Paruthipattu",
    "event photography Avadi",
    "birthday photography Avadi",
    "engagement photography Chennai",
    "SV Studios",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/images/favicon.ico", sizes: "any" },
      { url: "/images/favicon.png", type: "image/png", sizes: "512x512" },
      { url: "/images/favicon.jpg", type: "image/jpeg" },
    ],
    apple: [{ url: "/images/favicon.png", sizes: "512x512", type: "image/png" }],
  },
  openGraph: {
    title: "SV Studios | Wedding Photography & Videography in Avadi, Chennai",
    description:
      "Wedding photography, videography, candid coverage, drone shots and premium albums in Avadi, Chennai.",
    type: "website",
    locale: "en_IN",
    siteName: "SV Studios",
    images: [
      {
        url: "/images/hero/wedding-couple-01.png",
        width: 1672,
        height: 941,
        alt: "SV Studios wedding photography",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SV Studios | Wedding Photography & Videography in Avadi, Chennai",
    description:
      "Wedding photography, videography, candid coverage, drone shots and premium albums in Avadi, Chennai.",
    images: ["/images/hero/wedding-couple-01.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "SV Studios",
  description: "Wedding photography and videography studio in Avadi, Chennai.",
  telephone: "+91 88387 52277",
  priceRange: "₹₹",
  image: "/images/hero/wedding-couple-01.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "K Block, Mahindra Happinest, Paruthipattu",
    addressLocality: "Avadi",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${script.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans">
        <BookingProvider>{children}</BookingProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}

