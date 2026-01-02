import "./globals.css";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Hydro Innov - Innovative Water, Solar & HVAC Solutions",
  description: "Transforming water, solar energy, and HVAC systems with cutting-edge technology for a healthier, more sustainable tomorrow.",
  keywords: "water filtration, solar panels, HVAC systems, renewable energy, home solutions",
  
  // ROBOTS METADATA (HTML meta tag - works with browsers)
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  
  // Open Graph
  openGraph: {
    title: "Hydro Innov - Innovative Water, Solar & HVAC Solutions",
    description: "Transforming water, solar energy, and HVAC systems with cutting-edge technology",
    url: "https://hydroinnov.com",
    siteName: "Hydro Innov",
    images: [
      {
        url: "/og-image.jpg", // Make sure this exists in /public folder
        width: 1200,
        height: 630,
        alt: "Hydro Innov - Innovative Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  
  // Twitter
  twitter: {
    card: "summary_large_image",
    title: "Hydro Innov - Innovative Water, Solar & HVAC Solutions",
    description: "Transforming water, solar energy, and HVAC systems",
    images: ["/og-image.jpg"],
  },
  
  // Additional metadata
  authors: [{ name: "Hydro Innov" }],
  publisher: "Hydro Innov",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  themeColor: "#ffffff",
  colorScheme: "light",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Preconnect to important domains */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        
        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        
        {/* Sitemap */}
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        
        {/* Canonical - dynamic based on page would be better */}
        <link rel="canonical" href="https://hydroinnov.com" />
        
        {/* Additional SEO tags */}
        <meta name="language" content="English" />
        <meta name="geo.region" content="US" />
        <meta name="geo.placename" content="United States" />
        <meta name="geo.position" content="39.8;-98.5" />
        <meta name="ICBM" content="39.8, -98.5" />
        
        {/* Verification tags (if needed) */}
        {/* <meta name="google-site-verification" content="your-verification-code" /> */}
        {/* <meta name="msvalidate.01" content="your-bing-verification" /> */}
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}