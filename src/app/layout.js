import "./globals.css";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

// IMPORTANT: Add metadataBase FIRST
export const metadata = {
  // FIX: Add metadataBase for absolute URLs
  metadataBase: new URL('https://hydroinnov.com'),
  
  title: "Hydro Innov - Innovative Water, Solar & HVAC Solutions",
  description: "Transforming water, solar energy, and HVAC systems with cutting-edge technology for a healthier, more sustainable tomorrow.",
  keywords: "water filtration, solar panels, HVAC systems, renewable energy, home solutions",
  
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
  
  // FIXED: Open Graph with correct URLs
  openGraph: {
    title: "Hydro Innov - Innovative Water, Solar & HVAC Solutions",
    description: "Transforming water, solar energy, and HVAC systems with cutting-edge technology",
    url: "https://hydroinnov.com",
    siteName: "Hydro Innov",
    images: [
      {
        url: "/og-image.jpg", // Relative path - Next.js will prepend metadataBase
        width: 400,
        height: 400,
        alt: "Hydro Innov - Innovative Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  
  // FIXED: Twitter with correct URLs
  twitter: {
    card: "summary_large_image",
    title: "Hydro Innov - Innovative Water, Solar & HVAC Solutions",
    description: "Transforming water, solar energy, and HVAC systems",
    images: ["/og-image.jpg"], // Relative path
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="canonical" href="https://hydroinnov.com" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}