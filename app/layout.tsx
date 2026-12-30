import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Dancing_Script, Manrope } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/components/booking/BookingProvider";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

const GA_ID = "G-585D9JS0X4";
const SITE_URL = "https://www.svstudios.co.in";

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
  metadataBase: new URL(SITE_URL),
  title: "SV Studios | Wedding Photography & Videography in Avadi, Chennai",
  description:
    "Wedding photography and videography in Avadi, Chennai. Two-session packages from ₹27,500, Classic ₹46,500. Photos in 2 days, album in 15 days. Check your date on WhatsApp.",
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
    "photographer near me Chennai",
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
      "Two-session packages from ₹27,500, Classic ₹46,500. Photos in 2 days, album in 15 days. Avadi, Chennai.",
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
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
      "Two-session packages from ₹27,500, Classic ₹46,500. Photos in 2 days, album in 15 days. Avadi, Chennai.",
    images: ["/images/hero/wedding-couple-01.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "G-585D9JS0X4",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "SV Studios",
      url: SITE_URL,
      description:
        "SV Studios offers wedding photography, videography, candid photography, drone coverage and premium wedding albums in Avadi, Chennai.",
      inLanguage: "en-IN",
    },
    {
      "@type": ["LocalBusiness", "Organization"],
      "@id": `${SITE_URL}/#business`,
      name: "SV Studios",
      alternateName: "SV Studios Avadi",
      slogan: "Frames Your Forever",
      foundingDate: "2017",
      knowsAbout: [
        "Wedding photography",
        "Wedding videography",
        "Candid wedding photography",
        "Drone wedding coverage",
        "Pre-wedding shoots",
        "Engagement photography",
        "Wedding albums",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91 88387 52277",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["en", "ta"],
      },
      description: "Wedding photography and videography studio based in Avadi, Chennai, covering weddings across Tamil Nadu.",
      url: SITE_URL,
      telephone: "+91 88387 52277",
      priceRange: "₹₹",
      image: `${SITE_URL}/images/hero/wedding-couple-01.png`,
      logo: `${SITE_URL}/images/favicon.png`,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Tower-K, Mahindra Happinest, Paruthipattu",
        postalCode: "600071",
        addressLocality: "Avadi",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 13.1143,
        longitude: 80.1013,
      },
      areaServed: [
        { "@type": "State", name: "Tamil Nadu" },
        { "@type": "City", name: "Chennai" },
        { "@type": "City", name: "Avadi" },
        { "@type": "City", name: "Madurai" },
        { "@type": "City", name: "Coimbatore" },
        { "@type": "City", name: "Tiruchirappalli" },
        { "@type": "City", name: "Salem" },
        { "@type": "City", name: "Tirunelveli" },
        { "@type": "City", name: "Thanjavur" },
        { "@type": "City", name: "Kanchipuram" },
        { "@type": "City", name: "Vellore" },
        "Ambattur",
        "Thirumullaivoyal",
        "Pattabiram",
        "Poonamallee",
        "Porur",
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        reviewCount: "37",
      },
      makesOffer: [
        {
          "@type": "Offer",
          name: "Classic Wedding Package - 2 Sessions",
          price: "46500",
          priceCurrency: "INR",
          url: `${SITE_URL}/packages`,
        },
        {
          "@type": "Offer",
          name: "Essential Wedding Package - 2 Sessions",
          price: "27500",
          priceCurrency: "INR",
          url: `${SITE_URL}/packages`,
        },
        {
          "@type": "Offer",
          name: "Premium Wedding Package - 2 Sessions",
          price: "105000",
          priceCurrency: "INR",
          url: `${SITE_URL}/packages`,
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Wedding photography packages",
        itemListElement: [
          { "@type": "Offer", name: "Essential Single Session Wedding Package", price: "13500", priceCurrency: "INR", url: `${SITE_URL}/packages` },
          { "@type": "Offer", name: "Classic Single Session Wedding Package", price: "22000", priceCurrency: "INR", url: `${SITE_URL}/packages` },
          { "@type": "Offer", name: "Premium Single Session Wedding Package", price: "59500", priceCurrency: "INR", url: `${SITE_URL}/packages` },
          { "@type": "Offer", name: "Essential Two Sessions Wedding Package", price: "27500", priceCurrency: "INR", url: `${SITE_URL}/packages` },
          { "@type": "Offer", name: "Classic Two Sessions Wedding Package", price: "46500", priceCurrency: "INR", url: `${SITE_URL}/packages` },
          { "@type": "Offer", name: "Premium Two Sessions Wedding Package", price: "105000", priceCurrency: "INR", url: `${SITE_URL}/packages` },
          { "@type": "Offer", name: "Luxury Two Sessions Wedding Package", price: "135000", priceCurrency: "INR", url: `${SITE_URL}/packages` },
          { "@type": "Offer", name: "Royal Two Sessions Wedding Package", price: "165000", priceCurrency: "INR", url: `${SITE_URL}/packages` },
        ],
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "21:00",
        },
      ],
      sameAs: [
        "https://www.instagram.com/svstudios3",
        "https://www.facebook.com/svstudios3",
        "https://www.youtube.com/@svstudios3",
      ],
    },
  ],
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
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { 'anonymize_ip': true });
          `}
        </Script>
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "yeoeycwq8n");
          `}
        </Script>
      </head>
      <body className="font-sans">
        <BookingProvider>{children}</BookingProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}

