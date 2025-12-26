import "./globals.css";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

// IMPORTANT: Add proper metadata here
export const metadata = {
  title: "Hydro Innov - Innovative Water, Solar & HVAC Solutions",
  description: "Transforming water, solar energy, and HVAC systems with cutting-edge technology for a healthier, more sustainable tomorrow.",
  keywords: "water filtration, solar panels, HVAC systems, renewable energy, home solutions",
  
  // THIS IS THE KEY FIX - Add robots metadata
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
  
  // Open Graph metadata for social media
  openGraph: {
    title: "Hydro Innov",
    description: "Innovative water, solar, and HVAC solutions",
    url: "https://hydroinnov.com",
    siteName: "Hydro Innov",
    images: [
      {
        url: "https://hydroinnov.com/images/og-image.jpg", // Add this image
        width: 1200,
        height: 630,
        alt: "Hydro Innov - Innovative Solutions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  
  // Twitter metadata
  twitter: {
    card: "summary_large_image",
    title: "Hydro Innov",
    description: "Innovative water, solar, and HVAC solutions",
    images: ["https://hydroinnov.com/images/og-image.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Remove duplicate sitemap links or keep just one */}
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        
        {/* Add canonical link */}
        <link rel="canonical" href="https://hydroinnov.com" />
        
        {/* Add viewport meta tag if not in globals.css */}
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}