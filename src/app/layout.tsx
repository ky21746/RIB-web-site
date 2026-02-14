import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://luxury-rib.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "The Future of Marine Excellence | Luxury RIB Performance",
    template: "%s | Luxury RIB",
  },
  description: "Experience the ultimate fusion of technology and power. Explore our high-performance RIB fleet, engineered for those who demand precision on the water.",
  keywords: [
    "Luxury RIB",
    "High-performance boats",
    "Marine Engineering",
    "Zodiac Style",
    "Custom RIBs",
    "Rigid Inflatable Boats",
    "Premium Yachts",
    "Carbon Fiber Boats",
    "Hypalon Construction",
    "Performance Marine Vessels",
  ],
  authors: [{ name: "Luxury RIB", url: siteUrl }],
  creator: "Luxury RIB",
  publisher: "Luxury RIB",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // OpenGraph for social sharing
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Luxury RIB",
    title: "The Future of Marine Excellence | Luxury RIB Performance",
    description: "Experience the ultimate fusion of technology and power. Explore our high-performance RIB fleet, engineered for those who demand precision on the water.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Luxury RIB - Premium Rigid Inflatable Boats",
        type: "image/svg+xml",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "The Future of Marine Excellence | Luxury RIB Performance",
    description: "Experience the ultimate fusion of technology and power. High-performance RIB fleet engineered for precision.",
    images: ["/og-image.svg"],
    creator: "@luxuryrib",
  },

  // Additional metadata
  alternates: {
    canonical: siteUrl,
  },

  // App-like experience
  applicationName: "Luxury RIB",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Luxury RIB",
  },

  // Verification (add your verification codes)
  // verification: {
  //   google: "your-google-verification-code",
  //   yandex: "your-yandex-verification-code",
  // },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBFBFD" },
    { media: "(prefers-color-scheme: dark)", color: "#0A2540" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/icon-192.png" />

        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Luxury RIB",
              url: siteUrl,
              logo: `${siteUrl}/og-image.svg`,
              description: "Premium rigid inflatable boats engineered for performance and luxury",
              sameAs: [
                "https://twitter.com/luxuryrib",
                "https://instagram.com/luxuryrib",
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
