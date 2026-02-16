import "./globals.css";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  metadataBase: new URL("https://hydroinnov.com"),
  title: "Hydro Innovative Solutions | Hydroinnov Poland",
  description: "Discover advanced hydro innovative solutions in Poland. Hydroinnov delivers sustainable water technology and engineering solutions. Contact us today.",
  keywords: "water filtration, solar panels, HVAC systems, renewable energy, home solutions, hydroinnov, poland",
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
  openGraph: {
    title: "Hydro Innovative Solutions | Hydroinnov Poland",
    description: "Discover advanced hydro innovative solutions in Poland. Hydroinnov delivers sustainable water technology and engineering solutions. Contact us today.",
    url: "https://hydroinnov.com",
    siteName: "Hydroinnov Poland",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,  // Recommended: 1200x630 for better social sharing
        height: 630,
        alt: "Hydroinnov Poland - Innovative Water Solutions",
      },
    ],
    locale: "pl_PL", // Changed to Polish locale since it's Poland-focused
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hydro Innovative Solutions | Hydroinnov Poland",
    description: "Discover advanced hydro innovative solutions in Poland. Hydroinnov delivers sustainable water technology and engineering solutions. Contact us today.",
    images: ["/og-image.jpg"],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}